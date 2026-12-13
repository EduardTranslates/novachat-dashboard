// Node 26 runs the production TypeScript directly. Compare every deterministic
// field against the actual Python API, without a network or a running server.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { auditWithFallback, runLocalLqaFallback } from "../src/lib/lqaFallback.ts";

const data = JSON.parse(readFileSync(new URL("../src/data/novachat_data.json", import.meta.url))).lqa_checker;
const row = (target, locale = "es-ES", source = "", max_chars = "") =>
  ({ id: "test", target, locale, source, max_chars });
const probes = [
  row("Hola 👋", "es-ES", "", "6"), row("Hola 👋", "es-ES", "", "5"),
  row("👩‍💻", "ca-ES", "", "2"), row("e\u0301", "ca-ES", "", "1"),
  row("Estimado suscriptor:"), row("Hola, estimado cliente:"), row("Tiempo estimado"),
  row("Estimat lector", "ca-ES"), row("Estimats subscriptors", "ca-ES"),
  row("Mètode de pago", "ca-ES"), row("El pago mensual", "ca-ES"),
  row("Si no pago mensual, em cancel·len el pla?", "ca-ES"),
  row("Has visto https://ejemplo.es?"), row("Visita HTTPS://example.org/?q=1"),
  row("Guarda", "es-ES", "Save"), row("Suscripciones","es-ES","Subscription"),
  row("Desar","ca-ES","Save"), row("%d %s","es-ES","%s %d"), row(" "),
  row("👋".repeat(2000)), row("Vés a Ajustes", "ca-ES"), row("Configuració"),
].map((r,i) => ({...r,id:"probe-"+i}));
const profiles = {
  core: [data.glossary, data.rules],
  extended: [data.extended_glossary, data.extended_rules],
};
const groups = [];
for (const [profile,[terms]] of Object.entries(profiles)) {
  groups.push({profile,rows:data.sample_strings}, {profile,rows:probes});
  const approved = terms.flatMap((term,i) => ["es-ES","ca-ES"].map(locale =>
    ({...row(term[locale], locale, term.en),id:i+"-"+locale})));
  for (let i=0;i<approved.length;i+=100)
    groups.push({profile,rows:approved.slice(i,i+100),approved:true});
}
const expected = JSON.parse(execFileSync(process.env.PYTHON || "python", ["-c", [
  "import json, sys",
  "from api.lqa_check import build_response",
  "json.dump([build_response(g['rows'], g['profile']) for g in json.load(sys.stdin)], sys.stdout)",
].join("\n")], {input:JSON.stringify(groups),encoding:"utf8"}));

function stable({engine,elapsed_ms,python_version,...rest}) {
  return rest;
}
for (const [i,{rows,profile,approved}] of groups.entries()) {
  const actual = runLocalLqaFallback(rows,...profiles[profile],profile);
  assert.deepEqual(stable(actual),stable(expected[i]),profile+" group "+i);
  if (approved) assert.equal(actual.issue_count,0);
  if (rows === data.sample_strings) {
    assert.equal(actual.issue_count,14);
    assert.equal(actual.defect_count,12);
  }
  if (rows === probes) {
    const variants = actual.issues.filter(x => ["probe-14","probe-15","probe-16"].includes(x.id));
    assert.equal(variants.length,profile==="core" ? 3 : 0);
  }
}
for (const rows of [[row("X"),row("Y")],[row("x".repeat(2001))],
                    [row("x","es-ES","👋".repeat(2001))],[{...row("x"),id:"i".repeat(41)}]]) {
  assert.throws(() => runLocalLqaFallback(rows,...profiles.core));
}
const audit = () => auditWithFallback([row("Estimado lector")],...profiles.core,"core","single");
const savedFetch = globalThis.fetch;
try {
  for (const status of [400,413,422]) {
    globalThis.fetch = async () => Response.json({ok:false,error:"Rejected input"},{status});
    await assert.rejects(audit,/Rejected input/);
  }
  for (const status of [404,405,503]) {
    globalThis.fetch = async () => new Response(null,{status});
    assert.equal((await audit()).issues[0].check,"gendered_language");
  }
  globalThis.fetch = async () => { throw new Error("Offline"); };
  assert.equal((await audit()).engine,"ts-local-fallback");
} finally {
  globalThis.fetch = savedFetch;
}
console.log("PASS Python/TypeScript parity:",groups.reduce((n,g)=>n+g.rows.length,0),"rows + validation and fallback");
