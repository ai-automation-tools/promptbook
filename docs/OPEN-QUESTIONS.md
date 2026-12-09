# Open questions

## Open

## Answered

### Archify went from MIT to Apache-2.0 upstream: resync it under Apache-2.0, or keep the MIT copy pinned?

- Asked: 2026-11-28 by promptbook-roadmap
- Context: `3_Skills/Design/archify` is the only skill `behind` in the 2026-11-23 drift report (33% of upstream's lines missing, 17% local-only, so the Monday auto-resync skips it). Upstream commit `9c306ee8` (2026-10-25, "license: adopt Apache-2.0 while preserving historical MIT grants") relicensed the skill folder after our copy (`ref 25cf3708`, stamped `license: MIT`). The folder now has `LICENSE` (Apache-2.0), `LICENSE-MIT`, `NOTICE` and `THIRD_PARTY_NOTICES.md`, and has grown from 11 files (SKILL.md, references/) to 601, including vendored JS bundles, fonts and an explainer runtime. AGENTS.md says a relicensed upstream is never resynced, so this run left it. Options: (a) resync the whole folder under Apache-2.0, carrying its NOTICE files into the skill ZIP; (b) resync only `SKILL.md` and `references/` under Apache-2.0, keeping the old file set; (c) keep the MIT copy pinned at `25cf3708` and accept the `behind` row. Recommendation: (b), the subset that was vendored, but under the new licence with its NOTICE beside it, since the current copy already points at `bin/archify.mjs` in the installed package rather than shipping it. Separately, both `resync-upstream.mjs` and `check-upstream-drift.mjs` skip the licence comparison when the skill folder has its own LICENSE, which is why this showed as `behind` and not `relicensed`; queued on the roadmap under Upkeep.
- Answer: Resync it under Apache-2.0 (Claude's call, delegated by Mike 2026-12-08). It's permissive and keeps the copy current. Carry upstream's LICENSE (and NOTICE, if it has one), update the item's license field and Promptbook's NOTICE, and say so in the changelog. Done 2026-12-09: option (b), `SKILL.md` and `references/` at upstream `ab5b2bc` with its Apache-2.0 `LICENSE` and `NOTICE`; see the changelog.

### Keep repowise-dev/claude-code-prompts as an accepted prompts source?

- Asked: 2026-11-18 by promptbook-find-prompts
- Context: DISCOVERY.md marks it `accept`, and it is MIT. Its `complete-prompts/` mirror Claude Code's own internal prompts section by section (the verification agent's "check-skipping" and "lulled by the obvious 80%" failure modes, the nine-section conversation summary, the coordinator phases), even though its DISCLAIMER says they were written from scratch. The library never takes leaked or extracted prompts, and Piebald-AI/claude-code-system-prompts was set to `link` for that reason. I copied none of it this run. Recommendation: switch it to `link`, or accept only its `patterns/` write-ups.
- Answer (2026-11-18, Claude for Mike, who delegated the call): **reject**. Set in `docs/DISCOVERY.md`; the finders skip `reject` rows. Not `link`: linking extracted prompts from the Resources menu would undercut the same rule.
