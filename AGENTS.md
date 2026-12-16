# AGENTS.md — Promptbook (`promptbook-demo.ai-automation-tools.dev`)

## What this is

Local-first prompt-template manager: you clone the repo and run it on your own machine.
**`promptbook-demo.ai-automation-tools.dev`** (Vercel) is a **read-only** demo of the Public Library; the
bare `promptbook.ai-automation-tools.dev` is the static homepage in `homepage/` (GitHub Pages). Two
libraries: the **Public Library** (curated files under `library/`) and **My Library** (the user's own
prompts, one markdown file each in a local folder, `lib/my-library.ts`). Also Skill Packs and an archive
of vendor-published System Prompts.

**There are no accounts and no database.** Whoever can reach the server owns My Library, so `server.ts`
binds to `127.0.0.1`. Don't reintroduce auth or a database; if the hosted demo ever needs writes, that is
a new decision for Mike.

- **Backend:** one Express app in `api/index.ts`, run by Vercel as a serverless function and imported by
  `server.ts` in dev (no second copy). `api/skill-packs.ts` is a separate Vercel function that dev mounts
  onto the same app.
- **Read-only mode:** `READ_ONLY=true`, or automatically on Vercel. The server 403s every write route; the
  UI reads the same rule at build time (`__READ_ONLY__`, `src/lib/mode.ts`).
- **Deploy (demo only):** Vercel. Work on **`mike_desktop`**, PR into **`main`**. `main`'s ruleset needs a
  PR and green `check` and `secrets` jobs, and nobody bypasses it: never `gh pr merge --admin`.
- **`site/` is the deploy root** (Vercel Root Directory). Run every `npm` command from `site/`. The tree,
  one line per file: [CODE-MAP](docs/development/CODE-MAP.md#layout).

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

No `.env` is needed; `site/.env.example` lists and explains every optional setting.

Checks: `npm run lint` (tsc, then oxlint's two react-hooks rules), `npm run build`
(build:index → tsc → vite build), `npm run test:browser` after a build, and the other `test:*`
scripts. CI runs them all, plus the repo-root provenance checks, the content gate, an
index-freshness gate and gitleaks ([CODE-MAP](docs/development/CODE-MAP.md) describes each).
**Rebuild and commit `api/prompt-index.json` (`npm run build:index`) whenever you touch `library/`.**
A gitleaks finding is either a real secret (revoke it at its issuer first, then rewrite) or an
example: narrow `.gitleaks.toml`'s allowlist to that commit and file, never widen the path list.

## Code rules

- **Every write route goes through `requireWritable`** (`api/index.ts`) or the `READ_ONLY` check
  (`api/skill-packs.ts`); a new write route must too, or the demo becomes writable. Host and Origin are
  checked once, by the first middleware in `api/index.ts`; don't add per-route copies.
- `helmet`'s CSP on the app is `frame-ancestors` only; pages get the full CSP from `vercel.json`. It allows
  `index.html`'s inline theme script by hash: edit that script and the new hash goes in `vercel.json` too
  (`npm run test:browser` prints it).
- **The MCP server (`site/mcp/server.ts`) never writes to stdout.**
- **Design system: the org house style** (`web-house-style` skill). Colours are tokens in `src/index.css`
  (`text-[var(--fg-3)]`), never a raw Tailwind palette colour or a hex. Reach for
  `components/ui/primitives.tsx` before writing a new control. Details:
  [CODE-MAP](docs/development/CODE-MAP.md#design-system).
- Motion: `motion/react` with `LazyMotion` + `m.*`, never `motion.*` (it defeats the split). Every
  animation collapses under `prefers-reduced-motion` (index.css does this globally).
- `library/**/*` is excluded from `tsconfig.json`: vendored skills ship sample code importing packages
  the app doesn't depend on. The app reads `library/` as data, never imports it.
- `App.tsx` is huge: extract into `src/components/` or `src/hooks/` rather than growing it.
- Never commit anything under `site/my-library/`.

## Content rules

- **Library layout:** `library/1_Guides`, `2_Agents`, `3_Skills`, `4_Prompts`, `5_System_Prompts`,
  `6_MCP_Servers`, mapped to the frontend tab ids by `getSectionFolder()` in `App.tsx`.
- **Every item names its source.** Skills, agents, system prompts and MCP cards carry an `upstream:`
  block (`repo`, `path`, `ref`, `checked`; or `match: vendor` + `url` for a vendor-page system prompt; or
  `server.repo` on an MCP card) with a redistributable SPDX `license:`. Prompts copied from a collection
  carry one too, and guides a bare `repo:`. `node scripts/vendor-skill-licenses.mjs --write`, then
  `node scripts/build-notice.mjs --write` (a new MIT repo needs its copyright line in that script). An
  item whose repo has no such licence is not added. No repo, no file. `scripts/upstream.test.mjs` fails CI
  otherwise.
- **System prompts** are copied verbatim, only from the vendor's own page or repo, never written or taken
  from a leak collection.
- **No jailbreak prompts** (DAN, Developer Mode and kin). The upstream test fails on a jailbreak-style title.
- **A skill library is one card**, not copies of its skills: `3_Skills/Libraries/<owner>-<repo>.md`,
  body filled by `cd site && node scripts/refresh-library-cards.mjs --write`. The card format:
  [contributing](homepage/docs/contributing.html#skills).
- **Upstream resync has three lanes** ([CODE-MAP](docs/development/CODE-MAP.md#upstream-resync-three-lanes)). Don't add a fourth.
- **Pausing the automation:** commit an empty `docs/AUTOMATION_PAUSED` to `main` and every scheduled
  Promptbook job stops before it opens a branch; delete it to resume (`upstream-drift.yml` is not covered).
- **LF only** (`.gitattributes`): `contentPreview` is embedded in `api/prompt-index.json` verbatim, so a
  CRLF file makes the index unreproducible on Linux.
- **Lowercase, case-unique paths under `library/`.** A case-only clash is one file on Windows and two on
  Linux; the upstream test fails on one.
- Before a bulk import, check what you are about to publish for personal data (an upstream corpus once
  carried hundreds of contributor email addresses).

## Docs site

The user docs live at [promptbook.ai-automation-tools.dev/docs/](https://promptbook.ai-automation-tools.dev/docs/),
in this repo's `homepage/docs/`, published with the homepage by GitHub Pages (`homepage.yml`). `docs/` keeps
only project records, so a change a user can see is not finished until the page that describes it is true,
in the same PR.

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

**How:** edit the HTML by hand per the `docs-site` skill; never regenerate the pages from Markdown.
`node scripts/homepage.test.mjs` fails if the sidebars differ or a sidebar link has no page. Keep
`homepage/docs/docs.css` in step with `homepage/index.html`; the theme key (`my-prompt-library.theme`) is
shared. Links in the app and on the homepage point at these pages, never at a repo guide.

**Every PR body says `Docs site:`**: `same PR`, or `no change` with the reason.

## Claude Code only

`.mcp.json` is empty on purpose; the repo's own server is added per user with the `claude mcp add` line on
the [MCP server](https://promptbook.ai-automation-tools.dev/docs/mcp-server.html) docs page.
