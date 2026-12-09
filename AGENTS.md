# AGENTS.md — Promptbook (`promptbook-demo.ai-automation-tools.dev`)

> Repo-local guide for every coding agent (Claude Code, Codex, opencode, Antigravity). The
> workspace-wide rules live outside this repo and still apply — this file overrides them where
> they conflict.

## What this is

Local-first prompt-template manager: you clone the repo and run it on your own machine.
**`promptbook-demo.ai-automation-tools.dev`** (Vercel) is a **read-only** demo of the
Public Library. The bare `promptbook.ai-automation-tools.dev` is the static homepage in `homepage/` (GitHub Pages).
Two libraries: a **Public Library** (curated, file-backed under `library/`) and **My Library**
(the user's own prompts, one markdown file each in a local folder, `lib/my-library.ts`). Also
serves **Skill Packs** (zipped skill bundles) and an archive of vendor-published **System Prompts**.

**There are no accounts.** Login, Neon/Postgres and GitHub mode were removed 2026-10-21: whoever can
reach the server owns My Library, so `server.ts` binds to `127.0.0.1`. Don't reintroduce auth or a
database for the local app; if the hosted demo ever needs writes, that is a new decision for Mike.

- **Frontend:** React 19 + TypeScript 7 + Vite 8 + Tailwind v4, Fuse.js search, lucide-react icons, `motion`.
- **Backend:** one Express app in `api/index.ts`, run by Vercel as a serverless function and
  by `server.ts` in dev. There is no second copy — `server.ts` imports it. `api/skill-packs.ts`
  is a separate Vercel function (see `vercel.json`); dev mounts it onto the same app.
- **Data:** Public Library = markdown files in `library/` (Git-versioned). My Library = markdown files in
  `my-library/` (gitignored; `MY_LIBRARY_DIR` moves it), frontmatter holds title/section/category/tags/dates.
- **Read-only mode:** `READ_ONLY=true`, or automatically on Vercel (`VERCEL` is set). The server 403s every
  write route; the UI reads the same rule at build time (`__READ_ONLY__` in `vite.config.ts`,
  `src/lib/mode.ts`) and hides the library switch, New item, Save to My Library and pack add/remove.
  Its API GETs carry `EDGE_CACHE` (`lib/library.ts`: `s-maxage` a day), so Vercel's edge serves them until the next deploy purges it.
- **Deploy (demo only):** Vercel. Working branch **`mike_desktop`**, deploy branch **`main`**. `vercel-build` rebuilds the prompt index.
  `main` is protected by a ruleset: changes arrive only by pull request (no approval needed), the
  CI `check` and `secrets` jobs must pass, force pushes and deletion are blocked, and nobody bypasses it
  (so never `gh pr merge --admin`).

> **Repo layout:** the entire deployable app (source, `api/`, `library/`, build config,
> `package.json`) lives under **`site/`**. Run all `npm` commands from `site/`. On Vercel,
> the project's **Root Directory** must be set to **`site`**. Root-level `docs/`, `images/`,
> `scripts/` (utility scripts) and repo meta stay outside the deploy root.

## Run it

```bash
cd site
npm install
npm run dev               # tsx server.ts → http://localhost:3010 (Vite HMR)
npm start                 # build, then serve dist/ the same way
```

**Restart the dev server after any `npm install`, lockfile change (Dependabot merge, `git pull`)
or change under `api/`, `lib/` or `library/`.** `tsx server.ts` does not watch: the API code and
the prompt index are loaded once at startup, and Vite's dep cache goes stale under it. A stale
server lists deleted items (404 on open) and blanks or errors the page when a prompt is opened
(`504 Outdated Optimize Dep`). When the user reports a black page or "Something failed to load",
check the server's start time against `git log -1 -- site/package-lock.json site/api site/lib`
first, then restart (stop the `node … server.ts` process, `npm run dev`). Details:
[Debug Guide, issue 6](docs/development/DEBUG_UI.md#issue-6-black-screen-when-opening-a-prompt).

No `.env` is needed; `.env.example` lists the optional settings (`MY_LIBRARY_DIR`, `PORT`, `HOST`, `READ_ONLY`, `IMPORT_ROOTS`, `ALLOWED_HOSTS`, `FRAME_ANCESTORS`).

Checks: `npm run lint` (tsc, then oxlint's two react-hooks rules), `npm run build`
(build:index → tsc → vite build), `npm run test:browser` after a build, and the other `test:*`
scripts. CI runs them all, plus the repo-root provenance checks, the content gate, an
index-freshness gate and gitleaks. Each script and test, and the CI order, is described in
[docs/development/CODE-MAP.md](docs/development/CODE-MAP.md).
**Rebuild and commit `api/prompt-index.json` whenever you touch `library/`.**
A gitleaks finding is either a real secret (revoke it at its issuer first, then rewrite) or an
example: narrow `.gitleaks.toml`'s allowlist to that commit and file, never widen the path list.

## Layout

The deployable app is `site/` (Vercel Root Directory). The full tree, one line per file, is in
[docs/development/CODE-MAP.md](docs/development/CODE-MAP.md#layout). The parts you touch most:

- `site/src/App.tsx` the app shell; `src/hooks/` (useLibraryRoute: the URL is the navigation
  state; usePromptFilters, usePromptPreviews, usePromptContent, useFavorites, useTheme);
  `src/components/` (ui/primitives first); `src/index.css` the house-style tokens.
- `site/api/index.ts` the one Express app (Vercel handler and `server.ts`); `api/skill-packs.ts`.
- `site/lib/`: `library.ts` (sections, the one library walker, sources), `my-library.ts` (the
  file store, READ_ONLY), `safe-path.ts`, `frontmatter.js` (gray-matter, JS engine off), `zip.ts`.
- `site/mcp/server.ts` the MCP server (never write to stdout).
- `site/library/` the content; `site/scripts/` the index builder and the app's tests.
- Repo root: `scripts/` (provenance, licences, NOTICE, drift, resync, content gate),
  `homepage/` (with the user docs in `homepage/docs/`), `docs/` (project records), `archive/leaked-sources-2026-11-18/` (kept, never served).

## Library structure (current — numbered)

`library/1_Guides`, `2_Agents`, `3_Skills`, `4_Prompts`, `5_System_Prompts`, `6_MCP_Servers`. The frontend tab ids
(`agent-guides`, `agents`, `skills`, `prompt-library`, `system-prompts`, `mcp-servers`) map to these
folders via `getSectionFolder()` in `App.tsx`. After adding/removing content, run
`npm run build:index` so `api/prompt-index.json` reflects it.

**A skill library is one card, not copies of its skills** (Mike, 2026-10-27). A repo that
publishes many skills (addyosmani/agent-skills, anthropics/skills…) gets one
`3_Skills/Libraries/<owner>-<repo>.md`: `title` and `repo:` = `owner/repo`, `description` = the
repo's GitHub description, tags `skill` + `skill-library` + its topics, and a body that links the
repo and carries its whole README (relative links made absolute). Write the frontmatter, then
`cd site && node scripts/refresh-library-cards.mjs --write` fills or refreshes the body of every
card, public and My Library, and `npm run build:index`. `scripts/upstream.test.mjs` fails a card
without `repo:`. Markdown views render HTML through `rehype-raw` + `rehype-sanitize` (GitHub's
allow-list), because READMEs are full of it. Only a skill that stands alone
is copied in as a `SKILL.md` folder. In My Library the same card is any item tagged
`skill-library` with the repo as its source link.

## Conventions

- React 19 functional components + hooks; `strict` is on in `tsconfig.json`, no `any`. Tailwind utility-first.
- **Design system: the org house style** (`web-house-style` skill). Colours are tokens in
  `src/index.css`; use them (`text-[var(--fg-3)]`), never a raw Tailwind palette colour or a hex,
  so every theme stays correct. Reach for `components/ui/primitives.tsx` (`.btn`, `.input`,
  `.chip`, `.spot`) before writing a new control. Tokens, section accents and how to add a theme:
  [CODE-MAP](docs/development/CODE-MAP.md#design-system).
- Motion: `motion/react` with `LazyMotion` + `m.*` (never `motion.*`, it defeats the split).
  Every animation must collapse under `prefers-reduced-motion` — index.css does this globally.
- `library/**/*` is excluded from `tsconfig.json`. Vendored skills ship their own `.ts`/`.py`
  sample code that imports packages the app does not depend on, so type-checking it just breaks
  `npm run lint` on the next content resync. The app never imports from `library/` — it reads it
  as data at runtime.
- No auth. Every write route goes through `requireWritable` (api/index.ts) or the `READ_ONLY`
  check (api/skill-packs.ts); a new write route must too, or the demo becomes writable.
  Host and Origin are checked once, by the first middleware in `api/index.ts`, for every
  route on the app; don't add per-route copies.
- `helmet`'s CSP on the app is `frame-ancestors` only (`'self'` plus `FRAME_ANCESTORS`), since dev's Vite pages need inline scripts. Pages get the full CSP from `vercel.json`: on the demo from Vercel, under `npm start` from `server.ts` (framing kept same-origin there). It
  allows `index.html`'s inline theme script by hash: edit that script and the new hash goes in
  `vercel.json` too (`npm run test:browser` prints it).
- Never commit `.env*` (gitignored) or anything under `site/my-library/`.
- **Every skill, agent, system prompt and MCP card names its source** (Mike, 2026-10-23): an
  `upstream:` block with a GitHub `repo` (`path`, `ref`, `checked`), `match: vendor` + `url` for a
  system prompt published only on the vendor's page, or `server.repo` on an MCP card. Every copied
  item also needs a redistributable `license:` (SPDX) in that block (`NOASSERTION` for a vendor
  page, which claims none), and a skill its LICENSE beside `SKILL.md`, since it ships in ZIPs:
  `node scripts/vendor-skill-licenses.mjs --write` writes both, then
  `node scripts/build-notice.mjs --write` regenerates NOTICE's source list (a new MIT repo needs
  its copyright line in that script's COPYRIGHT). An item whose repo has no such licence is not
  added (four skills were archived for that, 2026-10-27). The weekly drift check reports an
  upstream that changed its licence as `relicensed`, and the resync never touches it.
  `scripts/upstream.test.mjs` fails CI otherwise. No repo, no file. System prompts are copied
  verbatim, never written, and only from the vendor's own page or repo (Mike, 2026-11-18): the
  136 that came from leak collections were re-sourced from Anthropic's pages or archived to
  `archive/leaked-sources-2026-11-18/`, and the test fails an item sourced from one.
- **No jailbreak prompts** (PB-01, 2026-11-22): nothing written to talk a model out of its rules
  (DAN, Developer Mode and kin). The 13 ChatGPT-Shortcut cards were removed; `scripts/upstream.test.mjs`
  fails on their upstream paths or a jailbreak-style title.
- **Every card shows a GitHub repo link at the top** (Mike, 2026-10-26), the same panel in all
  six sections: `sourceOf()` in `lib/library.ts` reads `upstream.repo`, `server.repo`, or a
  guide's bare `repo:` (the tool the guide documents, since a guide is written here, not
  copied). Prompts copied from a collection carry an `upstream:` block too
  (for example `match: exact`, `repo: danielmiessler/Fabric`). `scripts/upstream.test.mjs` fails CI
  on a prompt or guide without one. The 670 hand-written prompts and 28 guides that had no
  repo were archived on 2026-10-26 and removed on 2026-11-22; they are in git history at
  `86ff6925` (`archive/unlinked-2026-10-26/`, paths intact). Restore one by checking it out
  into `site/library/` and giving it a repo.
- **Pausing the automation:** commit an empty `docs/AUTOMATION_PAUSED` to `main` and every
  scheduled Promptbook job (finders, Keeper, Upkeep, Roadmap, Upstream Check) stops before it
  opens a branch; delete it to resume. The `upstream-drift.yml` workflow is not covered.
- **Upstream resync has three lanes** (the Monday workflow, the Saturday Roadmap job, monthly
  Upkeep), listed in [CODE-MAP](docs/development/CODE-MAP.md#upstream-resync-three-lanes). Don't add a fourth.
- **LF only.** `.gitattributes` sets `eol=lf` repo-wide. `contentPreview` is embedded in
  `api/prompt-index.json` verbatim, so a CRLF file makes the index unreproducible on Linux and
  the CI gate fails.
- **Lowercase, case-unique paths under `library/`.** Two files differing only in case are one
  file on Windows and two on Linux; that desynced the index once already. `scripts/upstream.test.mjs`
  fails on a case-only clash or an uppercase item file name (`SKILL.md`, `README.md` and a skill's
  own support files excepted).
- When bulk-importing content, check what you are about to publish: an upstream corpus put
  350 contributor email addresses one commit away from a public site.
- Match the existing file's style. `App.tsx` is huge — when touching the UI, prefer
  extracting into `src/components/` or `src/hooks/` over growing it back (the 2026-10-03 changelog entry shows how).

## Env vars

All optional; the app runs with none set.

| Var | Effect |
|:---|:---|
| `MY_LIBRARY_DIR` | Where My Library lives. Relative paths resolve against `site/`. Default `site/my-library`. |
| `PORT` | Listen port. Default `3010`. |
| `HOST` | Listen address. Default `127.0.0.1`; `0.0.0.0` opens it to the network (there are no accounts). |
| `READ_ONLY` | `true` = Public Library only, writes 403. Implied on Vercel by `VERCEL`. |
| `ALLOWED_HOSTS` | Extra Host names the server answers to (comma-separated, `.suffix` for subdomains). Others get 403. |
| `FRAME_ANCESTORS` | Origins allowed to frame the app (comma-separated). Unset = X-Frame-Options SAMEORIGIN and CSP `frame-ancestors 'self'`; set = CSP `frame-ancestors 'self' <origins>` and no X-Frame-Options. |
| `NODE_ENV` | `production` serves `dist/` instead of Vite, same as `--production`. |

## Docs site

The user docs live at [promptbook.ai-automation-tools.dev/docs/](https://promptbook.ai-automation-tools.dev/docs/),
in this repo's `homepage/docs/`, published with the homepage by GitHub Pages (`homepage.yml`). The repo has no user
guide any more: `docs/` keeps the project records (architecture, roadmap, changelog, design notes, the code map). So a
change a user can see is not finished until the page that describes it is true, in the same PR.

**A change needs a docs update when it** adds a feature or changes how one behaves; fixes a bug the docs describe,
work around or list as a known limit; adds, renames or removes a setting, `.env` variable, file location, command,
npm script, API route, MCP tool or tool argument; or changes what read-only mode or the Host/Origin checks allow.
A refactor, a test, library content or a change no user can notice needs none.

| The change touches | Page in `homepage/docs/` |
|:---|:---|
| Install, `npm` scripts and checks, `.env` settings, My Library on disk, Tailscale, troubleshooting | `setup.html` |
| MCP tools, their arguments, MCP prompts, the variables the server reads | `mcp-server.html` (and `docs/features/MCP-SERVER.md` for the design) |
| An API route, its parameters or responses, read-only behaviour | `api.html` |
| Frontmatter rules, file naming, provenance (`upstream:`), how to submit content | `contributing.html` |
| A content template, or the required fields of a section | `templates.html` (the template files stay in `docs/templates/`) |
| Skill Packs: the manifest, the pack routes, adding or changing a pack | `skill-packs.html`, `skill-pack-quick-start.html` |
| A new area worth its own guide | A page of its own, a card on `index.html` |

**How:** edit the HTML by hand; the pages are the source, so never regenerate them from Markdown. A new `h2`/`h3`
needs an `id`, `tabindex="-1"` and an entry in the page's "On this page" list. Every page repeats the sidebar, so
adding, renaming or reordering a page edits the sidebar of every page, the previous/next links of its neighbours and
the cards on `index.html`; `node scripts/homepage.test.mjs` fails if the sidebars differ or a sidebar link has no
page. Keep `homepage/docs/docs.css`'s tokens and accent in step with `homepage/index.html`; the theme key
(`my-prompt-library.theme`) is shared. The `docs-site` skill has the full layout rules. Links inside the app (the
footer) and on the homepage point at these pages, never at a repo guide.

**Every PR body says `Docs site:`**: `same PR`, or `no change` with the reason.

## Claude Code only

- `.mcp.json` at the repo root is Claude Code's project MCP config. It is empty on purpose; the
  repo's own server is added per user with the `claude mcp add` line on the [MCP server](https://promptbook.ai-automation-tools.dev/docs/mcp-server.html) docs page.
