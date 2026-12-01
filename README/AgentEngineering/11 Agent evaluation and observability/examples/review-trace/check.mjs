import assert from "node:assert/strict";
import { performance } from "node:perf_hooks";
import { ROOT_CONTEXT, SpanKind, trace } from "@opentelemetry/api";
import { InMemorySpanExporter, SimpleSpanProcessor, TracerProvider } from "@opentelemetry/sdk-trace";

const exporter = new InMemorySpanExporter();
const provider = new TracerProvider({ spanProcessors: [new SimpleSpanProcessor({ exporter })] });
const tracer = provider.getTracer("tutorial.document-review", "1.0.0");
const privatePacket = { doc: "private-fixture-text", credential: "private-fixture-token" };
const fixtureUsage = { input: 70, output: 13, costMicros: 6 };

function spanContext(parent) {
  return trace.setSpan(ROOT_CONTEXT, parent);
}

function review() {
  const started = performance.now();
  const root = tracer.startSpan("review.run", { attributes: { "review.version": "v1" } });
  try {
    const worker = tracer.startSpan("review.worker", {
      attributes: { "review.role": "evidence" },
    }, spanContext(root));
    try {
      const model = tracer.startSpan("chat gpt-6.2-sol", {
        kind: SpanKind.CLIENT,
        attributes: {
          "gen_ai.operation.name": "chat",
          "gen_ai.provider.name": "openai",
          "gen_ai.request.model": "gpt-6.2-sol",
          "gen_ai.usage.input_tokens": fixtureUsage.input,
          "gen_ai.usage.output_tokens": fixtureUsage.output,
          "review.cost_micros": fixtureUsage.costMicros,
        },
      }, spanContext(worker));
      try {
        assert(privatePacket.doc.length);
      } finally {
        model.end();
      }
    } finally {
      worker.end();
    }
    const verifier = tracer.startSpan("review.verify_evidence", {
      attributes: { "review.checks_passed": 2, "review.accepted": true },
    }, spanContext(root));
    verifier.end();
  } finally {
    root.setAttribute("review.elapsed_ms", performance.now() - started);
    root.end();
  }
}

try {
  review();
  await provider.forceFlush();
  const spans = exporter.getFinishedSpans();
  const named = new Map(spans.map((span) => [span.name, span]));
  const root = named.get("review.run");
  const worker = named.get("review.worker");
  const model = named.get("chat gpt-6.2-sol");
  assert.equal(spans.length, 4);
  assert(spans.every((span) => span.spanContext().traceId === root.spanContext().traceId));
  assert.equal(worker.parentSpanContext.spanId, root.spanContext().spanId);
  assert.equal(model.parentSpanContext.spanId, worker.spanContext().spanId);
  assert.equal(named.get("review.verify_evidence").attributes["review.accepted"], true);
  assert.equal(model.attributes["review.cost_micros"], 6);
  assert(root.attributes["review.elapsed_ms"] >= 0);
  for (const secret of Object.values(privatePacket)) {
    assert(!JSON.stringify(spans.map((span) => span.attributes)).includes(secret));
  }
  console.log("Four related OpenTelemetry spans recorded with allowed attributes only");
} finally {
  await provider.shutdown();
}
