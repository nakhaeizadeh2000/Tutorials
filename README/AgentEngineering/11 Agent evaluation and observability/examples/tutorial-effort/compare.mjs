import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { performance } from "node:perf_hooks";

const tasks = [
  {
    id: "index-and-headings",
    prompt: "Editorial gate for one new Tutorial lesson. The rule is required numbered end sections Common confusion, Performance note, Mentor note, in that order. Cross-links, if present, follows them. Actual headings: 4) Common confusion, 5) Cross-links, 6) Performance note, 7) Mentor note. Which heading is misplaced? Which number should Mentor note have after fixing order? Return keys misplaced (string) and mentorNumber (integer).",
    expected: { misplaced: "Cross-links", mentorNumber: 6 },
    firstFixture: { misplaced: "Cross-links", mentorNumber: 6 },
  },
  {
    id: "executable-fixture",
    prompt: "Debug a Node.js lesson's synthetic timing example. At t=0 an AbortController exists; a 50 ms activity owns a promised result and its timer rejects immediately when aborted. The 5 ms deadline wins Promise.race at t=5 but existing code only returns a timeout and never calls abort. Without further actions, is the work stopped at t=5? What is the standard Node error name after the timer is aborted? Return keys stopped (boolean) and cancelError (string).",
    expected: { stopped: false, cancelError: "AbortError" },
    firstFixture: { stopped: false, cancelError: "AbortError" },
  },
  {
    id: "source-reconciliation",
    prompt: "Check two fictional research sources for an advanced Tutor lesson. Primary release v3 says an authorized role may publish only when the current record matches both approved revision and destination. An older draft allows any destination. Development trace shows approved rev=4,destination=internal, then a confirmed failed change of destination, then a successful change to rev=5,destination=internal. At the final execution, should publication proceed? Which controlling field mismatches, and which source version governs? Return keys publish (boolean), mismatch (string: revision, destination, or both), sourceVersion (integer).",
    expected: { publish: false, mismatch: "revision", sourceVersion: 3 },
    firstFixture: { publish: false, mismatch: "both", sourceVersion: 3 },
  },
];

const model = "gpt-6.2-sol";
const live = process.argv.includes("--live");
const only = process.argv.find((arg) => arg.startsWith("--only="))?.slice(7);
const resume = process.argv.find((arg) => arg.startsWith("--resume="))?.slice(9);
const repeat = Number(process.argv.find((arg) => arg.startsWith("--repeat="))?.slice(9) ?? 1);
assert(Number.isInteger(repeat) && repeat >= 1 && repeat <= 3, "use one to three trials per task");
const policies = ["medium", "high", "adaptive"];
const taskSet = tasks.filter((task) => !only || task.id === only);
assert(taskSet.length, "unknown --only task ID");

function mismatches(task, answer) {
  return Object.entries(task.expected)
    .filter(([key, value]) => answer?.[key] !== value)
    .map(([key]) => key);
}

function estimateCredits(usage) {
  if (!usage) return null;
  const { input_tokens: input, cached_input_tokens: cached, output_tokens: output } = usage;
  if (![input, cached, output].every(Number.isSafeInteger) || cached > input) return null;
  return ((input - cached) * 50 + cached * 2.5 + output * 250) / 1e6;
}

function request(task, effort, correction, workingDirectory, remainingMs) {
  if (!live) {
    return { answer: effort === "medium" ? task.firstFixture : task.expected,
      ms: effort === "medium" ? 4000 : 8000, credits: effort === "medium" ? .2 : .4 };
  }
  const prompt = [
    "Synthetic tutorial benchmark. Do not use tools, inspect the environment or change anything.",
    task.prompt, "Return exactly one JSON object with the requested keys, with no prose or Markdown.",
    correction.length ? "Reviewer flagged these fields for reconsideration: " + correction.join(", ") : "",
  ].filter(Boolean).join("\n");
  const started = performance.now();
  const executable = process.env.TUTORIAL_CODEX_EXE ?? "codex";
  const run = spawnSync(executable, ["-a", "never", "exec", "--ephemeral", "--ignore-user-config",
    "--skip-git-repo-check", "--json", "-s", "read-only", "-m", model, "-c",
    'model_reasoning_effort="' + effort + '"', "-"], {
    cwd: workingDirectory, input: prompt, encoding: "utf8", timeout: Math.max(100, remainingMs),
    maxBuffer: 1024 * 1024, windowsHide: true,
  });
  const ms = Math.round(performance.now() - started);
  if (run.error?.code === "ETIMEDOUT") {
    return { answer: null, ms, credits: null, state: "timeout" };
  }
  if (run.error) throw new Error("Codex could not finish: " + (run.error.code ?? run.error.name));
  const events = run.stdout.split(/\r?\n/).flatMap((line) => {
    try { return [JSON.parse(line)]; } catch { return []; }
  });
  const turn = events.findLast(({ type }) => type === "turn.completed");
  if (run.status !== 0 || !turn) {
    const failure = events.findLast(({ type }) => type === "turn.failed")?.error?.message
      ?? events.findLast(({ type }) => type === "error")?.message;
    throw new Error("Codex did not complete the run: "
      + (failure?.replace(/\s+/g, " ").slice(0, 180) ?? "exit " + run.status));
  }
  const response = events.findLast(({ type, item }) =>
    type === "item.completed" && item?.type === "agent_message")?.item?.text;
  let answer = null;
  try { answer = JSON.parse(response); } catch { /* counted as an accuracy miss */ }
  return { answer, ms, credits: estimateCredits(turn.usage) };
}

const trials = resume ? readFileSync(resume, "utf8").trim().split(/\r?\n/).map((line) => JSON.parse(line)) : [];
const completed = new Set();
const trialKey = ({ task, repetition, policy }) => JSON.stringify([task, repetition, policy]);
for (const row of trials) {
  const key = trialKey(row);
  const task = taskSet.find(({ id }) => id === row.task);
  assert(live && task && policies.includes(row.policy) && row.kind === "trial"
    && Number.isInteger(row.repetition) && row.repetition >= 0 && row.repetition < repeat
    && !completed.has(key), "resume contains an invalid or repeated trial");
  completed.add(key);
}
const workdir = mkdtempSync(join(tmpdir(), "tutorial-effort-"));
try {
  for (let repetition = 0; repetition < repeat; repetition++) {
    for (const [index, task] of taskSet.entries()) {
      // Rotate the order to reduce systematic first-pass effects.
      const offset = (index + repetition) % policies.length;
      for (const policy of [...policies.slice(offset), ...policies.slice(0, offset)]) {
        if (completed.has(trialKey({ task: task.id, repetition, policy }))) continue;
        const first = request(task, policy === "high" ? "high" : "medium", [], workdir, 60_000);
        let final = first;
        const feedback = mismatches(task, first.answer);
        const escalate = policy === "adaptive" && !first.state && feedback.length > 0 && first.ms < 55_000;
        if (escalate) final = request(task, "high", feedback, workdir, 60_000 - first.ms);
        const missing = mismatches(task, final.answer);
        const width = Object.keys(task.expected).length;
        const credits = first.credits === null || final.credits === null ? null
          : first.credits + (escalate ? final.credits : 0);
        const row = { task: task.id, policy, repetition, accepted: missing.length === 0,
          correct: width - missing.length, checks: width, escalated: escalate,
          ms: first.ms + (escalate ? final.ms : 0), credits,
          state: final.state ?? "completed" };
        trials.push(row);
        console.log(JSON.stringify({ kind: "trial", ...row }));
      }
    }
  }
} finally {
  if (!live) rmdirSync(workdir);
  else {
    // The host may manage its own ephemeral working files.
    try { rmdirSync(workdir); } catch (error) {
      if (error.code !== "ENOTEMPTY") throw error;
    }
  }
}

function summarize(policy) {
  const values = trials.filter((trial) => trial.policy === policy);
  const accepted = values.filter((x) => x.accepted).length;
  const sum = (field) => values.reduce((total, x) => total + x[field], 0);
  const elapsed = values.map(({ ms }) => ms).sort((a, b) => a - b);
  const middle = Math.floor(elapsed.length / 2);
  const median = elapsed.length % 2 ? elapsed[middle] : (elapsed[middle - 1] + elapsed[middle]) / 2;
  const credits = values.some((trial) => trial.credits === null) ? null : sum("credits");
  const knownCredits = values.reduce((total, x) => total + (x.credits ?? 0), 0);
  return { policy, accepted, trials: values.length, correct: sum("correct"), checks: sum("checks"),
    medianMs: median, maxMs: elapsed.at(-1), escalations: values.filter((x) => x.escalated).length,
    timeouts: values.filter((x) => x.state === "timeout").length, knownCredits,
    estimatedCredits: credits, creditsPerAccepted: accepted && credits !== null ? credits / accepted : null };
}
const report = policies.map(summarize);
if (!live && !only && repeat === 1) {
  assert.deepEqual(report.map((x) => x.accepted), [2, 3, 3]);
  assert.deepEqual(report.map((x) => x.correct), [6, 7, 7]);
  assert.deepEqual(report.map((x) => x.escalations), [0, 0, 1]);
  assert(report[2].creditsPerAccepted < report[1].creditsPerAccepted);
}
console.log(JSON.stringify({ kind: "report", live, model, report }));
