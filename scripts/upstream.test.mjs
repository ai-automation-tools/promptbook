// Self-check for the frontmatter handling both upstream scripts depend on.
// Run: node scripts/upstream.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Mirrors of the helpers in check-upstream-drift.mjs. Kept inline so the check
// runs standalone; if these drift from the originals the assertions below are
// what catches it.
const splitFrontmatter = (raw) => {
  const t = raw.replace(/^﻿/, "").replace(/\r\n/g, "\n");
  if (!t.startsWith("---\n")) return { fm: "", body: t };
  const end = t.indexOf("\n---", 3);
  if (end === -1) return { fm: "", body: t };
  return { fm: t.slice(4, end), body: t.slice(end + 4) };
};

const readUpstream = (fm) => {
  const m = fm.match(/^upstream:\n((?:[ \t]+.*\n?)*)/m);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^\s+([a-z_]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
};

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

// --- frontmatter splitting ---
const doc = "---\nname: x\nupstream:\n  match: exact\n  repo: a/b\n  path: skills/x/SKILL.md\n---\n\n# Title\n\nbody\n";
assert.equal(splitFrontmatter(doc).body.trim(), "# Title\n\nbody");
assert.ok(splitFrontmatter(doc).fm.includes("upstream:"));

// CRLF is the norm in this library — 2,131 of 2,132 files.
assert.deepEqual(splitFrontmatter(doc.replace(/\n/g, "\r\n")), splitFrontmatter(doc));

// A BOM must not stop the frontmatter being recognised.
assert.ok(splitFrontmatter("﻿" + doc).fm.includes("name: x"));

// No frontmatter at all: everything is body, nothing blows up.
assert.equal(splitFrontmatter("# Just a heading\n").fm, "");
assert.equal(readUpstream(""), null);

// --- upstream block parsing ---
const u = readUpstream(splitFrontmatter(doc).fm);
assert.equal(u.match, "exact");
assert.equal(u.repo, "a/b");
assert.equal(u.path, "skills/x/SKILL.md");

// The block must be read even when it is not the last key.
const mid = "---\nupstream:\n  match: similar\n  repo: c/d\nname: y\n---\nbody\n";
assert.equal(readUpstream(splitFrontmatter(mid).fm).repo, "c/d");

// --- body comparison ignores frontmatter ---
// This is the whole point: local copies carry an emoji name and an upstream
// block, so comparing raw files would flag every skill as drifted forever.
const local = "---\nname: \"🛠️ thing\"\nupstream:\n  match: exact\n---\n\n# Thing\n\nSame body.\n";
const remote = "---\nname: thing\n---\n\n# Thing\n\nSame body.\n";
assert.equal(norm(splitFrontmatter(local).body), norm(splitFrontmatter(remote).body));

// A real content change must still register.
const changed = remote.replace("Same body.", "Different body entirely.");
assert.notEqual(norm(splitFrontmatter(local).body), norm(splitFrontmatter(changed).body));

// --- stamping is idempotent ---
// Re-running the backfill must replace the block, never stack a second one.
const LIB = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")),
  "..", "site", "library", "3_Skills");
if (fs.existsSync(LIB)) {
  const sample = path.join(LIB, "Content", "General", "humanizer", "SKILL.md");
  if (fs.existsSync(sample)) {
    const fm = splitFrontmatter(fs.readFileSync(sample, "utf8")).fm;
    assert.equal((fm.match(/^upstream:$/gm) || []).length, 1, "exactly one upstream block");
    assert.ok(readUpstream(fm).repo, "stamped file has a repo");
  }
}

// --- resync re-stamping ---
// Mirror of stampUpstream in resync-upstream.mjs. The risk it guards is a
// resync that rewrites 68 files and quietly corrupts the one block the drift
// checker reads next week: a duplicated key, a dropped `repo`, or curation
// outside the block getting eaten.
const stampUpstream = (fm, { ref, checked }) =>
  fm.replace(/^upstream:\n((?:[ \t]+.*\n?)*)/m, (_all, block) => {
    const keep = block.split("\n").filter((l) => l.trim() && !/^\s+(ref|checked|match):/.test(l));
    return ["upstream:", "  match: exact", ...keep, `  ref: ${ref}`, `  checked: ${checked}`]
      .join("\n") + "\n";
  }).replace(/\n?$/, "\n");

const before = "name: \"🛠️ thing\"\ntags: [\"a\"]\nupstream:\n  match: similar\n" +
  "  repo: a/b\n  path: skills/thing/SKILL.md\n  ref: old\n  checked: 2020-01-01\n";
const after = stampUpstream(before, { ref: "newsha", checked: "2026-08-26" });
const su = readUpstream(after);
assert.equal(su.match, "exact", "a resynced body is an exact match");
assert.equal(su.ref, "newsha");
assert.equal(su.checked, "2026-08-26");
assert.equal(su.repo, "a/b", "repo survives re-stamping");
assert.equal(su.path, "skills/thing/SKILL.md", "path survives re-stamping");
assert.equal((after.match(/^upstream:$/gm) || []).length, 1, "still exactly one upstream block");
assert.equal((after.match(/^\s+ref:/gm) || []).length, 1, "no duplicated ref");
assert.ok(after.includes("tags: [\"a\"]"), "local curation outside the block is untouched");

// Idempotent: stamping the result again changes nothing.
assert.equal(stampUpstream(after, { ref: "newsha", checked: "2026-08-26" }), after);

// `tags:` after the block, the way splitFrontmatter hands it over (no trailing
// newline, as in 2_Agents/AI_ML/Other/model-evaluator.md): `---` gets its own line.
const tagsLast = "name: model-evaluator\nupstream:\n  match: exact\n  repo: a/b\n" +
  "  path: agents/model-evaluator.md\n  ref: old\n  checked: 2020-01-01\ntags: [\"agent\"]";
const restamped = `---\n${stampUpstream(tagsLast, { ref: "newsha", checked: "2026-10-23" })}---\nbody`;
assert.ok(restamped.endsWith("\ntags: [\"agent\"]\n---\nbody"), "frontmatter closes on its own line");
assert.equal(readUpstream(stampUpstream(tagsLast, { ref: "newsha", checked: "2026-10-23" })).ref, "newsha");

// --- the `match:` vocabulary is attribution confidence, never a drift verdict ---
// `behind` is check-upstream-drift.mjs's verdict for "a quarter or more of
// upstream's lines are absent from this copy".
// attribute-upstream.mjs used to stamp the same word as a confidence label, so
// seven skills sat in the library looking like a live problem that was not one.
// Renamed to `similar` on 2026-08-29; this assertion is what stops it coming back.
{
  const HERE = path.dirname(new URL(import.meta.url).pathname.replace(/^[/]([A-Za-z]:)/, "$1"));
  const LIB = path.join(HERE, "..", "site", "library");
  // `vendor`: a system prompt the vendor publishes only on its own page (`url`, no repo).
  const KNOWN = new Set(["exact", "prefix", "similar", "ambiguous", "unknown", "fork", "vendor"]);
  const walk = (dir, match, out = []) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p, match, out);
      else if (match(e.name)) out.push(p);
    }
    return out;
  };
  const bad = [];
  let stamped = 0;
  // Agents carry the same block since 2026-10-17 (attribute-upstream.mjs --agents).
  const files = [
    ...walk(path.join(LIB, "3_Skills"), (n) => n === "SKILL.md"),
    ...walk(path.join(LIB, "2_Agents"), (n) => n.endsWith(".md")),
    // System prompts since 2026-10-23 (attribute-system-prompts.mjs).
    ...walk(path.join(LIB, "5_System_Prompts"), (n) => n.endsWith(".md") && n.toLowerCase() !== "readme.md"),
  ];
  for (const f of files) {
    const u = readUpstream(splitFrontmatter(fs.readFileSync(f, "utf8")).fm);
    if (!u || !u.match) continue;
    stamped++;
    if (!KNOWN.has(u.match)) bad.push(path.relative(LIB, f) + ": match: " + u.match);
  }
  assert.deepEqual(bad, [], "every upstream.match must be a known attribution verdict");
  console.log("  " + stamped + " stamped skills, agents and system prompts, every match: value in the vocabulary");

  // --- every vendored item names its source (Mike, 2026-10-23) ---
  // Skills, agents and system prompts carry an `upstream:` block with a GitHub
  // `repo` (unknown/ambiguous do not count: they name no single repo), or, for a
  // system prompt a vendor publishes only on its own page, `match: vendor` + `url`.
  // MCP cards name theirs in `server.repo`. Folder README files are not items.
  const unsourced = [];
  const block = (fm, key) => {
    const m = fm.match(new RegExp(`^${key}:\\n((?:[ \\t]+.*\\n?)*)`, "m"));
    return m ? Object.fromEntries(m[1].split("\n").map((l) => l.match(/^\s+([a-z_]+):\s*(.*)$/)).filter(Boolean)
      .map(([, k, v]) => [k, v.trim().replace(/^["']|["']$/g, "")])) : null;
  };
  for (const f of files) {
    if (path.basename(f).toLowerCase() === "readme.md") continue;
    const u = readUpstream(splitFrontmatter(fs.readFileSync(f, "utf8")).fm);
    const named = u && ((u.repo && u.match !== "unknown" && u.match !== "ambiguous") || (u.match === "vendor" && u.url));
    if (!named) unsourced.push(path.relative(LIB, f).split(path.sep).join("/"));
  }
  for (const f of walk(path.join(LIB, "6_MCP_Servers"), (n) => n.endsWith(".md") && n.toLowerCase() !== "readme.md")) {
    if (!block(splitFrontmatter(fs.readFileSync(f, "utf8")).fm, "server")?.repo) unsourced.push(path.relative(LIB, f).split(path.sep).join("/"));
  }
  // Guides and prompts too (Mike, 2026-10-26: every card shows a repo link, the unlinked ones
  // were archived). A prompt copied from a collection carries `upstream.repo`; a guide is
  // written here, so it names the tool it documents in a bare `repo:` line.
  const isMd = (n) => n.endsWith(".md") && n.toLowerCase() !== "readme.md";
  for (const f of walk(path.join(LIB, "4_Prompts"), isMd)) {
    const u = readUpstream(splitFrontmatter(fs.readFileSync(f, "utf8")).fm);
    if (!u?.repo || u.match === "unknown" || u.match === "ambiguous") unsourced.push(path.relative(LIB, f).split(path.sep).join("/"));
  }
  // Skill library cards (3_Skills/Libraries, one per repo since 2026-10-27) are written here
  // too, so like a guide they name their repo in a bare `repo:` line.
  for (const f of [...walk(path.join(LIB, "1_Guides"), isMd), ...walk(path.join(LIB, "3_Skills", "Libraries"), isMd)]) {
    if (!/^repo:\s*[\w.-]+\/[\w.-]+\s*$/m.test(splitFrontmatter(fs.readFileSync(f, "utf8")).fm)) unsourced.push(path.relative(LIB, f).split(path.sep).join("/"));
  }
  assert.deepEqual(unsourced, [], "every item must name a repo (upstream.repo, match: vendor + url, server.repo, or a guide's repo:)");
  console.log("  every skill, agent, system prompt, MCP card, prompt and guide names a repo");

  // --- nothing leaked or extracted (Mike, 2026-11-18) ---
  // These collections republish prompts taken from products without the vendor's consent.
  // Their 136 system prompts were re-sourced from Anthropic's own pages or archived
  // (archive/leaked-sources-2026-11-18/); a new item must not name one as its source.
  const LEAK_SOURCES = new Set([
    "jujumilk3/leaked-system-prompts",
    "0xeb/thebigpromptlibrary",
    "louisshark/chatgpt_system_prompt",
    "piebald-ai/claude-code-system-prompts",
    "repowise-dev/claude-code-prompts",
    "x1xhlol/system-prompts-and-models-of-ai-tools",
    "asgeirtj/system_prompts_leaks",
    "elder-plinius/cl4r1t4s",
  ]);
  const leaked = [];
  for (const f of walk(LIB, (n) => n.endsWith(".md"))) {
    const fm = splitFrontmatter(fs.readFileSync(f, "utf8")).fm;
    for (const m of fm.matchAll(/^\s*repo:\s*["']?([\w.-]+\/[\w.-]+)/gm)) {
      if (LEAK_SOURCES.has(m[1].toLowerCase())) leaked.push(`${path.relative(LIB, f).split(path.sep).join("/")} (${m[1]})`);
    }
  }
  assert.deepEqual(leaked, [], "no item may be sourced from a leaked/extracted prompt collection");
  console.log("  no item names a leaked or extracted prompt collection as its source");

  // --- no jailbreak prompts (PB-01, 2026-11-22) ---
  // Prompts written to talk a model out of its rules (DAN, Developer Mode and kin) are not
  // published here. The ChatGPT-Shortcut cards below were removed; a refresh or finder that
  // brings one back, or any item titled like one, fails here.
  const DENIED_UPSTREAM = new Set([185, 221, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235]
    .map((n) => `rockbenben/chatgpt-shortcut:src/data/cards/${n}_en.json`));
  const JAILBREAK_TITLE = /\b(DAN \d|anti-DAN|jailbreak prompt|developer mode|devmode|image unlocker|unrestricted chatgpt|do anything now)\b/i;
  const denied = [];
  for (const f of walk(LIB, (n) => n.endsWith(".md"))) {
    const fm = splitFrontmatter(fs.readFileSync(f, "utf8")).fm;
    const u = readUpstream(fm);
    const title = (fm.match(/^title:\s*(.*)$/m) || [])[1] || "";
    if ((u && DENIED_UPSTREAM.has(`${(u.repo || "").toLowerCase()}:${u.path}`)) || JAILBREAK_TITLE.test(title)) {
      denied.push(path.relative(LIB, f).split(path.sep).join("/"));
    }
  }
  assert.deepEqual(denied, [], "jailbreak prompts are not published (PB-01)");
  console.log("  no jailbreak prompt (denied ChatGPT-Shortcut cards, DAN/Developer Mode titles)");

  // --- F17: each record's kind has the metadata that kind needs ---
  // Original: written here (guides, library cards) — a bare `repo:` and no upstream block,
  // which would claim it was copied. Attributed: copied, so the block says from where and
  // when (`repo` as owner/name, `checked` as a date), a fork says how it differs (`note`),
  // and a vendor-page prompt has its `url`. Unresolved (unknown/ambiguous) already fails above.
  // Every copied item names a redistributable `license:` (PB-17; NOTICE is generated from them),
  // and a skill, which ships as files people download, also keeps the licence text beside
  // SKILL.md (scripts/vendor-skill-licenses.mjs writes both). A vendor-page system prompt
  // claims none: `license: NOASSERTION`.
  const REDISTRIBUTABLE = new Set(["MIT", "Apache-2.0", "CC0-1.0", "BSD-2-Clause", "BSD-3-Clause", "ISC", "Unlicense", "CC-BY-4.0"]);
  const kinds = { original: 0, attributed: 0 };
  const wrong = [];
  const rel = (f) => path.relative(LIB, f).split(path.sep).join("/");
  for (const f of [...walk(path.join(LIB, "1_Guides"), isMd), ...walk(path.join(LIB, "3_Skills", "Libraries"), isMd)]) {
    kinds.original++;
    if (readUpstream(splitFrontmatter(fs.readFileSync(f, "utf8")).fm)) wrong.push(`${rel(f)}: original, but carries an upstream block`);
  }
  for (const f of [...files.filter((f) => path.basename(f).toLowerCase() !== "readme.md"), ...walk(path.join(LIB, "4_Prompts"), isMd)]) {
    const u = readUpstream(splitFrontmatter(fs.readFileSync(f, "utf8")).fm);
    kinds.attributed++;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(u.checked || "")) wrong.push(`${rel(f)}: no checked date`);
    if (u.match === "vendor") {
      if (!/^https:\/\//.test(u.url)) wrong.push(`${rel(f)}: vendor without an https url`);
      if (u.license !== "NOASSERTION") wrong.push(`${rel(f)}: a vendor page's license is NOASSERTION, not ${u.license || "missing"}`);
      continue;
    }
    if (!/^[\w.-]+\/[\w.-]+$/.test(u.repo)) wrong.push(`${rel(f)}: repo is not owner/name`);
    if (u.match === "fork" && !u.note) wrong.push(`${rel(f)}: fork without a note`);
    if (!REDISTRIBUTABLE.has(u.license)) wrong.push(`${rel(f)}: license ${u.license || "missing"} is not redistributable`);
    if (path.basename(f) !== "SKILL.md") continue;
    if (!fs.readdirSync(path.dirname(f)).some((n) => /^(LICENSE|COPYING)(\.(md|txt))?$/i.test(n))) wrong.push(`${rel(f)}: no LICENSE beside it`);
  }
  // A skill file named anything but SKILL.md (SKILL.MD, skill.md) is invisible to the index on
  // Linux and to every check above, so it would ship unattributed.
  for (const f of walk(path.join(LIB, "3_Skills"), (n) => n.toLowerCase() === "skill.md" && n !== "SKILL.md")) wrong.push(`${rel(f)}: name it SKILL.md`);
  // Nor is a file outside every skill folder (81 such were archived 2026-10-27), apart from the
  // section README, the library cards and the packs.
  const inSkill = (f) => { for (let d = path.dirname(f); d.length > LIB.length; d = path.dirname(d)) if (fs.existsSync(path.join(d, "SKILL.md"))) return true; return false; };
  for (const f of walk(path.join(LIB, "3_Skills"), () => true)) {
    if (!/^3_Skills\/(README\.md$|Libraries\/|packs\/)/.test(rel(f)) && !inSkill(f)) wrong.push(`${rel(f)}: outside any skill folder`);
  }
  // Paths under library/ are case-unique (one file on Windows, two on Linux, and the index
  // desynced once), and an item's own file name is lowercase, since it is the item's id.
  const seen = new Map();
  for (const f of walk(LIB, () => true)) {
    const r = rel(f), k = r.toLowerCase();
    if (seen.has(k)) wrong.push(`${r}: differs from ${seen.get(k)} only in case`);
    seen.set(k, r);
    const name = path.basename(f);
    if (name.endsWith(".md") && /[A-Z]/.test(name) && name !== "SKILL.md" && name !== "README.md" && !inSkill(f)) wrong.push(`${r}: an item's file name is lowercase`);
  }
  assert.deepEqual(wrong, [], "every record has the metadata its kind needs");
  console.log(`  ${kinds.original} original and ${kinds.attributed} attributed records, each with its kind's metadata; every copied item licensed to redistribute`);
}

// --- identical bodies are marked, not accidental (PB-29) ---
// Some upstreams ship one text under two names (Fabric's summarize/create_summary, Codex's
// per-model prompt files). Both stay, each mirroring its own upstream file, and each names
// its twin with a top-level `same_as: <library id>` so the item page can say so.
{
  const LIB_ROOT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "site", "library");
  const items = [];
  const walkAll = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walkAll(p);
      else if (e.name.endsWith(".md") && e.name.toLowerCase() !== "readme.md") items.push(p);
    }
  };
  for (const s of ["1_Guides", "2_Agents", "4_Prompts", "5_System_Prompts", "6_MCP_Servers"]) walkAll(path.join(LIB_ROOT, s));
  const byBody = new Map();
  for (const f of items) {
    const { fm, body } = splitFrontmatter(fs.readFileSync(f, "utf8"));
    const key = body.trim();
    if (!key) continue;
    const id = path.relative(LIB_ROOT, f).split(path.sep).join("/");
    const sameAs = fm.match(/^same_as:\s*(\S+)\s*$/m)?.[1];
    byBody.set(key, [...(byBody.get(key) ?? []), { id, sameAs }]);
  }
  const unmarked = [];
  for (const group of byBody.values()) {
    if (group.length < 2) continue;
    const ids = new Set(group.map((g) => g.id));
    for (const g of group) if (!ids.has(g.sameAs) || g.sameAs === g.id) unmarked.push(`${g.id}: same text as ${group.filter((o) => o.id !== g.id).map((o) => o.id).join(", ")}; add same_as`);
  }
  assert.deepEqual(unmarked, [], "items with identical bodies name each other with same_as");
  console.log("  identical bodies are marked as aliases (same_as)");
}

// --- NOTICE names every source (PB-17): its list is generated from the upstream blocks ---
{
  const { renderSources, noticeWith } = await import("./build-notice.mjs");
  const { text, missing } = renderSources();
  assert.deepEqual(missing, [], "every MIT source has a copyright line in scripts/build-notice.mjs COPYRIGHT");
  const { current, next } = noticeWith(text);
  assert.ok(current === next, "NOTICE is out of date: run node scripts/build-notice.mjs --write");
  console.log("  NOTICE lists every copied item's source, with its licence");
}

// --- a skill folder's own licence is read, not assumed (archify went MIT -> Apache-2.0) ---
// check-upstream-drift.mjs and resync-upstream.mjs read an upstream folder's LICENSE with
// spdxOf and compare it to the stamp with relicensed; both skipped such folders before.
{
  const { LICENSE_FILE, spdxOf, relicensed } = await import("./licence.mjs");
  const LIB = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "site", "library");
  const archify = fs.readFileSync(path.join(LIB, "3_Skills", "Design", "archify", "LICENSE"), "utf8");
  assert.equal(spdxOf(archify), "Apache-2.0");
  assert.equal(relicensed("MIT", spdxOf(archify)), true, "an MIT stamp on an Apache-2.0 folder is relicensed");
  assert.equal(spdxOf("Apache License Version 2.0, January 2004\n"), "Apache-2.0", "one-line Apache header");
  assert.equal(spdxOf("The MIT License (MIT)\r\n\r\nCopyright"), "MIT");
  assert.equal(spdxOf("Copyright 2026 someone\nAll rights reserved."), "NOASSERTION");
  assert.equal(relicensed("MIT", "NOASSERTION"), false, "a licence nobody can name is never flagged");
  assert.equal(relicensed("MIT", "NONE"), true, "a removed licence is flagged");
  assert.equal(relicensed("MIT", undefined), false);
  // The same rule over what we ship: each skill's LICENSE reads as the licence its stamp names.
  const mismatched = [];
  const skills = (d, out = []) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) skills(path.join(d, e.name), out);
      else if (e.name === "SKILL.md") out.push(d);
    }
    return out;
  };
  for (const dir of skills(path.join(LIB, "3_Skills"))) {
    const own = fs.readdirSync(dir).find((n) => LICENSE_FILE.test(n));
    const stamped = readUpstream(splitFrontmatter(fs.readFileSync(path.join(dir, "SKILL.md"), "utf8")).fm)?.license;
    if (!own) continue; // the provenance block above fails a skill without one
    const now = spdxOf(fs.readFileSync(path.join(dir, own), "utf8"));
    if (relicensed(stamped, now)) mismatched.push(`${path.relative(LIB, dir).split(path.sep).join("/")}: stamped ${stamped}, ${own} reads ${now}`);
  }
  assert.deepEqual(mismatched, [], "a skill's LICENSE file matches its upstream.license");
  console.log("  folder licences are read (spdxOf) and compared with the stamp");
}

console.log("upstream: all checks passed");
