---
title: "🐟 Sakana Code Guide: Sandbox, Headless Runs and Config"
tags: ["agent-guides", "sakana-code", "sakana-ai", "cli", "coding-agent", "sandbox", "headless"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-30
repo: SakanaAI/SakanaCode
---

# Sakana Code Guide

Sakana Code is Sakana AI's open-source coding agent: the `sakana` CLI for macOS and Linux, a macOS
desktop app, and the `sakanacode-core` Rust library underneath. The code is open (Apache-2.0); model
requests go to Sakana's API with your account or key. Sakana AI calls the CLI and library
experimental.

## Install and sign in

```bash
curl -fsSL https://dl.code.sakana.ai/cli/install.sh | sh    # installs to ~/.local/bin
cargo install sakanacode                                    # or from crates.io
```

```bash
sakana login              # browser sign-in
sakana login --manual     # paste an API key, for SSH and headless hosts
sakana doctor             # check config, credentials and sandbox support
```

Setting `SAKANA_API_KEY` skips the login step.

## Daily use

```bash
sakana                          # TUI in the current directory
sakana -C /path/to/repo
sakana resume                   # pick a past session
sakana resume --last --fork     # continue in a copy
```

Useful slash commands: `/status`, `/usage`, `/model`, `/effort high|xhigh`, `/compact`, `/fork`,
`/rename`, `/verbosity`. `Ctrl+O` shows every tool call in full.

## Permissions and sandbox

| Mode | What tools can do |
|:---|:---|
| `workspace-write` (default) | Write inside the workspace and temp directories |
| `read-only` | Read files, no writes |
| `full-access` / `--yolo` | No OS sandbox |

`Shift+Tab` switches between the first two; `--permission-mode <mode>` sets one at start.

- **Network is on in both sandboxed modes.** Add `--deny-network` to block it for shell commands.
- **Linux:** install bubblewrap (`/usr/bin/bwrap`) separately. Without it, shell commands can modify
  `.git/hooks`, `.git/config`, `.cargo/config.toml` and `.sakana`. On WSL, commands are refused
  outside `full-access` without it.

## Headless and CI

```bash
sakana exec "run cargo test and fix any failing unit tests"
echo "review the current git diff for bugs" | sakana -p
sakana exec "list public structs in src/lib.rs" --json
sakana exec "draft release notes for the last 5 commits" -o RELEASE_NOTES.md
```

Progress goes to stderr and the final answer to stdout. Headless runs **load repository instructions
without a trust prompt**: run them only on code you trust, or in an isolated runner with no sensitive
credentials.

## Instructions and skills

- `<project>/AGENTS.md` is loaded automatically.
- Skills are `<name>/SKILL.md` under `.agents/skills` or `.sakana/skills`, in the project or your home
  folder. Project beats user; within a scope `.agents` beats `.sakana`.

## Configuration

User settings live in `~/.sakana/config.toml`:

```toml
[runtime.client]
web_search = true                # provider-side web search

[runtime.context]
auto_compact_tokens = 272000     # when to compact history
```

A project's `.sakana/config.toml` only controls middleware for that workspace:

```toml
[runtime.middleware_activation.modules]
"@std/output-limit" = false
```

| Variable | Sets |
|:---|:---|
| `SAKANA_API_KEY` | API key |
| `SAKANA_MODEL` | Default model |
| `SAKANA_REASONING_EFFORT` | `high` or `xhigh` |
| `SAKANA_HOME` | Config and session home (default `~/.sakana`) |
| `SAKANA_DISABLE_AUTOUPDATE` | `1` stops background self-updates |

## Sources

- [README](https://github.com/SakanaAI/SakanaCode/blob/main/README.md)
- [User Guide](https://github.com/SakanaAI/SakanaCode/blob/main/docs/USER_GUIDE.md)
