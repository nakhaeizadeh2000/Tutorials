import "reflect-metadata";
import assert from "node:assert/strict";
import { Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { FastifyAdapter } from "@nestjs/platform-fastify";
import { openHarness } from "./harness.mjs";

class CapstoneModule {}
Module({})(CapstoneModule);
const identities = new Map([
  ["Bearer analyst-fixture", { id: "analyst-a", tenant: "docs", role: "analyst" }],
  ["Bearer owner-fixture", { id: "owner-a", tenant: "docs", role: "owner" }],
  ["Bearer visitor-fixture", { id: "analyst-b", tenant: "other", role: "analyst" }],
]);

function publicView(run) {
  if (!run) return run;
  const { claim, ...view } = run;
  return view;
}

async function makeApp(path) {
  const harness = openHarness(path);
  const adapter = new FastifyAdapter({ bodyLimit: 4096 });
  const app = await NestFactory.create(CapstoneModule, adapter, { logger: false });
  const server = adapter.getInstance();

  server.addHook("onClose", () => harness.close());
  function route(method, url, shouldReturn, execute) {
    server.route({ method, url, async handler(request, reply) {
      const principal = identities.get(request.headers.authorization);
      if (!principal) return reply.code(401).send({ error: "unauthenticated" });
      const result = await execute(principal, request.params?.id, request.body ?? {});
      if (!result) return reply.code(shouldReturn === 200 && method === "GET" ? 404 : 409)
        .send({ error: "unavailable" });
      return reply.code(shouldReturn).send(publicView(result));
    } });
  }
  route("POST", "/decisions/:id", 202, (principal, id, body) => harness.submit(principal, { ...body, id }));
  route("GET", "/decisions/:id", 200, (principal, id) => harness.get(principal, id));
  route("POST", "/decisions/:id/advance", 200, (principal, id) => harness.advance(principal, id));
  route("POST", "/decisions/:id/approve", 200, (principal, id, { revision, destination }) =>
    harness.approve(principal, id, revision, destination));

  await app.init();
  await server.ready();
  return { app, server };
}

async function check(network) {
  const { app, server } = await makeApp(":memory:");
  if (network) await app.listen(0, "127.0.0.1");
  async function send(method, url, token, payload) {
    const headers = { authorization: "Bearer " + token };
    if (!network) return server.inject({ method, url, payload, headers });
    if (payload) headers["content-type"] = "application/json";
    const response = await fetch("http://127.0.0.1:" + server.server.address().port + url, {
      method, headers, body: JSON.stringify(payload), signal: AbortSignal.timeout(5000),
    });
    const outcome = await response.json();
    return { statusCode: response.status, json: () => outcome };
  }
  try {
    const resource = "/decisions/demo";
    assert.equal((await send("GET", resource, "unknown")).statusCode, 401);
    const admitted = await send("POST", resource, "analyst-fixture",
      { packetId: "conflict", topology: "adaptive", budget: 4 });
    assert.equal(admitted.statusCode, 202);
    assert.equal(admitted.json().state, "queued");
    assert.equal((await send("GET", resource, "visitor-fixture")).statusCode, 404);
    assert.equal((await send("POST", resource + "/advance", "analyst-fixture")).json().stage, "review");
    const verified = (await send("POST", resource + "/advance", "analyst-fixture")).json();
    assert.equal(verified.state, "awaiting-approval");
    assert.equal(verified.memo.decision, "postpone");
    assert(!Object.hasOwn(verified, "claim"));
    const approval = { revision: verified.revision, destination: "internal-fixture" };
    assert.equal((await send("POST", resource + "/approve", "analyst-fixture", approval)).statusCode, 409);
    assert.equal((await send("POST", resource + "/approve", "owner-fixture", approval)).json().state,
      "published-fixture");
    console.log("NestJS checked admission, tenant scope, review and exact-actor approval");
  } finally {
    await app.close();
  }
}

if (process.argv[2] === "--serve") {
  if (!process.argv[3]) throw new Error("provide an isolated capstone SQLite path");
  const { app } = await makeApp(process.argv[3]);
  await app.listen(8789, "127.0.0.1");
  console.log("Decision assistant fixture listening at http://127.0.0.1:8789");
} else {
  await check(process.argv.includes("--network"));
}
