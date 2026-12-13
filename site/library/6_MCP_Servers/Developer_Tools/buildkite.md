---
title: "🔌 Buildkite"
description: "Buildkite's server for pipelines, builds, jobs, logs and tests, so a coding agent can find why a build failed and retry it."
tags: ["mcp-server", "developer-tools", "buildkite", "ci-cd", "builds", "official"]
server:
  repo: buildkite/buildkite-mcp-server
  license: "MIT"
  maintainer: "Buildkite (official)"
  transport: "stdio, HTTP (remote)"
  checked: 2026-12-11
---

# Buildkite MCP server

Buildkite's server for pipelines, builds, jobs, logs and tests, so a coding agent can find why a build failed and retry it.

| | |
|:---|:---|
| **Source** | [buildkite/buildkite-mcp-server](https://github.com/buildkite/buildkite-mcp-server) |
| **Maintainer** | Buildkite (official) |
| **Licence** | MIT |
| **Transport** | stdio, HTTP (remote) |
| **Auth** | OAuth on the hosted server; `BUILDKITE_API_TOKEN` for the local server or `/direct` |
| **Needs** | A Buildkite account |

## Install

**Claude Code** (hosted server, OAuth sign-in)

```bash
claude mcp add --transport http buildkite https://mcp.buildkite.com/mcp
```

**Any MCP client, remote** (read-only: use `https://mcp.buildkite.com/mcp/readonly`)

```json
{
  "mcpServers": {
    "buildkite": {
      "url": "https://mcp.buildkite.com/mcp"
    }
  }
}
```

**Local** (stdio, in a container as the README recommends; install steps are on Buildkite's [local install page](https://buildkite.com/docs/apis/mcp-server/local/installing))

```bash
BUILDKITE_API_TOKEN=<token> buildkite-mcp-server stdio --read-only
```

## What it can do

- List and read builds, jobs, logs and pipelines, and compare builds
- Show job diagnostics, concurrency and cluster queue insights
- Inspect Test Engine data (workflows, span aggregates)
- Retry jobs: a `retries` toolset retries failed jobs without full build-write access

## Notes

Hosted endpoints: `/mcp` (OAuth, for interactive tools), `/mcp/readonly`, and `/direct` for headless agents that already hold an API token (Bearer header). Limit tools with `--enabled-toolsets` (for example `retries`) and pass `--read-only` to drop every mutating tool. Use a separate, narrowly scoped token per agent.

_Install lines read from the server's README and Buildkite's docs on 2026-12-11. The Monthly Upkeep re-checks every card._
