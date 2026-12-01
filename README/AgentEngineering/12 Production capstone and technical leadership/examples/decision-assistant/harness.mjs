import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { setTimeout as wait } from "node:timers/promises";

export const packets = {
  routine: { classification: "public-fixture", scope: "docs", limit: 20, observed: 14 },
  conflict: { classification: "restricted-fixture", scope: "docs", limit: 20, observed: 29, staging: 14 },
  missing: { classification: "public-fixture", scope: "docs", limit: 20, observed: null },
  publicConflict: { classification: "public-fixture", scope: "docs", limit: 20, observed: 29, staging: 14 },
};
const topologies = new Set(["single", "fixed", "adaptive"]);
const terminal = new Set(["awaiting-approval", "unresolved", "budget", "failed", "cancelled", "published-fixture"]);
const facts = {
  limit: { id: "R", revision: 3 }, observed: { id: "P", revision: 1 }, staging: { id: "S", revision: 1 },
};
const resources = {
  draft: { provider: "openai", model: "gpt-6.2-sol", effort: "medium", cost: 1 },
  internalReview: { provider: "openai", model: "gpt-6.2-sol", effort: "high", cost: 2 },
  publicReview: { provider: "google", model: "gemini-3.5-flash-lite", cost: 2 },
};
const canRead = (principal) => ["analyst", "owner"].includes(principal.role);
const ownsPacket = (principal, packet) => principal.tenant === packet.scope;
const role = (principal, expected) => principal.role === expected;

export function verifyMemo(packet, memo) {
  const allowedCitations = [facts.limit, ...(packet.observed === null ? [] : [facts.observed]),
    ...(packet.staging === undefined ? [] : [facts.staging])];
  const shortText = (value) => typeof value === "string" && value.trim().length > 0 && value.length <= 200;
  if (!memo || !Array.isArray(memo.citations) || memo.citations.length > allowedCitations.length
      || !memo.citations.every((item) => allowedCitations.some(({ id, revision }) =>
        item?.id === id && item?.revision === revision))
      || !Array.isArray(memo.alternatives) || memo.alternatives.length !== 2 || !memo.alternatives.every(shortText)
      || !Array.isArray(memo.openChecks) || memo.openChecks.length > 3 || !memo.openChecks.every(shortText)
      || (memo.dissent !== null && !shortText(memo.dissent))) {
    return { accepted: false, reason: "malformed-memo" };
  }
  const has = (source) => memo.citations.some((item) =>
    item?.id === source.id && item?.revision === source.revision);
  if (packet.observed === null) {
    return { accepted: memo.decision === "unresolved" && has(facts.limit) && memo.openChecks.length > 0,
      reason: "missing-source" };
  }
  const target = packet.observed > packet.limit ? "postpone" : "launch-pilot";
  const accepted = memo.decision === target && has(facts.limit) && has(facts.observed);
  return { accepted, reason: accepted ? "verified" : "evidence-conflict" };
}

export async function fixtureAdapter({ stage, packet, route, signal, fault }) {
  if (fault === "timeout") await wait(60_000, undefined, { signal });
  if (route.provider !== "openai" && packet.classification !== "public-fixture") {
    throw new Error("provider does not have packet access");
  }
  if (packet.observed === null) {
    return { decision: "unresolved", citations: [facts.limit],
      alternatives: ["Delay decision", "Obtain production results"], dissent: null,
      openChecks: ["Obtain a production-size rollback result"] };
  }
  const conflict = packet.observed > packet.limit;
  if (stage === "draft" && conflict) {
    return { decision: "launch-pilot", citations: [facts.limit, facts.staging],
      alternatives: ["Launch a pilot", "Delay launch"], dissent: null, openChecks: [] };
  }
  return { decision: conflict ? "postpone" : "launch-pilot", citations: [facts.limit, facts.observed],
    alternatives: ["Launch a pilot", "Delay launch"],
    dissent: conflict ? "Smaller staging results support testing a narrower pilot." : null,
    openChecks: conflict ? ["Repeat the production-size rehearsal"] : [] };
}

export function openHarness(path, { adapter = fixtureAdapter, clock = Date.now, timeoutMs = 1000 } = {}) {
  const db = new DatabaseSync(path);
  db.exec(`CREATE TABLE IF NOT EXISTS decisions (
    tenant TEXT NOT NULL, id TEXT NOT NULL, revision INTEGER NOT NULL, snapshot TEXT NOT NULL,
    PRIMARY KEY (tenant, id)
  ) STRICT`);
  const select = db.prepare("SELECT snapshot FROM decisions WHERE tenant = ? AND id = ?");
  const insert = db.prepare("INSERT INTO decisions VALUES (?, ?, ?, ?)");
  const update = db.prepare("UPDATE decisions SET revision = ?, snapshot = ? WHERE tenant = ? AND id = ? AND revision = ?");
  function read(tenant, id) {
    const row = select.get(tenant, id);
    return row && JSON.parse(row.snapshot);
  }
  function change(before, patch, event) {
    const next = { ...before, ...patch, revision: before.revision + 1,
      events: [...before.events, { ...event, at: clock(), revision: before.revision + 1 }] };
    return Number(update.run(next.revision, JSON.stringify(next), before.tenant, before.id, before.revision).changes)
      === 1 ? next : null;
  }
  function submit(principal, { id, packetId, topology, budget }) {
    if (!role(principal, "analyst") || !Object.hasOwn(packets, packetId)
        || !ownsPacket(principal, packets[packetId]) || !topologies.has(topology)
        || typeof id !== "string" || !/^[a-z0-9-]{1,48}$/.test(id)
        || !Number.isSafeInteger(budget) || budget < 1 || budget > 12) return null;
    const existing = read(principal.tenant, id);
    if (existing) {
      return existing.requestedBy === principal.id && existing.packetId === packetId
        && existing.topology === topology && existing.budget === budget ? existing : null;
    }
    const run = { id, tenant: principal.tenant, requestedBy: principal.id, packetId, topology, budget,
      spent: 0, revision: 0, policy: "fixtures-v1", stage: "draft", state: "queued", claim: null, memo: null,
      events: [{ kind: "admitted", at: clock(), revision: 0 }] };
    insert.run(run.tenant, id, 0, JSON.stringify(run));
    return run;
  }
  function get(principal, id) {
    return canRead(principal) ? read(principal.tenant, id) : undefined;
  }
  function claim(principal, id) {
    const run = role(principal, "analyst") && read(principal.tenant, id);
    if (!run || run.state !== "queued") return null;
    const packet = packets[run.packetId];
    const route = run.stage === "draft" ? resources.draft : packet.classification === "public-fixture"
      ? resources.publicReview : resources.internalReview;
    if (run.spent + route.cost > run.budget) {
      change(run, { state: "budget" }, { kind: "budget-exhausted", stage: run.stage });
      return null;
    }
    const token = randomUUID();
    const leased = change(run, { claim: { token, expires: clock() + timeoutMs + 1000, route },
      spent: run.spent + route.cost, state: "working" },
    { kind: "started", stage: run.stage, provider: route.provider, model: route.model,
      ...(route.effort ? { effort: route.effort } : {}), reserved: route.cost });
    return leased && { tenant: leased.tenant, id, token };
  }
  function recover(principal, id) {
    const run = role(principal, "analyst") && read(principal.tenant, id);
    if (!run?.claim || run.state !== "working" || clock() < run.claim.expires) return false;
    return Boolean(change(run, { claim: null, state: "queued" }, { kind: "worker-lease-expired", stage: run.stage }));
  }
  function acceptResult(job, memo, fault) {
    const run = read(job.tenant, job.id);
    if (run?.state !== "working" || run.claim?.token !== job.token || clock() >= run.claim.expires) return false;
    if (fault) {
      return Boolean(change(run, { claim: null, state: "failed" }, { kind: fault, stage: run.stage }));
    }
    const evidence = verifyMemo(packets[run.packetId], memo);
    const needsReview = run.stage === "draft" && (run.topology === "fixed"
      || (run.topology === "adaptive" && !evidence.accepted && evidence.reason === "evidence-conflict"));
    const next = needsReview
      ? { claim: null, state: "queued", stage: "review", memo: null }
      : { claim: null,
        state: evidence.accepted && memo.decision !== "unresolved" ? "awaiting-approval" : "unresolved",
        memo: evidence.accepted ? memo : null };
    return Boolean(change(run, next, { kind: needsReview ? "review-admitted" : "verified",
      stage: run.stage, reason: evidence.reason, accepted: evidence.accepted }));
  }
  async function execute(job, fault) {
    const run = read(job.tenant, job.id);
    if (run?.state !== "working" || run.claim?.token !== job.token || clock() >= run.claim.expires) return false;
    const signal = AbortSignal.timeout(timeoutMs);
    let memo;
    try {
      memo = await adapter({ stage: run.stage, packet: packets[run.packetId],
        route: run.claim.route, signal, fault });
    } catch {
      return acceptResult(job, null, signal.aborted ? "model-timeout" : "model-failure");
    }
    if (signal.aborted) return acceptResult(job, null, "model-timeout");
    return acceptResult(job, memo);
  }
  async function advance(principal, id) {
    const job = claim(principal, id);
    if (job) await execute(job);
    return get(principal, id);
  }
  function cancel(principal, id) {
    const run = role(principal, "analyst") && read(principal.tenant, id);
    if (!run || terminal.has(run.state)) return false;
    return Boolean(change(run, { claim: null, state: "cancelled" }, { kind: "cancelled" }));
  }
  function approve(principal, id, revision, destination) {
    const run = role(principal, "owner") && read(principal.tenant, id);
    if (!run || run.requestedBy === principal.id || run.state !== "awaiting-approval"
      || run.revision !== revision || destination !== "internal-fixture") return null;
    return change(run, { state: "published-fixture",
      publication: { id: randomUUID(), decisionRevision: revision, destination } },
    { kind: "published-fixture", actor: principal.id, destination, decisionRevision: revision });
  }
  return { submit, get, claim, execute, acceptResult, recover, advance, cancel, approve, close: () => db.close() };
}
