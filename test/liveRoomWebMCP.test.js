import test from "node:test";
import assert from "node:assert/strict";
import { getEventListeners } from "node:events";
import { setImmediate } from "node:timers/promises";

import { createLiveRoomWebMCP } from "../src/liveRoomWebMCP.js";

class ViewerSocket extends EventTarget {
  operations = [];

  send() { this.operations.push("send"); }
  close() { this.operations.push("close"); }

  receive(message) {
    this.dispatchEvent(new MessageEvent("message", { data: JSON.stringify(message) }));
  }

  disconnect(code, reason) {
    this.dispatchEvent(Object.assign(new Event("close"), { code, reason }));
  }

  get attachedListeners() {
    return ["open", "message", "close", "error"].flatMap((type) => getEventListeners(this, type));
  }
}

function row(number, state = "final", original = "Line " + number) {
  return { id: "sentence-" + number, original, translation: "", state };
}

async function setup(t) {
  const registrations = [];
  const modelContext = {
    registerTool(tool, { signal }) { registrations.push({ tool, signal }); },
  };
  const bridge = createLiveRoomWebMCP({ modelContext });
  const socket = new ViewerSocket();
  bridge.attachSocket(socket);
  t.after(() => bridge.dispose());
  await setImmediate();
  assert.equal(registrations.length, 1);
  const { tool, signal } = registrations[0];
  return { bridge, socket, tool, signal, read: (...args) => tool.execute(...args) };
}

test("missing WebMCP and registration failures leave the viewer's listeners alone", async () => {
  for (const modelContext of [
    undefined,
    { registerTool() { throw new Error("disabled"); } },
    { registerTool: async () => { throw new Error("rejected"); } },
  ]) {
    const socket = new ViewerSocket();
    const viewer = () => {};
    socket.addEventListener("message", viewer);
    const bridge = createLiveRoomWebMCP({ modelContext });
    bridge.attachSocket(socket);
    await setImmediate();
    assert.deepEqual(socket.attachedListeners, [viewer]);
    bridge.dispose();
    assert.deepEqual(socket.attachedListeners, [viewer]);
    assert.deepEqual(socket.operations, []);
  }
});

test("a read-only tool observes speech without sending, timing out or closing the viewer socket", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { bridge, socket, signal, tool, read } = await setup(t);
  assert.equal(tool.name, "read_live_captions");
  assert.equal(tool.annotations.readOnlyHint, true);
  assert.equal(tool.annotations.untrustedContentHint, true);
  socket.dispatchEvent(new Event("open"));
  socket.dispatchEvent(new MessageEvent("message", { data: "invalid JSON" }));
  socket.receive({ type: "partial", mode: "captions", rows: [row(1, "active")] });
  t.mock.timers.tick(8_001);
  const result = await read({ includeDrafts: true });
  assert.equal(result.status, "live");
  assert.equal(result.mode, "captions");
  assert.equal(result.captions[0].original, "Line 1");
  assert.equal(result.gap, false);
  bridge.dispose();
  assert.equal(signal.aborted, true);
  assert.deepEqual(socket.attachedListeners, []);
  assert.deepEqual(socket.operations, []);
});

test("a late registration failure after a StrictMode remount cannot disable the new tool", async (t) => {
  const pending = Promise.withResolvers();
  const registrations = [];
  const modelContext = {
    registerTool(tool, { signal }) {
      registrations.push({ tool, signal });
      if (registrations.length === 1) return pending.promise;
    },
  };
  const first = createLiveRoomWebMCP({ modelContext });
  first.attachSocket(new ViewerSocket());
  first.dispose();
  const second = createLiveRoomWebMCP({ modelContext });
  t.after(() => second.dispose());
  const socket = new ViewerSocket();
  second.attachSocket(socket);
  pending.reject(new Error("first registration cancelled"));
  await setImmediate();
  assert.equal(registrations[0].signal.aborted, true);
  assert.equal(registrations[1].signal.aborted, false);
  socket.receive({ type: "snapshot", status: "live", rows: [row(1)] });
  assert.equal((await registrations[1].tool.execute({})).captions.length, 1);
});

test("socket lifecycle events wake reads even without any caption frames", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  for (const [code, reason, expected] of [
    [4409, "", "full"], [1000, "full", "full"], [1000, "ended", "ended"],
    [4004, "", "waiting"], [1000, "expired", "waiting"], [1000, "missing", "waiting"],
    [1000, "refreshing", "reconnecting"], [1006, "", "reconnecting"],
  ]) {
    const { socket, read } = await setup(t);
    socket.dispatchEvent(new Event("open"));
    assert.equal((await read({})).status, "waiting");
    socket.receive({ type: "status", status: "live" });
    const { cursor } = await read({});
    const waiting = read({ after: cursor, waitMs: 25000 });
    socket.disconnect(code, reason);
    const result = await waiting;
    assert.equal(result.status, expected);
    assert.ok(result.cursor > cursor);
    if (expected === "full" || expected === "ended") {
      assert.equal((await read({ after: result.cursor, waitMs: 25000 })).status, expected);
    }
  }
});

test("replacing a socket preserves cursors and ignores stale events", async (t) => {
  const { socket, bridge, read } = await setup(t);
  const snapshot = { type: "snapshot", status: "live", rows: [row(1)] };
  socket.receive(snapshot);
  const { cursor } = await read({});
  socket.dispatchEvent(new Event("error"));
  assert.equal((await read({})).status, "reconnecting");
  const replacement = new ViewerSocket();
  bridge.attachSocket(replacement);
  assert.deepEqual(socket.attachedListeners, []);
  replacement.receive({ ...snapshot, rows: [row(1), row(2)] });
  socket.disconnect(4409, "full");
  const update = await read({ after: cursor });
  assert.equal(update.status, "live");
  assert.equal(update.gap, false);
  assert.deepEqual(update.captions.map((caption) => caption.id), ["sentence-2"]);
  assert.ok(update.cursor > cursor);
});

test("waiting reads time out, abort independently, and reject on disposal", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { socket, bridge, read } = await setup(t);
  socket.receive({ type: "snapshot", status: "live", rows: [] });
  const { cursor } = await read({});
  const controller = new AbortController();
  const input = { after: cursor, waitMs: 25000 };
  const cancelled = read(input, { signal: controller.signal });
  const timed = read(input);
  controller.abort();
  await assert.rejects(cancelled, { name: "AbortError" });
  assert.deepEqual(getEventListeners(controller.signal, "abort"), []);
  t.mock.timers.tick(24999);
  assert.equal(await Promise.race([timed, setImmediate("pending")]), "pending");
  t.mock.timers.tick(1);
  const result = await timed;
  assert.equal(result.cursor, cursor);
  assert.deepEqual(result.captions, []);
  const disposed = read(input);
  bridge.dispose();
  await assert.rejects(disposed, { name: "AbortError" });
});

test("draft churn neither wakes final-only reads nor evicts durable updates", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { socket, read } = await setup(t);
  socket.receive({ type: "snapshot", status: "live", rows: [] });
  const start = await read({});
  socket.receive({ type: "final", rows: [row(1)] });
  const { cursor } = await read({});
  const input = { after: cursor, waitMs: 25000 };
  const finals = read(input);
  const drafts = read({ ...input, includeDrafts: true });
  for (let i = 1; i <= 350; i++) {
    socket.receive({ type: "partial", rows: [row(1), row(2, "active", "Draft " + i)] });
  }
  assert.equal((await drafts).captions[0].state, "active");
  const latest = await read({ after: cursor, includeDrafts: true });
  assert.deepEqual(latest.captions.map((caption) => caption.original), ["Draft 350"]);
  const current = await read({ after: latest.cursor, includeDrafts: true });
  assert.deepEqual(current.captions, latest.captions);
  const retained = await read({ after: start.cursor });
  assert.equal(retained.gap, false);
  assert.deepEqual(retained.captions.map((caption) => caption.id), ["sentence-1"]);
  socket.receive({ type: "partial", rows: [row(1), row(2, "final", "Draft 350")] });
  const completed = await finals;
  assert.deepEqual(completed.captions.map((caption) => caption.state), ["final"]);
  assert.ok(completed.cursor > latest.cursor);
});

test("expired, invalid and future cursors return a fresh snapshot without waiting", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { socket, read } = await setup(t);
  socket.receive({ type: "snapshot", status: "live", rows: [] });
  const start = await read({});
  socket.receive({ type: "final", rows: [row(1)] });
  const first = await read({});
  for (let i = 2; i <= 257; i++) {
    socket.receive({ type: "final", rows: [row(i)] });
  }
  const boundary = await read({ after: first.cursor });
  assert.equal(boundary.gap, false);
  assert.equal(boundary.captions[0].id, "sentence-2");
  const snapshot = await read({});
  assert.equal(snapshot.captions.length, 10);
  assert.equal(snapshot.captions[0].id, "sentence-248");
  assert.equal(snapshot.captions.at(-1).id, "sentence-257");
  for (const after of [start.cursor, -1, 0.5, snapshot.cursor + 1]) {
    const result = await read({ after, waitMs: 25000 });
    assert.equal(result.gap, true);
    assert.equal(result.cursor, snapshot.cursor);
    assert.deepEqual(result.captions, snapshot.captions);
  }
});

test("an empty initial read waits for a snapshot and a final line arrives with the terminal status", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { socket, read } = await setup(t);
  const first = read({ waitMs: 1000 });
  socket.dispatchEvent(new Event("open"));
  assert.equal(await Promise.race([first, setImmediate("pending")]), "pending");
  socket.receive({ type: "snapshot", status: "live", history: [] });
  const initial = await first;
  assert.equal(initial.status, "live");
  const waiting = read({ after: initial.cursor, waitMs: 1000 });
  socket.receive({ type: "ended", status: "closed", text: "Goodbye" });
  const last = await waiting;
  assert.equal(last.status, "ended");
  assert.deepEqual(last.captions.map((part) => part.original), ["Goodbye"]);
});

test("reusing a draft cursor waits for a new revision or a clear", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { socket, read } = await setup(t);
  const frame = { type: "partial", rows: [row(3, "active")] };
  socket.receive(frame);
  const { cursor } = await read({ includeDrafts: true });
  const next = read({ after: cursor, waitMs: 500, includeDrafts: true });
  socket.receive(frame);
  assert.equal(await Promise.race([next, setImmediate("pending")]), "pending");
  socket.receive({ type: "partial", rows: [] });
  const clear = await next;
  assert.ok(clear.cursor > cursor);
  assert.deepEqual(clear.captions, []);
});

test("a failed observer attachment or cleanup cannot interrupt a viewer", async (t) => {
  const { bridge, signal } = await setup(t);
  const broken = {
    addEventListener() { throw new Error("Cannot attach"); },
    removeEventListener() { throw new Error("Cannot remove"); },
  };
  assert.doesNotThrow(() => bridge.attachSocket(broken));
  assert.equal(signal.aborted, true);
  assert.doesNotThrow(() => bridge.dispose());
});
