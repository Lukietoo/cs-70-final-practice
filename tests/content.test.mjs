// Content checks for the question bank. No dependencies: run with
//   node --test tests/
// Loads the same scripts index.html loads, in the same order, into one
// global scope (like a browser), then checks the data and renders every
// Markdown + LaTeX field with the site's own md() and the vendored KaTeX.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = rel => fs.readFileSync(path.join(ROOT, rel), "utf8");
const indexHtml = read("index.html");
const scripts = [...indexHtml.matchAll(/<script\s+src="([^"]+)"/g)].map(m => m[1]);

// One context = one global scope shared by every classic script, so a
// top-level const declared in two data files fails here as it does in a browser.
const ctx = vm.createContext({ console });
ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
const loadErrors = [];
for (const src of scripts.filter(s => s !== "assets/app.js")) {
  try { vm.runInContext(read(src), ctx, { filename: src }); }
  catch (e) { loadErrors.push(`${src}: ${e.message}`); }
}
const { BANK, katex, marked } = ctx;

// The site's own md(), lifted out of app.js so the test follows any change to it.
const appJs = read("assets/app.js");
const mdSrc = appJs.match(/function md\(src\) \{[\s\S]*?\n  \}\n/);
const md = mdSrc && vm.runInContext(`(${mdSrc[0]})`, ctx);

const fields = () => [
  ...[...BANK.questions].flatMap(q => ["ctx", "stem", "hint", "sol"].map(k => [`${q.source} (${q.topics.join(",")}) ${k}`, q[k]])),
  ...[...BANK.cards].flatMap(c => [[`card ${c.id} (${c.topic}) front`, c.front], [`card ${c.id} (${c.topic}) back`, c.back]]),
].filter(([, v]) => v);

test("every script in index.html exists and loads", () => {
  for (const src of scripts) assert.ok(fs.existsSync(path.join(ROOT, src)), `missing ${src}`);
  assert.deepEqual(loadErrors, []);
  assert.ok(BANK && katex && marked, "BANK, katex and marked should be defined");
});

test("stylesheets and images referenced by the page and the data exist", () => {
  const refs = [...indexHtml.matchAll(/<link[^>]+href="([^"#:]+)"/g)].map(m => m[1]);
  for (const [, text] of fields()) for (const m of text.matchAll(/\b(img\/[\w.-]+\.(?:png|jpe?g|svg|webp|gif))/g)) refs.push(m[1]);
  const missing = refs.filter(r => !fs.existsSync(path.join(ROOT, r)));
  assert.deepEqual(missing, []);
});

test("topics have unique ids and every question and card points at one", () => {
  const ids = [...BANK.topics].map(t => t.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate topic id");
  const known = new Set(ids);
  const bad = [
    ...[...BANK.questions].flatMap(q => [...q.topics].filter(t => !known.has(t)).map(t => `${q.source}: ${t}`)),
    ...[...BANK.cards].filter(c => !known.has(c.topic)).map(c => `card ${c.id}: ${c.topic}`),
  ];
  assert.deepEqual(bad, []);
});

test("every question has a source, a stem and a solution", () => {
  const bad = [...BANK.questions].filter(q => !q.source || !String(q.stem || "").trim() || !String(q.sol || "").trim()).map(q => q.source || q.id);
  assert.deepEqual(bad, []);
  assert.ok(BANK.questions.length > 0 && BANK.cards.length > 0);
});

test("every LaTeX snippet compiles in KaTeX", () => {
  assert.ok(md, "could not find md() in assets/app.js");
  // Same extraction and options as md(), but strict, so a typo fails here
  // instead of rendering as red text on the page.
  const macros = JSON.parse(appJs.match(/macros: (\{.*\}) \}\)/)[1]);
  const failures = [];
  for (const [where, text] of fields()) {
    const math = [];
    text.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => (math.push([t, true]), ""))
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => (math.push([t, true]), ""))
      .replace(/(^|[^\\])\$((?:\\\$|[^$])+?)\$/g, (_, pre, t) => (math.push([t, false]), pre));
    for (const [tex, displayMode] of math) {
      try { katex.renderToString(tex, { displayMode, throwOnError: true, strict: "ignore", macros: { ...macros } }); }
      catch (e) { failures.push(`${where}: ${e.message.split("\n")[0]}  [${tex.slice(0, 60)}]`); }
    }
  }
  assert.deepEqual(failures, []);
});

test("md() restores every math placeholder and leaves no unpaired $", () => {
  const bad = [];
  for (const [where, text] of fields()) {
    const html = md(text);
    if (/\u0000|\uFFFD/.test(html)) bad.push(`${where}: math placeholder left in the output`);
    if (/katex-error/.test(html)) bad.push(`${where}: KaTeX error`);
  }
  // Render again with math swapped out: any $ still in the text is an
  // unpaired delimiter, unless the source wrote it as a literal \$.
  const realKatex = ctx.katex;
  ctx.katex = { renderToString: () => "" };
  try {
    for (const [where, text] of fields()) {
      const dollars = (md(text).replace(/<[^>]+>/g, "").match(/\$/g) || []).length;
      const literal = (text.match(/\\\$/g) || []).length;
      if (dollars > literal) bad.push(`${where}: ${dollars - literal} unpaired $`);
    }
  } finally { ctx.katex = realKatex; }
  assert.deepEqual(bad, []);
});

test("every diagram has alt text", () => {
  const bad = [];
  for (const [where, text] of fields()) for (const m of text.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) if (!m[1].trim()) bad.push(`${where}: ${m[2]}`);
  assert.deepEqual(bad, []);
});
