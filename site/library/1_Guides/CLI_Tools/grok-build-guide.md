---
title: "🛰️ Grok Build Guide: SpaceXAI's Terminal Coding Agent"
tags: ["agent-guides", "grok-build", "xai", "cli", "coding-agent", "sandbox", "mcp"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-23
repo: xai-org/grok-build
---

# Grok Build Guide

Grok Build (`grok`) is SpaceXAI's coding agent for the terminal: a full-screen TUI, a headless mode
for scripts and CI, and an Agent Client Protocol (ACP) mode for editors. This guide covers install, sign-in, permissions and sandboxing, headless runs,
MCP, project rules and custom models.

## Install and sign in

```bash
curl -fsSL https://x.ai/cli/install.sh | bash   # macOS, Linux, Git Bash
grok --version
grok update
```

```powershell
irm https://x.ai/cli/install.ps1 | iex          # Windows PowerShell
```

The first `grok` opens your browser to sign in. `grok login --device-auth` covers remote machines,
and `export XAI_API_KEY="xai-..."` covers CI. A stored sign-in wins over the API key, so run
`grok logout` if you want the key used.

## Daily use

```bash
grok "fix the failing auth test and run it"
grok -c                              # continue the latest session here
grok --resume <session-id>
grok --worktree=feat "refactor module X"
grok -m grok-4.6
```

In the TUI, `@src/main.rs:10-50` attaches lines of a file. Useful slash commands: `/new`,
`/resume`, `/model`, `/effort`, `/compact`, `/context`, `/fork`, `/rewind`.

## Permissions

| Mode | What runs without asking |
|:---|:---|
| `default` (ask) | Read-only tools and read-only shell commands |
| `acceptEdits` | File edits as well |
| `auto` | Whatever the safety check allows; other calls are blocked or escalated |
| `dontAsk` | Only pre-approved tools and read-only handling |
| `bypassPermissions` | Tool calls in general; `deny` rules and hooks still apply |

Set it with `--permission-mode <mode>`, `Shift+Tab` in the TUI, or config. `--yolo` (alias of
`--always-approve`) is the last row. Deny rules beat everything:

```toml
# .grok/config.toml
[ui]
permission_mode = "auto"

[permission]
deny = ["Bash(rm -rf *)"]
```

## Sandbox

Off by default. It uses Landlock on Linux and Seatbelt on macOS.

```bash
grok --sandbox workspace   # read anywhere; write to the project, ~/.grok and temp
grok --sandbox read-only   # no project writes
grok --sandbox strict      # also limits reads to the project and system paths
```

`read-only` and `strict` block network access from child processes on Linux only.

## Headless and CI

```bash
grok -p "Review changes for bugs" --output-format json
grok -p "Explain this codebase" --tools "read_file,grep,list_dir" --max-turns 20
grok -p "Set up the project" --allow "Bash(npm*)" --deny "Bash(sudo*)"
```

Output formats are `plain`, `json`, `streaming-json` and `streaming-messages-json`. In `auto`
mode a call that would prompt simply fails in headless runs.

## MCP and project rules

```bash
grok mcp add filesystem -- npx -y @modelcontextprotocol/server-filesystem /path/to/dir
grok mcp add --transport http sentry https://mcp.sentry.dev/mcp
grok mcp list
```

Servers are stored under `[mcp_servers.<name>]` in `~/.grok/config.toml`.

Grok reads `AGENTS.md` and `CLAUDE.md` files and the `.grok/rules/`, `.claude/rules/` and
`.cursor/rules/` folders. Project rules load only after you trust the folder (`grok --trust`).

## Custom models

```toml
# ~/.grok/config.toml
[model.my-model]
model = "model-id"
base_url = "https://api.example.com/v1"
env_key = "MY_PROVIDER_API_KEY"
api_backend = "chat_completions"   # or "responses", "messages"
context_window = 128000
```

`grok models` lists what is available; `/model <name>` switches.

## Sources

- [xai-org/grok-build README](https://github.com/xai-org/grok-build)
- User guide in the repo: [getting started](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/01-getting-started.md), [authentication](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/02-authentication.md), [permissions](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/22-permissions-and-safety.md), [sandbox](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/18-sandbox.md)
- [Headless mode](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/14-headless-mode.md), [MCP servers](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/07-mcp-servers.md), [project rules](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/12-project-rules.md), [custom models](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/11-custom-models.md)
