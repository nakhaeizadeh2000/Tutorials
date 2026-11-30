import "reflect-metadata";
import assert from "node:assert/strict";
import { fork } from "node:child_process";
import { once } from "node:events";
import { mkdtempSync, rmSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { FastifyAdapter } from "@nestjs/platform-fastify";
import { openReviewStore } from "./review-store.mjs";

class WorkshopModule {}
Module({})(WorkshopModule);

// Fixed tokens for synthetic localhost use. Replace with an identity integration in production.
const identities = new Map([
  ["Bearer workshop-docs-fixture", "docs"],
  ["Bearer workshop-sales-fixture", "sales"],
]);
const reviewers = new Map([
  ["policy-v1", () => ({ sourceId: "policy-r3", finding: "Verify rollout note." })],
  ["policy-v2", () => ({ sourceId: "policy-r4", finding: "Verify note and owner." })],
]);

async function launch(path, version, port) {
  if (!reviewers.has(version)) throw new Error("unsupported default policy");
  const store = openReviewStore(path);
  const adapter = new FastifyAdapter({ bodyLimit: 4096 });
  const app = await NestFactory.create(WorkshopModule, adapter, { logger: false });
  const server = adapter.getInstance();

  server.route({
    method: ["GET", "POST"], url: "/reviews/:id",
    handler(request, reply) {
      const tenant = identities.get(request.headers.authorization);
      if (!tenant) return reply.code(401).send({ error: "unauthenticated" });
      const { id } = request.params;
      if (!/^[a-z0-9-]{1,48}$/.test(id)) return reply.code(400).send({ error: "invalid-id" });
      let row = store.get(tenant, id);
      if (request.method === "GET") {
        return row ?? reply.code(404).send({ error: "missing" });
      }
      if (!row) {
        store.create({ tenant, id, version });
        row = store.get(tenant, id);
        return reply.code(202).send(row);
      }
      return reply.code(row.state === "queued" ? 202 : 200).send(row);
    },
  });
  server.post("/reviews/:id/process", (request, reply) => {
    const tenant = identities.get(request.headers.authorization);
    if (!tenant) return reply.code(401).send({ error: "unauthenticated" });
    const { id } = request.params;
    if (!/^[a-z0-9-]{1,48}$/.test(id)) return reply.code(400).send({ error: "invalid-id" });
    let row = store.get(tenant, id);
    if (!row) return reply.code(404).send({ error: "missing" });
    if (row.state === "queued") {
      const review = reviewers.get(row.version);
      if (!review) return reply.code(409).send({ error: "pinned-policy-unavailable" });
      store.transition({ tenant, id, revision: row.revision, from: "queued",
        to: "reviewed", artifact: review() });
      row = store.get(tenant, id);
    }
    return row;
  });
  server.addHook("onClose", () => store.close());
  await app.listen(port, "127.0.0.1");
  return { app, port: server.server.address().port };
}

async function start(path, version) {
  const script = fileURLToPath(import.meta.url);
  const child = fork(script, ["--worker", path, version], { stdio: ["ignore", "inherit", "inherit", "ipc"] });
  const close = once(child, "exit");
  const listening = once(child, "message", { signal: AbortSignal.timeout(10_000) });
  try {
    const port = await Promise.race([
      listening.then(([value]) => value),
      close.then(([code]) => { throw new Error("service exited with code " + code); }),
    ]);
    return {
      async call(id, method = "GET", token = "workshop-docs-fixture") {
        const response = await fetch("http://127.0.0.1:" + port + "/reviews/" + id, {
          method, headers: { authorization: "Bearer " + token }, signal: AbortSignal.timeout(5000),
        });
        return { status: response.status, row: await response.json() };
      },
      async stop() {
        child.send("stop");
        const [code] = await close;
        assert.equal(code, 0);
      },
    };
  } catch (error) {
    child.kill();
    await close;
    throw error;
  }
}

async function check() {
  const folder = mkdtempSync(join(tmpdir(), "review-service-"));
  const path = join(folder, "reviews.sqlite");
  let service;
  try {
    service = await start(path, "policy-v1");
    assert.equal((await service.call("old", "POST")).status, 202);
    await service.stop();
    service = undefined;

    service = await start(path, "policy-v2");
    const old = await service.call("old/process", "POST");
    assert.equal(old.row.artifact.sourceId, "policy-r3");
    assert.equal(old.row.version, "policy-v1");
    assert.equal((await service.call("old", "GET", "workshop-sales-fixture")).status, 404);
    assert.equal((await service.call("old", "GET", "unknown")).status, 401);
    assert.equal((await service.call("new", "POST")).row.version, "policy-v2");
    await service.stop();
    service = undefined;

    service = await start(path, "policy-v1");
    assert.equal((await service.call("new/process", "POST")).row.artifact.sourceId, "policy-r4");
    assert.equal((await service.call("after-rollback", "POST")).row.version, "policy-v1");
    assert.equal((await service.call("old/process", "POST")).row.revision, 1);
    console.log("Upgrade and rollback preserved pinned policies, scope and reviewed artifacts");
  } finally {
    if (service) await service.stop();
    rmSync(path, { force: true });
    rmdirSync(folder);
  }
}

const [mode, path, version = "policy-v1"] = process.argv.slice(2);
if (mode === "--worker" || mode === "--serve") {
  if (!path) throw new Error("provide a workshop database path");
  const target = await launch(path, version, mode === "--worker" ? 0 : 8788);
  if (mode === "--worker") {
    process.send(target.port);
    process.once("message", async (message) => {
      if (message === "stop") {
        await target.app.close();
        process.disconnect();
      }
    });
  } else {
    console.log("Document review workshop at http://127.0.0.1:8788");
  }
} else {
  await check();
}
