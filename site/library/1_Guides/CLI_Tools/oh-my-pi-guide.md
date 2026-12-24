---
title: "🧩 oh-my-pi Guide: The Coding Agent With an IDE Wired In"
tags: ["agent-guides", "oh-my-pi", "omp", "cli", "coding-agent", "lsp", "mcp"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-23
repo: can1357/oh-my-pi
---

# oh-my-pi Guide

oh-my-pi (`omp`) is a fork of [Pi](https://github.com/badlogic/pi-mono) that ships with language
servers, a debugger, subagents, a reviewer model and MCP built in. This guide covers install,
models, approvals, headless runs, project instructions and MCP.

## Install

```sh
curl -fsSL https://omp.sh/install | sh           # macOS, Linux
brew install can1357/tap/omp                     # Homebrew
bun install -g @oh-my-pi/pi-coding-agent         # Bun 1.4.4 or newer
```

```powershell
irm https://omp.sh/install.ps1 | iex             # Windows
```

State (sessions, settings, credentials) lives in `~/.omp`.

## Daily use

```sh
omp
omp "List all .ts files in src/"
omp --continue
omp --resume                  # pick a saved session
omp --from-claude             # import a Claude Code session (also --from-codex, --from-agy)
omp @screenshot.png "What is wrong in this layout?"
```

`/review` sends reviewer subagents over a branch, commit or uncommitted work. `/collab` shares a
live session by link.

## Models

```sh
omp --model opus
omp --model openai/gpt-5.2
omp --smol <id> --slow <id> --plan <id>   # models per role
omp models                                # what is available
```

API keys come from the provider's environment variable or `--api-key`; `/login` stores a sign-in.
Ollama, llama.cpp and LM Studio are found automatically on their default ports. Custom endpoints go
in `~/.omp/agent/models.yml`.

## Approvals

**The default is `yolo`: everything, including shell commands, runs without asking.**

| `tools.approvalMode` | Runs without asking |
|:---|:---|
| `always-ask` | Reads |
| `always-ask-cached` | Like `always-ask`, and also asks before reading a file you have not granted |
| `write` | Reads and writes; asks before executing |
| `yolo` (default) | Everything |

```sh
omp --approval-mode write
```

Set it permanently in `~/.omp/agent/config.yml`, with per-tool policies if you want them:

```yaml
tools:
  approvalMode: write
  approval:
    bash: prompt
    read: allow
```

Approval modes decide when you are asked; they are not a sandbox.

## Headless runs

```sh
omp -p "Summarize the changes in the last commit"
omp -p --mode json "List every TODO in src/" > todos.json
echo "review this diff" | omp -p
omp -p --max-time <duration> --max-cost <usd> "Fix the failing test"
```

`omp acp` runs an Agent Client Protocol server for editors.

## Instructions and MCP

- `.omp/AGENTS.md` (project) and `~/.omp/agent/AGENTS.md` (yours) load at session start. Existing
  `CLAUDE.md`, `AGENTS.md`, Codex and OpenCode files are picked up too.
- `.omp/RULES.md` is sent with every request. Keep it short. Subagents get it, but not
  `AGENTS.md`.
- MCP servers go in `.omp/mcp.json` or `~/.omp/agent/mcp.json`, or use `/mcp add`:

```json
{
  "mcpServers": {
    "server-name": { "type": "stdio", "command": "npx", "args": ["-y", "some-mcp-server"] }
  }
}
```

## Sources

- [can1357/oh-my-pi README](https://github.com/can1357/oh-my-pi)
- [CLI reference](https://github.com/can1357/oh-my-pi/blob/main/docs/cli-reference.md), [approval mode](https://github.com/can1357/oh-my-pi/blob/main/docs/approval-mode.md)
- [Providers](https://github.com/can1357/oh-my-pi/blob/main/docs/providers.md), [context files](https://github.com/can1357/oh-my-pi/blob/main/docs/context-files.md), [MCP config](https://github.com/can1357/oh-my-pi/blob/main/docs/mcp-config.md)
