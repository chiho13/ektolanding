import test from "node:test";
import assert from "node:assert/strict";

import { createLiveRoomWebMCP } from "../src/liveRoomWebMCP.js";

function openRoom(t, search = "") {
  let tool;
  const document = {
    location: { search },
    modelContext: { registerTool(definition) { tool = definition; } },
  };
  const observer = createLiveRoomWebMCP(document);
  t.after(() => observer.dispose());

  function connect() {
    const socket = new EventTarget();
    observer.attachSocket(socket);
    socket.dispatchEvent(new Event("open"));
    return (message) => socket.dispatchEvent(new MessageEvent("message", {
      data: JSON.stringify(message),
    }));
  }
  return { send: connect(), connect, location: document.location, read: (input = {}) => tool.execute(input) };
}

const row = {
  id: "sentence-42", speakerNumber: 2, state: "final", original: "Hello", translation: "Bonjour",
};
const snapshot = {
  type: "snapshot", status: "live", mode: "translate", targetLanguages: ["fr", "es", "ja"], rows: [row],
};
const audience = {
  sentenceId: 42, original: row.original, revision: 1, state: "translated",
  translations: { es: "Hola", ja: "こんにちは" },
};

test("a draft present on join can finalize in a partial frame without replaying the window", async (t) => {
  const { send, read, connect } = openRoom(t);
  const draft = { ...row, id: "sentence-43", state: "active", original: "Thanks", translation: "Merci" };
  send({ ...snapshot, rows: [row, draft] });
  const joined = await read();
  assert.deepEqual(joined.captions.map((item) => item.id), [row.id]);
  assert.equal(joined.captions[0].speakerNumber, 2);
  const drafts = await read({ includeDrafts: true });
  assert.equal(drafts.captions.find((item) => item.id === draft.id).state, "active");

  const rows = [row, { ...draft, state: "final" }];
  send({ type: "partial", rows });
  send({ type: "final", rows });
  const updated = await read({ after: joined.cursor });
  assert.deepEqual(updated.captions.map((item) => [item.id, item.state]), [[draft.id, "final"]]);

  const reconnected = connect();
  reconnected({ ...snapshot, rows });
  const replay = await read({ after: updated.cursor });
  assert.deepEqual(replay.captions, []);
  assert.equal(replay.gap, false);
  reconnected({ type: "partial", rows: [row, { ...rows[1], translation: "Merci beaucoup" }] });
  const correction = await read({ after: replay.cursor });
  assert.deepEqual(correction.captions.map((item) => item.translation), ["Merci beaucoup"]);
  assert.ok(correction.captions[0].revision > updated.captions[0].revision);
});

test("the viewer's language link does not filter snapshot translations or subsequent corrections", async (t) => {
  const { send, read, location } = openRoom(t, "?lang=es");
  send({ ...snapshot, audienceRows: [audience] });
  const initial = await read();
  assert.deepEqual(initial.availableLanguages, snapshot.targetLanguages);
  assert.equal(initial.captions.length, 1);
  assert.equal(initial.captions[0].original, "Hello");
  assert.deepEqual(initial.captions[0].translations, { fr: "Bonjour", es: "Hola", ja: "こんにちは" });
  location.search = "?lang=ja";
  assert.deepEqual(await read(), initial);

  const revised = { type: "audience_caption", ...audience, revision: 3 };
  send({ ...revised, state: "pending", translations: undefined });
  send({ ...revised, revision: 2, translations: { es: "Stale" } });
  assert.deepEqual((await read({ after: initial.cursor })).captions, []);
  send({ ...revised, translations: { es: "Buenas", ja: "こんにちは" } });
  const corrected = await read({ after: initial.cursor });
  assert.equal(corrected.captions.length, 1);
  assert.deepEqual(corrected.captions[0].translations, { fr: "Bonjour", es: "Buenas", ja: "こんにちは" });
  assert.ok(corrected.captions[0].revision > initial.captions[0].revision);
});

test("a secondary translation cannot finalize a draft or attach to a mismatched source", async (t) => {
  const { send, read } = openRoom(t);
  send({ ...snapshot, rows: [{ ...row, state: "active" }] });
  send({ type: "audience_caption", ...audience });
  assert.deepEqual((await read()).captions, []);
  assert.equal((await read({ includeDrafts: true })).captions[0].translations.es, "Hola");

  send({ type: "final", rows: [{ ...row, original: "Goodbye", translation: "Au revoir" }] });
  const finalized = await read();
  assert.deepEqual(finalized.captions[0].translations, { fr: "Au revoir" });
  send({ type: "audience_caption", ...audience, original: "Goodbye", revision: 2, translations: { es: "Adiós" } });
  const late = await read({ after: finalized.cursor });
  assert.deepEqual(late.captions[0].translations, { fr: "Au revoir", es: "Adiós" });
});

test("the primary translation survives single-language and unspecified-language snapshots", async (t) => {
  const { send, read } = openRoom(t);
  send({ ...snapshot, targetLanguages: undefined });
  assert.equal((await read()).captions[0].translation, "Bonjour");
  send({ ...snapshot, targetLanguages: ["fr"] });
  const named = await read();
  assert.deepEqual(named.availableLanguages, ["fr"]);
  assert.deepEqual(named.captions[0].translations, { fr: "Bonjour" });
});

test("hiding originals redacts earlier updates, snapshots and drafts without hiding translations", async (t) => {
  const { send, read } = openRoom(t);
  send({ ...snapshot, rows: [] });
  const before = await read();
  send({ type: "final", rows: [row] });
  assert.equal((await read()).captions[0].original, "Hello");
  send({ type: "status", status: "live", hideOriginals: true });
  send({ type: "partial", rows: [row, {
    ...row, id: "sentence-43", state: "active", original: "Private", translation: "",
  }] });
  for (const result of [await read({ includeDrafts: true }), await read({ after: before.cursor })]) {
    assert.doesNotMatch(JSON.stringify(result), /Hello|Private/);
    assert.ok(result.captions.every((item) => !Object.hasOwn(item, "original")));
  }
  assert.deepEqual((await read({ includeDrafts: true })).captions.map((item) => item.translation), ["Bonjour"]);
  send({ type: "status", status: "live", hideOriginals: false });
  send({ type: "final", rows: [{ ...row, id: "sentence-43", original: "Public", translation: "Public" }] });
  assert.equal((await read()).captions.at(-1).original, "Public");
});

test("an explicit structured clear never falls back to legacy text", async (t) => {
  const { send, read } = openRoom(t);
  send(snapshot);
  send({ type: "partial", rows: [], text: "P:Fallback" });
  send({ type: "final", text: "Ignored while structured" });
  assert.deepEqual((await read()).captions, []);
});

test("legacy snapshots distinguish history, drafts and final text on shutdown", async (t) => {
  const { send, read } = openRoom(t);
  send({
    type: "snapshot", status: "live", mode: "captions",
    history: [{ text: "Welcome" }], latestPartial: { text: "Thank" },
  });
  const initial = await read();
  assert.deepEqual(initial.captions.map((item) => item.original), ["Welcome"]);
  assert.equal((await read({ includeDrafts: true })).captions.at(-1).original, "Thank");
  send({ type: "ended", text: "Thank you" });
  const last = await read({ after: initial.cursor });
  assert.equal(last.status, "ended");
  assert.deepEqual(last.captions.map((item) => item.original), ["Thank you"]);
});

test("ended frames can signal a retryable room or a full room", async (t) => {
  const { send, read } = openRoom(t);
  for (const status of ["missing", "expired", "full"]) {
    send(snapshot);
    send({ type: "ended", status });
    assert.equal((await read()).status, status === "full" ? "full" : "waiting");
  }
});

test("prefixed legacy frames separate final and active translations without exposing hidden text", async (t) => {
  const { send, read } = openRoom(t);
  send({ type: "snapshot", status: "live", mode: "translate", hideOriginals: true });
  send({ type: "partial", mode: "translate", text: "P:Hello\nPT:Bonjour\nC:Thanks\nT:Merci" });
  const final = await read();
  assert.deepEqual(final.captions.map((item) => item.translation), ["Bonjour"]);
  const all = await read({ includeDrafts: true });
  assert.deepEqual(all.captions.map((item) => item.translation), ["Bonjour", "Merci"]);
  assert.doesNotMatch(JSON.stringify(all), /Hello|Thanks/);
});

test("a stale or withdrawn draft cannot be revived by a late audience translation", async (t) => {
  const { send, read } = openRoom(t);
  const active = { ...row, state: "active" };
  send({ ...snapshot, hideOriginals: true, rows: [active] });
  send({ type: "partial", rows: [{ ...active, original: "Revised", translation: "" }] });
  assert.deepEqual((await read({ includeDrafts: true })).captions, []);
  send({ type: "audience_caption", ...audience });
  assert.deepEqual((await read({ includeDrafts: true })).captions, []);
  send({ type: "partial", rows: [{ ...row, id: "sentence-43" }] });
  const before = await read();
  send({ type: "audience_caption", ...audience, revision: 2, original: "Revised" });
  assert.deepEqual((await read({ after: before.cursor, includeDrafts: true })).captions, []);
});

test("legacy reconnects and repeated prefixes do not replay history or consume the current draft", async (t) => {
  const { send, connect, read } = openRoom(t);
  const frame = { type: "snapshot", status: "live", history: [{ text: "Welcome" }] };
  send(frame);
  const first = await read();
  const next = connect();
  next(frame);
  assert.deepEqual((await read({ after: first.cursor })).captions, []);
  next({ type: "partial", text: "P:Hello\nC:Now" });
  const current = await read({ includeDrafts: true });
  next({ type: "final", text: "P:Hello" });
  assert.deepEqual(await read({ includeDrafts: true }), current);
  next({ type: "final", rows: [row] });
  assert.deepEqual((await read()).captions.map((item) => item.id), [row.id]);
});

test("new snapshots replace prior target language labels and caption-only rooms keep originals", async (t) => {
  const { send, read } = openRoom(t);
  send(snapshot);
  send({ ...snapshot, targetLanguages: undefined, targetLanguage: "es", rows: [{ ...row, translation: "Hola" }] });
  const current = await read();
  assert.deepEqual(current.availableLanguages, ["es"]);
  assert.deepEqual(current.captions[0].translations, { es: "Hola" });
  send({ type: "snapshot", mode: "captions", hideOriginals: true, rows: [{ ...row, translation: "" }] });
  assert.equal((await read()).captions[0].original, "Hello");
});

test("hidden originals stay private when matching a secondary translation without language metadata", async (t) => {
  const { send, read } = openRoom(t);
  send({ ...snapshot, targetLanguages: undefined, hideOriginals: false, latestPartial: { hideOriginals: true } });
  send({ type: "audience_caption", ...audience });
  const result = await read();
  assert.doesNotMatch(JSON.stringify(result), /Hello/);
  assert.deepEqual(result.captions[0].translations, audience.translations);
  assert.deepEqual(result.availableLanguages, ["es", "ja"]);
  const next = await read({ after: result.cursor });
  assert.deepEqual(next.availableLanguages, result.availableLanguages);
  assert.deepEqual(next.captions, []);
});
