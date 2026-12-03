---
title: "🛸 Antigravity CLI Guide: Google's Terminal Agent (agy)"
tags: ["agent-guides", "antigravity", "google", "cli", "coding-agent", "headless", "acp"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-02
repo: google-antigravity/antigravity-cli
---

<!-- Last Updated: 2026-12-02 - Checked against the repo README and CHANGELOG (v1.5.22) -->

# Antigravity CLI Guide

Antigravity CLI (`agy`) is the terminal front end of Google's Antigravity 2.0 agent. It shares the
agent engine, settings and permissions with the desktop app, and is built for keyboard-driven and
SSH work. The public repo holds the README, changelog and examples; the product docs are at
[antigravity.google/docs](https://antigravity.google/docs/cli/overview). This guide covers install,
sign-in, headless use, MCP, plugins and ACP. Flags below come from the README and the
changelog entries up to 1.5.22; run `agy --help` for your installed version.

## Install and sign in

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash     # macOS / Linux
```

```powershell
irm https://antigravity.google/cli/install.ps1 | iex            # Windows PowerShell
```

Windows CMD: `curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd`.
Start it with `agy`. Auth uses the system keyring, falling back to Google Sign-In: a local run
opens the browser, an SSH session prints a URL to finish on another machine. `/logout` clears
saved credentials. For enterprise, connect your GCP project during onboarding. `agy update`
upgrades the CLI.

Other credentials the changelog mentions: a `GEMINI_API_KEY` (direct Gemini API sessions) and
Application Default Credentials via `AGY_ADC_AUTH`. Pick a model with `/model` or `--model`.

By using it you agree to let Google collect interaction data unless you opt out in settings
(see the README's terms section). Watch what the agent does: the README itself warns about code
execution, exfiltration and prompt injection.

## Inside a session

| Command | Use |
|:---|:---|
| `/help`, `/config`, `/settings` | Help and settings (`/config` also holds Agent Mode and rendering) |
| `/model`, `/effort` | Model and reasoning effort |
| `/permissions` | View and edit permission rules |
| `/mcp`, `/skills`, `/agents`, `/hooks`, `/plugin` | Extensions |
| `/resume`, `/fork`, `/rewind`, `/compact`, `/context` | Conversation control |
| `/diff`, `/plan`, `/usage`, `/add-dir` | Review, planning, quota, extra folders |

Pressing `Esc` twice on an empty prompt opens a rewind picker (inline mode) or transcript mode
(full-screen). Rewinding leaves your files untouched.

## Headless and scripting

```bash
agy -p "summarize the failing tests"                         # print mode
agy -p "list TODOs" --output-format json                     # text | json | stream-json
agy -p "fix lint errors" --print-timeout <limit>             # cut the turn short, exit code 3
agy --conversation <id> -p "continue"                        # resume (errors on an unknown id)
agy usage --json                                             # account quota without a conversation
```

JSON and `stream-json` results carry a `finished_reason` (`print_timeout`, `interrupted` or
`error`) only when the turn ended early, so a script can tell a partial answer from a complete
one. `--json-schema` asks for structured output. `--dangerously-skip-permissions` approves
commands without asking, except those on the system command denylist; use it only in a sandbox.
`-p --mode auto` falls back with a warning when the terminal sandbox is unavailable.

## MCP, skills, plugins

- `agy mcp add <name> -- <command> [args]` registers a server; `/mcp` manages them in a session.
- Skills: `/skills` lists them. Customization manifests go in `.agents/` (a singular `.agent/`
  resolves the same way); a versioned skill folder (`<package>/<version>/SKILL.md`) loads only
  one version, `stable` or the highest SemVer.
- Plugins: `agy plugin install <plugin>@<marketplace>`, `agy plugin list`, `agy plugin enable`,
  `agy plugin import`, and `agy plugin validate` (add `--strict` to fail on warnings, such as a
  non-kebab-case `name`). `agy plugin install` also reads a Claude Code plugin's `"skills"` list.
- Hooks: custom `hooks.json` command hooks; a `PostToolUse` hook can return `overwriteResult` to
  replace or redact tool output before the model sees it.

## Editors and housekeeping

- `agy acp` runs an Agent Client Protocol server for editors (`agy acp --login` for sign-in).
  It lists only conversations the CLI saved, not the desktop app's.
- `agy conversations list` shows saved conversations and disk use; `agy conversations clean`
  (`--dry-run`, `--older-than`, `--keep-recent`, `--min-size`) deletes old ones;
  `agy conversations compact` shrinks idle ones, with `--undo` to restore.
- `--remote-agent` runs conversations on remote agents; `--project` names the remote project and
  `--mode plan` starts in plan mode.
- Export a terminal session to the Antigravity 2.0 GUI to keep working there.

## Sources

- [google-antigravity/antigravity-cli README](https://github.com/google-antigravity/antigravity-cli)
- [CHANGELOG.md](https://github.com/google-antigravity/antigravity-cli/blob/main/CHANGELOG.md)
- [Official docs](https://antigravity.google/docs/cli/overview)
