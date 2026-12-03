---
title: "⚡ fx Guide: Vercel Labs' Native Terminal Coding Agent"
tags: ["agent-guides", "fx", "vercel", "cli", "coding-agent", "acp", "mcp"]
category: "Agent_Guides"
subcategory: "CLI_Tools"
checked: 2026-12-02
repo: vercel-labs/fx
---

<!-- Last Updated: 2026-12-02 - Checked against the fx README and the fx.sh docs (Markdown versions) -->

# fx Guide

fx is Vercel Labs' coding agent for the terminal: one native binary written in Zig, no runtime to
install, with output that prints into your scrollback like any shell command. It is marked
**experimental** upstream. This guide covers install, sign-in, permissions, scripting with
`fx ask`, custom model connections (Ollama, OpenRouter, vLLM), editors over ACP, and MCP.

## Install and sign in

```bash
curl -fsSL https://fx.sh/setup.sh | bash     # macOS or Linux, x86_64 or arm64
fx upgrade                                   # update right away (fx also checks in the background)
fx doctor                                    # check your setup if something fails
```

The installer puts fx in `~/.local/bin`. Windows is not listed as supported. Pick a provider:

| Command | Signs in to |
|:---|:---|
| `fx login` | asks which provider |
| `fx login vercel` / `fx login vercel --api-key` | Vercel AI Gateway (browser or key) |
| `fx login google` / `fx login google --api-key` | Google AI Ultra plan / Gemini API key |
| `fx login codex` | ChatGPT subscription |
| `fx login grok` | Grok subscription |

`fx logout [provider]` signs out, `fx provider <name>` switches (`gateway`, `google`, `codex`,
`grok`, or a custom connection), `fx models` lists the active provider's models.

## Daily use

```bash
cd your-project
fx                      # interactive session
fx "fix the failing test"   # interactive, with a first prompt
fx -c                   # continue this workspace's last conversation
fx -r                   # choose a saved conversation (fx -r last, fx -r <id>)
fx sessions             # list sessions here (--all for every workspace)
fx pr --create          # draft a pull request and publish it through gh
fx issue                # draft an issue (prints it unless --create)
```

`/help` inside fx lists the slash commands. Sessions are saved under `~/.fx/sessions/`; when a
conversation fills the model's context fx compacts older turns but keeps their full text on disk.
Commands run in your login shell with `AI_AGENT=fx` set, so tools can detect it.

## Permissions

| Mode | Behaviour |
|:---|:---|
| `auto` (default) | Edits project files and runs recognised project commands (tests, builds, `git status`, local installs) directly; sends anything else to a reviewer model that checks it for prompt injection and harm, and holds the action if it finds a problem. MCP tool calls and unrecognised shell commands are reviewed first. |
| `ask` | Asks before acting. |
| `full-access` | Turns fx's permission checks off. Use only in a throwaway sandbox. |

Change it in a session with `/permissions ask`, `/permissions auto` or `/permissions full-access`
(`/permissions reset` goes back to `ask`), or for one run with `--ask`, `--auto`, `--full-access`
(also `--permission-mode <mode>`). `fx permissions --json` shows the effective mode and rules.

Persistent rules live in `~/.fx/settings.json` (a project `.fx.json` cannot define them):

```json
{
  "permission": {
    "*": "ask",
    "bash": { "git *": "allow", "git push *": "deny" },
    "edit": { "*": "deny", "docs/*": "allow" }
  }
}
```

Auto-mode reviews cost tokens. To choose another reviewer on AI Gateway set `review_model` in
`~/.fx/settings.json` (or `FX_REVIEW_MODEL` for one process).

## Scripts and CI: `fx ask`

```bash
fx ask "explain what this repository does"
printf "summarize src/core\n" | fx ask
fx ask --json "summarize the failing tests" | jq -r .final_output
fx ask --model <model-id> --effort high "Review this change"
fx ask --config max_agent_steps=20 "fix the failing test"
fx ask --image ./ui.png "describe this interface"
```

With stdout redirected you get raw Markdown; progress goes to stderr; `--quiet` prints no
assistant text. `--json` returns one object with `output`, `final_output`, `exit_code`, `model`,
`session_id`, `steps`, `usage` and `tool_calls`. Exit codes: `0` success, `1` request failed, `2`
usage mistake. `fx status --json` and `fx doctor --json` inspect the setup without changing it.

## Use your own model endpoint

Connections go in `~/.fx/settings.json`. Ollama, for example:

```bash
OLLAMA_CONTEXT_LENGTH=32768 ollama serve
ollama pull qwen2.5:1.5b
```

```json
{
  "provider": "local",
  "providers": {
    "local": {
      "protocol": "openai-chat-completions",
      "base_url": "http://localhost:11434/v1",
      "auth": { "type": "none" },
      "model_metadata": {
        "qwen2.5:1.5b": { "context_window": 32768, "max_output_tokens": 2048, "supports_tool_use": true }
      }
    }
  },
  "models": { "local": "qwen2.5:1.5b" }
}
```

Then `fx provider local` and `fx`. For a hosted endpoint use
`"auth": { "type": "bearer", "env": "OPENROUTER_API_KEY" }` with
`"base_url": "https://openrouter.ai/api/v1"`. `protocol` is `openai-chat-completions`,
`openai-responses` or `anthropic-messages`; base URLs must be HTTPS except loopback; an unknown
field is an error. `context_window` must match the server's own setting or compaction misfires.

## Skills, MCP, instructions

- **Skills:** loaded from `.fx/skills`, `~/.fx/skills`, and the folders other agents use, such as
  `.claude/skills` and `.agents/skills`.
- **MCP:** `fx mcp add <name> <url>` (remote), `fx mcp add <name> -- <command> [args...]`
  (local), `fx mcp add slack`, `fx mcp list`, `fx mcp show <name>`, `fx mcp login <name>`,
  `fx mcp remove <name>`.
- **Instructions:** the project's `AGENTS.md`, nested `AGENTS.md` files for their directories,
  and `~/.fx/AGENTS.md` for yourself.

## Editors and apps

`fx acp` runs an Agent Client Protocol server over stdio. In an ACP client's agent settings:

```json
{ "command": "/absolute/path/to/fx", "args": ["acp"] }
```

It takes `--permission-mode`, `--provider`, `--model`, `--effort`, `--fast` and `--log-file`.
For JavaScript apps, the `libfx` npm package runs the same agent core with your own tools.

## Sources

- [vercel-labs/fx README](https://github.com/vercel-labs/fx)
- [fx.sh docs index (llms.txt)](https://fx.sh/llms.txt)
- [CLI commands](https://fx.sh/docs/using-fx/cli.md), [Permissions](https://fx.sh/docs/configure-fx/permissions.md), [fx ask](https://fx.sh/docs/using-fx/fx-ask.md)
- [Custom model connections](https://fx.sh/docs/configure-fx/custom-model-connections.md), [ACP server](https://fx.sh/docs/using-fx/acp.md)
