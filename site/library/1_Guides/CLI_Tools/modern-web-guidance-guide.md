---
title: "🌐 Modern Web Guidance Guide: Steer Coding Agents to Modern Web APIs"
tags: ["agent-guides", "modern-web-guidance", "chrome", "skills", "cli", "web-platform"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-02
repo: GoogleChrome/modern-web-guidance
---

<!-- Last Updated: 2026-12-02 - Checked against the repo README -->

# Modern Web Guidance Guide

Modern Web Guidance is a skill plus a small CLI that puts current web-platform guidance into your
coding agent's context, so it stops writing legacy JavaScript for things the browser now does
natively. The README says it is stewarded by the Chrome, Edge, Firefox and MDN teams with the web
community. This guide covers install, the three commands, project config and updating.

## Install

```bash
npx modern-web-guidance@latest install            # interactive wizard, needs Node.js 22+
npx modern-web-guidance@latest install --choose   # pick which skill packs to install
npx skills add GoogleChrome/modern-web-guidance   # alternative via the Vercel Skills CLI
```

Skill packs: `modern-web-guidance` (browser APIs, layout, performance; ~205 tokens in context)
and `chrome-extensions` (Manifest V3, background workers, Web Store publishing; ~175 tokens).
The README lists further per-agent install routes (plugin marketplaces and others); use the one
for your agent.

## How it works

1. A relevant task activates the skill, which tells the agent to use the CLI for web-platform
   questions.
2. The agent runs `search "<query>"`, matched locally by an offline embedding model and BM25 (no
   API calls or keys).
3. It runs `retrieve <guide-id>` and gets targeted code patterns, gotchas and fallbacks.

You can run the same commands by hand:

```bash
npx modern-web-guidance@latest search "animate a dialog modal backdrop"
npx modern-web-guidance@latest retrieve "animate-to-from-top-layer"
npx modern-web-guidance@latest legacy-scan .       # scan a codebase for legacy patterns
```

Guides favour platform features that browsers can optimise and make accessible, and small
case-specific fallbacks (under 50 lines) over heavy polyfills. They use Baseline data for browser
support.

## Experimental features are gated

Guides for Origin Trial APIs and "volatile" features (single-engine, shipped within the last
three months or still stabilising) show up in `search` but are blocked on `retrieve` until you opt
in. Commit a `.mwgrc` in the project root (or `~/.mwgrc` per user):

| Command | `.mwgrc` key |
|:---|:---|
| `npx modern-web-guidance@latest set-allow-origin-trials` | `"allowOriginTrials": true` |
| `npx modern-web-guidance@latest set-allow-volatile-features` | `"allowVolatileFeatures": true` |

## Update and privacy

- Installed with the wizard: `npx modern-web-guidance@latest update`.
- Installed as a Claude Code plugin from `claude-plugins-official`: the README says that
  marketplace stopped updating it, so switch with `/plugin uninstall
  modern-web-guidance@claude-plugins-official`, `/plugin marketplace add
  GoogleChrome/modern-web-guidance`, `/plugin install modern-web-guidance@googlechrome`.
- The CLI works offline once cached (`npx --offline`). When online it sends anonymous telemetry
  (install counts, agent name, guide IDs, agent-generated search queries; not raw prompts). Opt
  out with `export DISABLE_TELEMETRY=1`.

Code is Apache-2.0; the guide text under `guides/` is CC-BY-4.0.

## Sources

- [GoogleChrome/modern-web-guidance README](https://github.com/GoogleChrome/modern-web-guidance)
- [Chrome developer docs](https://developer.chrome.com/docs/modern-web-guidance)
