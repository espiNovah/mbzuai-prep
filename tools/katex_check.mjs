// Parse every $...$ and $$...$$ in the lessons, the formula sheet and the question bank with KaTeX
// (the same version the site loads), and report any that fail.
// Usage: node tools/katex_check.mjs [file ...]   (no arguments = check everything)
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, "tools", ".cache");
const VERSION = "0.16.11";
if (!existsSync(join(CACHE, "node_modules", "katex"))) {
  console.log(`Installing KaTeX ${VERSION} into tools/.cache (first run only)…`);
  execSync(`npm install --silent --no-save --prefix "${CACHE}" katex@${VERSION}`, { stdio: "inherit" });
}
const katex = createRequire(join(CACHE, "package.json"))("katex");

// Same idea as protectMath() in assets/js/app.js: skip fenced and inline code, then find math.
function mathIn(text) {
  const out = [];
  const noCode = text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  const re = /\$\$([\s\S]+?)\$\$|\$([^\s$](?:[^$\n]*?[^\s$])?)\$/g;
  let m;
  while ((m = re.exec(noCode))) out.push({ src: m[1] ?? m[2], display: m[1] != null });
  return out;
}

function check(label, text) {
  let bad = 0, n = 0;
  for (const { src, display } of mathIn(text)) {
    n++;
    try { katex.renderToString(src, { displayMode: display, throwOnError: true, strict: "ignore" }); }
    catch (e) { bad++; console.log(`✗ ${label}: ${e.message.split("\n")[0]}\n    ${src.slice(0, 120)}`); }
  }
  return { bad, n };
}

let files = process.argv.slice(2);
if (!files.length) {
  const L = join(ROOT, "content", "lessons");
  files = readdirSync(L).filter((f) => f.endsWith(".md")).map((f) => join(L, f));
  if (existsSync(join(ROOT, "content", "formulas.md"))) files.push(join(ROOT, "content", "formulas.md"));
  files.push(join(ROOT, "content", "questions.json"));
}
let bad = 0, n = 0;
for (const f of files) {
  if (f.endsWith(".json")) {
    for (const q of JSON.parse(readFileSync(f, "utf8"))) {
      const parts = [q.q, q.explain, ...(q.options || []), ...((q.why_wrong || []).filter(Boolean))];
      for (const p of parts) { const r = check(`${q.id || "?"}`, p); bad += r.bad; n += r.n; }
    }
  } else { const r = check(f.split("/").slice(-1)[0], readFileSync(f, "utf8")); bad += r.bad; n += r.n; }
}
console.log(`${n} math expressions checked, ${bad} failed.`);
process.exit(bad ? 1 : 0);
