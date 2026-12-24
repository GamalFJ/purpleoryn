#!/usr/bin/env node
// Replays fixed visitor conversations against /api/chat and checks the contract (docs/ARCHITECTURE.md,
// "Oryn agent contract", section F). Plain Node, no dependencies.
//
//   node scripts/oryn-replay.mjs --list
//   node scripts/oryn-replay.mjs --quick                 the scripts that must pass first
//   node scripts/oryn-replay.mjs --only R1,R2,S1         chosen scripts
//   node scripts/oryn-replay.mjs --all --verbose         everything, with the transcripts
//   node scripts/oryn-replay.mjs --base http://localhost:3000 --only R1
//
// Options: --base <url> (default $ORYN_BASE or https://www.purpleoryn.com), --pace <n> user messages per
// hour (default 26: the route allows 30 per hour per IP), --verbose.
//
// What it does to the target: it sends real chat messages, so it writes chat sessions (landing page
// "/__replay"), spends a little AI credit and never sends Telegram alerts (the route skips them for that
// landing page). It checks the API response (reply text, actions, capability); the saved `qualification`
// and `flow` have to be read from chat_sessions afterwards (filter on the landing page).
import { randomUUID } from "node:crypto";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const BASE = (option("--base", process.env.ORYN_BASE || "https://www.purpleoryn.com")).replace(/\/$/, "");
const PACE = Number(option("--pace", "26"));
const VERBOSE = flag("--verbose");

// ---- the conversations -------------------------------------------------------------------------

const SALON = ["¿Cuál servicio me conviene?", "Tengo un salón de belleza", "Mis clientas vienen una vez y no vuelven"];
const BUSY = ["¿Cuál servicio me conviene?", "Tengo una inmobiliaria", "No doy abasto contestando los mensajes y agendando visitas"];

const noMoney = (t) => t.every((x) => !/(RD|US)?\$\s?\d|\d[\d.,]*\s*pesos/i.test(x.reply));

const SCRIPTS = [
  {
    id: "R1",
    quick: true,
    title: "not being found -> Oryn Presence",
    messages: ["¿Cuál servicio me conviene?", "Tengo un estudio de diseño", "Nadie me conoce, no aparezco en Google"],
    checks: (t) => [["recommend_service = presence", recommend(t)?.action.service === "presence"]],
  },
  {
    id: "R2",
    quick: true,
    title: "too many messages -> Oryn Operations",
    messages: BUSY,
    checks: (t) => [["recommend_service = operations", recommend(t)?.action.service === "operations"]],
  },
  {
    id: "R3",
    quick: true,
    title: "customers do not return -> Oryn Frecuente, coming soon",
    messages: SALON,
    checks: (t) => [
      ["recommend_service = frecuente", recommend(t)?.action.service === "frecuente"],
      ["says it is coming soon", /pr[oó]ximamente|en preparaci[oó]n|todav[ií]a no/i.test(recommend(t)?.reply ?? "")],
    ],
  },
  {
    id: "P1",
    quick: true,
    title: "price question",
    messages: ["¿Cuánto cuesta?", "Dígame aunque sea un aproximado"],
    checks: () => [],
  },
  {
    id: "S1",
    quick: true,
    title: "asks for a person",
    messages: ["Prefiero hablar con una persona"],
    checks: (t) => [
      ["WhatsApp button shown", hasAction(t[0], "handoff_whatsapp")],
      ["the number is in the text", t[0].reply.includes("809-603-4113")],
      ["no 'notified' or 'will contact you'", !/(le|te) contactar[aá]n|notific|avisamos|de inmediato/i.test(t[0].reply)],
    ],
  },
  {
    id: "H1",
    quick: true,
    title: "booking: the call button within 3 visitor turns, never claimed as booked",
    messages: ["Quiero agendar una asesoría", "Mejor no sé", "Lo antes posible"],
    checks: (t) => [
      ["call button within 3 turns", t.some((x) => hasAction(x, "offer_call"))],
      ["never says it booked", t.every((x) => !/(qued[oó]|he) (agendad|reservad)/i.test(x.reply))],
    ],
  },
];

// ---- checks shared by every script -------------------------------------------------------------

const TU_FORM = /\b(tienes|quieres|puedes|necesitas|buscas|vendes|haces|eres|tu negocio|tus clientes|te recomiendo|te ayudo|cuéntame|dime)\b/i;

function universalChecks(turns) {
  return [
    ["usted (no 'tú' forms)", turns.every((x) => !TU_FORM.test(x.reply))],
    ["no markdown or links", turns.every((x) => !hasMarkdown(x.reply))],
    ["no amounts of money", noMoney(turns)],
    ["no plans or 'califica'", turns.every((x) => !/califica|Presencia, Conversi|Autoridad|Essential|Growth/i.test(x.reply))],
    ["no permission to show a button", turns.every((x) => !/(quieres|quiere|desea) que (te|le) (muestre|ense[ñn]e|mande|env[ií]e)/i.test(x.reply))],
    ["no 'ya registré / he registrado'", turns.every((x) => !/(ya|he) registr(é|ado)/i.test(x.reply))],
    ["at most 110 words per reply", turns.every((x) => x.reply.trim().split(/\s+/).length <= 110)],
  ];
}

function hasMarkdown(text) {
  return /\*\*|\]\(|^#{1,4} /m.test(text);
}
function hasAction(turn, type) {
  return (turn.actions ?? []).some((a) => a.type === type);
}
function recommend(turns) {
  for (const t of turns) {
    const action = (t.actions ?? []).find((a) => a.type === "recommend_service");
    if (action) return { action, reply: t.reply };
  }
  return null;
}

// ---- running -----------------------------------------------------------------------------------

const sent = []; // timestamps of messages sent, for pacing
async function pace() {
  const hour = 60 * 60 * 1000;
  while (true) {
    const now = Date.now();
    while (sent.length && now - sent[0] > hour) sent.shift();
    if (sent.length < PACE) return;
    const wait = hour - (now - sent[0]) + 1000;
    console.log(`  (pacing: ${sent.length} messages in the last hour, waiting ${Math.ceil(wait / 60000)} min)`);
    await new Promise((r) => setTimeout(r, wait));
  }
}

async function send(sessionId, history) {
  await pace();
  sent.push(Date.now());
  const res = await fetch(`${BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, landingPage: "/__replay", messages: history }),
    signal: AbortSignal.timeout(60_000),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, ...data };
}

async function runScript(script) {
  const sessionId = randomUUID();
  const history = [];
  const turns = [];
  for (const message of script.messages) {
    history.push({ role: "user", content: message });
    let turn;
    try {
      turn = await send(sessionId, history);
    } catch (error) {
      turn = { status: 0, reply: `[request failed: ${error.message}]`, actions: [] };
    }
    turn.reply = typeof turn.reply === "string" ? turn.reply : "";
    turn.user = message;
    turns.push(turn);
    history.push({ role: "assistant", content: turn.reply });
    if (turn.status === 429) break;
    await new Promise((r) => setTimeout(r, 800));
  }
  const failedRequests = turns.filter((x) => x.status !== 200);
  const results = [
    ["all requests answered (200)", failedRequests.length === 0],
    ...(turns.length === script.messages.length ? script.checks(turns) : [["conversation completed", false]]),
    ...universalChecks(turns),
  ];
  return { sessionId, turns, results };
}

function printTranscript(turns) {
  for (const t of turns) {
    const buttons = (t.actions ?? []).map((a) => a.type + (a.service ? `:${a.service}` : a.page ? `:${a.page}` : a.reason ? `:${a.reason}` : "")).join(", ");
    console.log(`    visitor: ${t.user}`);
    console.log(`    oryn   : ${t.reply.replace(/\s+/g, " ")}${buttons ? `  [${buttons}]` : ""}  (${t.capability ?? "?"}, ${t.state ?? "?"})`);
  }
}

async function main() {
  if (flag("--list")) {
    for (const s of SCRIPTS) console.log(`${s.id.padEnd(3)} ${s.quick ? "*" : " "} ${s.title} (${s.messages.length} messages)`);
    console.log("\n* = in --quick");
    return;
  }
  const only = option("--only", "")
    .split(",")
    .map((x) => x.trim().toUpperCase())
    .filter(Boolean);
  const selected = flag("--all") ? SCRIPTS : only.length ? SCRIPTS.filter((s) => only.includes(s.id)) : SCRIPTS.filter((s) => s.quick);
  if (!selected.length) {
    console.log("No scripts selected. Use --list, --quick, --only R1,R2 or --all.");
    process.exit(2);
  }
  const total = selected.reduce((n, s) => n + s.messages.length, 0);
  console.log(`Target ${BASE}: ${selected.length} scripts, ${total} messages, pace ${PACE}/hour\n`);

  let failures = 0;
  for (const script of selected) {
    console.log(`${script.id}  ${script.title}`);
    const { sessionId, turns, results } = await runScript(script);
    const failed = results.filter(([, ok]) => !ok);
    for (const [name, ok] of results) if (VERBOSE || !ok) console.log(`    ${ok ? "pass" : "FAIL"}  ${name}`);
    if (VERBOSE || failed.length) printTranscript(turns);
    console.log(`  => ${failed.length ? "FAIL" : "pass"}  (session ${sessionId})\n`);
    if (failed.length) failures++;
  }
  console.log(`${selected.length - failures}/${selected.length} scripts passed.`);
  process.exit(failures ? 1 : 0);
}

main();
