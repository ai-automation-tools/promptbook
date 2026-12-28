---
title: "⌨️ Deep Agents Code Guide: LangChain's Terminal Coding Agent (dcode)"
tags: ["agent-guides", "langchain", "deepagents", "cli", "terminal", "coding-agent", "mcp"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-16
repo: langchain-ai/deepagents
---

<!-- Last Updated: 2026-12-16 - Checked against the Deep Agents Code docs (overview, quickstart, command reference, approval modes, configuration) -->

# Deep Agents Code Guide

Deep Agents Code (`dcode`) is an open source terminal coding agent built on the Deep Agents SDK. It
works with any tool-calling model, keeps memory across sessions, loads skills and MCP servers, and
gates risky actions behind approval modes. It ships from the `langchain-ai/deepagents` repo. This
guide covers install, models, approval modes, non-interactive use for scripts and CI, and where
configuration lives. To build your own agent on the same SDK, see the Deep Agents guide in
`API_Providers`.

## Install

```bash
curl -LsSf https://langch.in/dcode | bash
dcode
```

It is not officially supported on Windows; the docs suggest WSL. Inside a session, `/auth` stores
provider keys (OpenAI, Anthropic and Google are available out of the box) and the key for built-in
web search (Tavily). `/update` upgrades in place and detects uv, Homebrew or pip installs.

## Pick a model

`--model` (`-M`) takes `provider:model`, or a bare model name when the provider is unambiguous:

```bash
dcode --model anthropic:claude-opus-4-8
dcode --default-model anthropic:claude-opus-4-8   # persist a default
dcode --default-model                             # show it
dcode --clear-default-model
```

Without `--model`, `dcode` resolves the model from `[models].default`, then `[models].recent` in
`~/.deepagents/config.toml`, then the first credential it finds among `OPENAI_API_KEY`,
`ANTHROPIC_API_KEY`, `GOOGLE_API_KEY` and `GOOGLE_CLOUD_PROJECT`. Other flags: `--summarization-model`
(a separate model for compaction), `--model-params '<json>'`, `--profile-override '<json>'`,
`--max-retries`, and `dcode --install groq|fireworks|ollama` for provider extras.

## Approval modes

By default `dcode` asks before **gated actions**: `write_file`, `edit_file`, `delete`, `execute`,
`web_search`, `fetch_url` and delegating to sub-agents (`task`). Read-only tools (`ls`, `read_file`,
`glob`, `grep`) never prompt.

| Mode | Behaviour |
|:---|:---|
| **Manual** (default) | Asks before every gated action |
| **Auto** | Routine actions run; the model reviews anything uncertain; falls back to you after repeated denials |
| **YOLO** | No review at all |

`dcode -y` launches Auto, `dcode --yolo` launches YOLO (one-time risk acknowledgement), and
`Shift+Tab` cycles modes mid-session. Set a default in `~/.deepagents/config.toml`:

```toml
[startup]
mode = "auto"
```

Auto is only available in interactive, unsandboxed sessions, and the docs say plainly it is an
authorization heuristic, not sandbox containment. The command-reference page describes `-y` as
"auto-approve tool usage"; the approval-modes page is the more detailed one, so check it for the
current meaning.

## Interactive use

| Input | Action |
|:---|:---|
| `/model`, `/effort` | Switch model, set reasoning effort |
| `/agents` | Hot-swap pre-configured agents |
| `/goal <objective>`, `/rubric` | Draft or set acceptance criteria the agent can check |
| `/remember [context]` | Update memory and skills from the conversation |
| `/skill:<name> [args]` | Invoke a skill directly |
| `/context`, `/context-doctor`, `/tokens` | Inspect context-window usage and what injected it |
| `/offload` (alias `/compact`) | Summarise old messages and store the originals |
| `/tools`, `/mcp` | List tools; show MCP servers (`/mcp login <server>` runs OAuth) |
| `/threads`, `/rename`, `/clear` | Browse, name and reset threads |
| `/cost`, `/trace` | Estimated thread cost; open the thread in LangSmith |
| `/reload` | Re-read `.env`, config and skills without restarting |
| `!<command>` | Shell mode |
| `@filename`, `@@query` | Inject a file; reference an earlier thread |
| `Ctrl+G` | Compose the prompt in `$VISUAL` / `$EDITOR` |

## Non-interactive mode and CI

```bash
dcode -n "Write a Python script that prints hello world"
git diff | dcode -n "Review these changes"
git diff | dcode --skill code-review -n 'summarize changes'
dcode -n "fix the failing tests" --max-turns 10
dcode -n "run the tests" -S "pytest,git,make"
```

Each `-n` run starts a fresh thread; memory, skills and config persist. Piped stdin runs
non-interactively on its own, and the piped text comes before the `-n` / `-m` text. Shell is **off**
in non-interactive mode until you allow commands with `-S` / `--shell-allow-list` (a list,
`recommended`, or `all`). `--max-turns N` caps the loop and exits with code 124 (like GNU `timeout`)
when the budget runs out. `--startup-cmd` runs a command first, but the task cannot see its output.

## Configuration

| Item | Location |
|:---|:---|
| Profile directory | `~/.deepagents/` (override with `DEEPAGENTS_HOME`, an absolute or `~/` path) |
| Settings | `~/.deepagents/config.toml` |
| Global keys | `~/.deepagents/.env` (a project `.env`, found walking up from the launch directory, wins over it) |
| MCP servers | `~/.deepagents/.mcp.json` |
| Hooks | `hooks.json` |
| Admin-enforced settings | `managed_config.toml` |

General settings resolve in this order: `managed_config.toml`, a `DEEPAGENTS_CODE_`-prefixed
environment variable, the plain environment variable, `config.toml`, the built-in default. Inspect
the result with:

```bash
dcode config            # every setting, its value and where it came from
dcode config get <key>  # one setting
dcode config path       # where each config file lives and whether it exists
```

Secrets show only as configured or not configured. Dotenv files cannot set variables that change
executable lookup, shell startup, Git behaviour or trust (`PATH`, `LD_PRELOAD`, `GIT_SSH_COMMAND`
and others), because a hostile project directory could use them. The docs warn against running
`dcode` in a directory you would not run arbitrary scripts from.

## Sources

- [Deep Agents Code overview](https://docs.langchain.com/deepagents-code.md)
- [Quickstart](https://docs.langchain.com/oss/deepagents/code/quickstart.md)
- [Command reference](https://docs.langchain.com/oss/deepagents/code/cli-reference.md)
- [Approval modes](https://docs.langchain.com/oss/deepagents/code/approval-modes.md)
- [Configuration](https://docs.langchain.com/oss/deepagents/code/configuration.md)
- [langchain-ai/deepagents README](https://github.com/langchain-ai/deepagents)
