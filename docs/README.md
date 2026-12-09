<a id="docs-top"></a>

<h1 align="center">📚 Documentation</h1>

<p align="center">
  <em>Architecture, features and planning docs for Promptbook. The user guides are on the <a href="https://promptbook.ai-automation-tools.dev/docs/">docs site</a>.</em>
</p>

<p align="center">
  <a href="ROADMAP.md"><img src="https://img.shields.io/badge/plan-ROADMAP-8B5CF6?style=for-the-badge" alt="Roadmap"></a>
  <a href="../README.md"><img src="https://img.shields.io/badge/↩-repository_root-6B7280?style=for-the-badge" alt="Back to the repository root"></a>
</p>

---

Documentation for **Promptbook**, a prompt library you clone and run locally. The
Public Library is also browsable read-only at
[promptbook-demo.ai-automation-tools.dev](https://promptbook-demo.ai-automation-tools.dev).

---

## 📚 Quick Links

### User guides (on the docs site)

The guides for using Promptbook live at **[promptbook.ai-automation-tools.dev/docs/](https://promptbook.ai-automation-tools.dev/docs/)**, not in this folder:

- **[Setup](https://promptbook.ai-automation-tools.dev/docs/setup.html)** — run it locally, the optional settings, My Library on disk, Tailscale, troubleshooting
- **[MCP server](https://promptbook.ai-automation-tools.dev/docs/mcp-server.html)** — install line, tools, prompts and the variables it reads
- **[API reference](https://promptbook.ai-automation-tools.dev/docs/api.html)** — REST endpoints
- **[Contributing](https://promptbook.ai-automation-tools.dev/docs/contributing.html)** — how to add content of any type
- **[Templates](https://promptbook.ai-automation-tools.dev/docs/templates.html)** — which starter template to use, and its required fields
- **[Skill Packs](https://promptbook.ai-automation-tools.dev/docs/skill-packs.html)** and the **[quick start](https://promptbook.ai-automation-tools.dev/docs/skill-pack-quick-start.html)** — create and manage skill pack collections

### How it is built
- **[Hosted Demo](setup/DEPLOYMENT.md)** — how the read-only demo is built on Vercel
- **[Architecture](ARCHITECTURE.md)** — system design, repo layout, technology stack
- **[Diagrams](diagrams/README.md)** — the library data-flow diagram the [homepage](https://promptbook.ai-automation-tools.dev/#diagram) shows: `library/` → build index → API → React app, plus My Library and skill packs. Interactive, every node linked to its code, and drift-checked in CI
- **[MCP Server design](features/MCP-SERVER.md)** — how it works and why: stdout rules, containment, prompts
- **[Library Modes](features/LIBRARY-MODE-IMPLEMENTATION.md)** — Public vs My Library
- **[Featured Prompts](features/FEATURED-PROMPTS.md)** — highlighting top prompts
- **[Content templates](templates/)** — the starter files themselves, one per section

### Development
- **[Debug Guide](development/DEBUG_UI.md)** — troubleshooting
- **[Performance](development/PERFORMANCE.md)** — `npm run bench`, the baseline and the budgets
- **[Code map](development/CODE-MAP.md)** — every script, test and folder, what CI runs, the design tokens, the three resync lanes
- **[Older changelog](changelog/2026-03-to-09.md)** — March to September 2026

### Section indexes
- **[setup/](setup/README.md)** — the hosted demo (local setup is on the docs site)
- **[features/](features/README.md)** — library modes, featured prompts, MCP server design
- **[development/](development/README.md)** — debugging, performance and the code map

### Project policies (repo root)
- **[LICENSE](../LICENSE)** — Apache 2.0 for the application code
- **[NOTICE](../NOTICE)** — vendored library content keeps its own licenses
- **[SECURITY.md](../SECURITY.md)** — how to report a vulnerability, what is in scope
- **[CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md)**
- **[CONTRIBUTING.md](../CONTRIBUTING.md)** — the short version; the full guide is [here](https://promptbook.ai-automation-tools.dev/docs/contributing.html)

### Planning & Status
- **[Discovery ledger](DISCOVERY.md)** — GitHub repos found for the library, and what was decided about each
- **[Upstreams](UPSTREAMS.md)** — what the app depends on, checked biweekly
- **[Open questions](OPEN-QUESTIONS.md)** — decisions the roadmap and finder runs are waiting on
- **[Roadmap](ROADMAP.md)** — what's next
- **[Changelog](CHANGELOG.md)** — shipped work, newest first
- Upstream drift: the rolling **Upstream drift** issue on GitHub (weekly report) and
  `site/api/upstream-status.json` (each item's verdict, shown on its page)

---

## 📂 Directory Structure

```
docs/
├── README.md                     # This file
├── ROADMAP.md                    # What's next
├── CHANGELOG.md                  # Shipped work, newest first
├── ARCHITECTURE.md               # System design and repo layout
├── DISCOVERY.md                  # Old repo-intake ledger (closed 2026-11-18; its reject rows still apply)
├── OPEN-QUESTIONS.md             # Decisions waiting on the owner
├── UPSTREAMS.md                  # App dependencies the upstream check watches
│
├── setup/
│   └── DEPLOYMENT.md             # The read-only hosted demo
│
├── templates/                    # Content templates, one per section
│   ├── prompt-library-template.md
│   ├── agent-guides-template.md
│   ├── agents-template.md
│   ├── system-prompts-template.md
│   ├── skills-template.md
│   ├── mcp-servers-template.md
│   └── TEMPLATE-SUMMARY.md
│
├── skill-packs/
│   └── PACK-TEMPLATE.json        # Starter pack manifest
│
├── features/
│   ├── LIBRARY-MODE-IMPLEMENTATION.md
│   ├── FEATURED-PROMPTS.md
│   └── MCP-SERVER.md             # The library as an MCP server
│
├── development/
│   ├── CODE-MAP.md
│   ├── DEBUG_UI.md
│   └── PERFORMANCE.md
│
└── changelog/
    └── 2026-03-to-09.md          # Older CHANGELOG entries
```

> The user guides (setup, MCP server, API, contributing, templates, Skill Packs) moved to the
> [docs site](https://promptbook.ai-automation-tools.dev/docs/) on 2026-12-08; the pages are their source now.
>
> Superseded planning docs (an older `docs/archive/`, `QUICK_REFERENCE.md`, `library-update-logs/`) were
> removed on 2026-08-26. They remain in Git history; the entries worth keeping were folded
> into [CHANGELOG.md](CHANGELOG.md). The repo-root `archive/` is different: it holds
> only the system prompts taken out on 2026-11-18; everything else it held was removed on
> 2026-11-22 and is in git history at `86ff6925`. See [`archive/README.md`](../archive/README.md).

---

## 🚀 Quick Start Paths

**...run the app locally** → [Setup Guide](https://promptbook.ai-automation-tools.dev/docs/setup.html), then `cd site && npm run dev`

**...understand the hosted demo** → [Hosted Demo](setup/DEPLOYMENT.md) → [Architecture](ARCHITECTURE.md)

**...add new content** → [Contributing Guide](https://promptbook.ai-automation-tools.dev/docs/contributing.html) → [Templates](https://promptbook.ai-automation-tools.dev/docs/templates.html)

**...understand the codebase** → [Architecture](ARCHITECTURE.md) → [API Reference](https://promptbook.ai-automation-tools.dev/docs/api.html)

**...know what needs doing** → [Roadmap](ROADMAP.md)

**...understand why the plan looks like this** → [Roadmap](ROADMAP.md) → [Changelog](CHANGELOG.md) (older audits and the 2026-08-27 plan are in git history)

**...troubleshoot** → [Debug Guide](development/DEBUG_UI.md)

---

## 📝 Content Templates

| Template | Use for | Library section |
|:---|:---|:---|
| 📌 **[Prompts](templates/prompt-library-template.md)** | General AI prompts | `4_Prompts/` |
| 💻 **[Guides](templates/agent-guides-template.md)** | Platform documentation | `1_Guides/` |
| 🤖 **[Agents](templates/agents-template.md)** | Agent definitions | `2_Agents/` |
| 📝 **[System Prompts](templates/system-prompts-template.md)** | LLM instructions | `5_System_Prompts/` |
| 🔌 **[MCP Servers](templates/mcp-servers-template.md)** | Server cards with install lines | `6_MCP_Servers/` |
| 🔧 **[Skills](templates/skills-template.md)** | Agent Skills (`SKILL.md`) | `3_Skills/` |

See the [Templates](https://promptbook.ai-automation-tools.dev/docs/templates.html) page for the detailed usage guide.

Skills additionally have to satisfy the Agent Skills spec: `name` must be lowercase-hyphen
and match the containing directory, and `description` is required. Run
`node scripts/fix-skill-frontmatter.mjs` to check, and
`node scripts/skill-frontmatter.test.mjs` to verify the whole section.

---

## 🏗️ Stack

| Layer | Technology |
|:---|:---|
| Frontend | React 19, TypeScript 7, Vite 8, Tailwind v4, Fuse.js |
| Backend | One Express 5 app: `server.ts` locally, Vercel serverless handlers for the demo |
| Data | Public Library = markdown in `site/library/`; My Library = markdown files in `MY_LIBRARY_DIR` (default `site/my-library/`) |
| Auth | None. The server binds to `127.0.0.1`; the demo is read-only |
| Hosting | Runs locally; read-only demo on Vercel (Root Directory `site`) |

See [ARCHITECTURE.md](ARCHITECTURE.md) for details.

---

## 🔧 Development

Prerequisites: Node.js 24, Git. No database, no `.env` needed.

```bash
cd site                     # the whole app lives here
npm install
npm run dev                 # http://localhost:3010 (npm start: build, then serve dist/)
npm run build               # build:index -> tsc -> vite build
npm run lint                # tsc --noEmit, then oxlint (react-hooks rules)
npm run test:routes         # API route table
npm run test:my-library     # My Library file store
npm run test:read-only      # read-only mode hides My Library
npm run test:prompt-content # a failed prompt load never falls back to the preview
npm run test:markdown-file  # a downloaded .md reads back unchanged
npm run test:preview        # badge rows do not become the card blurb
npm run test:mcp            # the MCP server, end to end over stdio
npm run test:safe-path      # ../ escapes and links out of library/ are refused
npm run test:browser        # after npm run build: the built app in Chrome
npm run build:index         # regenerate api/prompt-index.json from library/
npm run bench               # heavy endpoints vs development/PERFORMANCE.md
```

Repo-level tooling lives in `scripts/`, outside the deploy root:

```bash
node scripts/check-upstream-drift.mjs      # what has drifted from upstream (--json: the status file)
node scripts/resync-upstream.mjs <skill>   # pull a skill (or 2_Agents/….md) level with upstream
node scripts/attribute-upstream.mjs        # re-stamp provenance; --agents for 2_Agents (see header)
node scripts/reattribute-unclear.mjs       # code-search pass over unknown/ambiguous items (needs GITHUB_TOKEN)
node scripts/attribute-system-prompts.mjs  # stamp 5_System_Prompts from clones of the collections (see header)
node scripts/fix-skill-frontmatter.mjs     # enforce the Agent Skills spec
node scripts/upstream.test.mjs             # self-checks (CI runs both)
node scripts/skill-frontmatter.test.mjs
```

Provenance vocabulary: `upstream.match` records *attribution confidence* — `exact`,
`prefix`, `similar`, `ambiguous`, `unknown`, `fork`, and `vendor` (a system prompt from the
vendor's own page, with `url`). It never records freshness. Every skill, agent, system prompt
and MCP card must name a source; `upstream.test.mjs` fails CI on one that doesn't.
`behind` is a verdict `check-upstream-drift.mjs` assigns at run time and belongs
only in its report; `upstream.test.mjs` fails if it ever lands in frontmatter.

Optional settings (`MY_LIBRARY_DIR`, `HOST`, `READ_ONLY`) are listed in `site/.env.example`
and the [Setup Guide](https://promptbook.ai-automation-tools.dev/docs/setup.html#configuration-optional).

---

## 📊 Project Status

A local-first app with a read-only hosted demo. There are no accounts or database to
secure: the server binds to loopback, the demo refuses every write, path traversal is
closed, `helmet` sets headers, and the library carries no personal contact details or
sample credentials. See [SECURITY.md](../SECURITY.md) for the threat model and
[ROADMAP.md](ROADMAP.md) for open work.

A weekly GitHub Action (`.github/workflows/upstream-drift.yml`) checks every vendored skill
and agent against its upstream repo. It posts the report to one rolling issue, resyncs the
items whose local copy adds under 10% of its own lines, refreshes `site/api/upstream-status.json`
and opens one **Resync from upstream** pull request. Nothing merges without a person reading
the diff. Each item's page shows its repo, the commit it was copied at, its status at the last
check and a link to what changed upstream since.

---

## 🤝 Contributing

**Content:** pick a template from [templates/](https://promptbook.ai-automation-tools.dev/docs/templates.html), follow
[CONTRIBUTING.md](https://promptbook.ai-automation-tools.dev/docs/contributing.html), include the required metadata fields, and put the file
in the right section directory. Then run `npm run build:index` from `site/` so the index
reflects it.

**Code:** branch off `main`, keep the existing style (strict TS, no `any`; Tailwind
utility-first), run `npm run lint` and `npm run build`, and open a PR describing the change.

---

## 📖 Additional Resources

- **Main README:** [../README.md](../README.md)
- **Agent guide:** [../AGENTS.md](../AGENTS.md) (every agent CLI reads it, Claude Code included)
- **Repository:** [github.com/ai-automation-tools/promptbook](https://github.com/ai-automation-tools/promptbook)
- **Read-only demo:** [promptbook-demo.ai-automation-tools.dev](https://promptbook-demo.ai-automation-tools.dev)

---

**Last updated:** 2026-12-08

<p align="center">
  <a href="../README.md">← Repository home</a> ·
  <a href="ROADMAP.md">Roadmap</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="#docs-top">Back to top</a>
</p>
