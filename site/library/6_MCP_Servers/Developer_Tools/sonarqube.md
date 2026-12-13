---
title: "🔌 SonarQube"
description: "Sonar's server that gives a coding agent your SonarQube issues, quality gates, coverage and code-snippet analysis, so it checks its own work against your rules."
tags: ["mcp-server", "developer-tools", "sonarqube", "code-quality", "security", "official"]
server:
  repo: SonarSource/sonarqube-mcp-server
  license: "Sonar Source-Available License v1.0"
  maintainer: "SonarSource (official)"
  transport: "stdio, HTTP"
  checked: 2026-12-11
---

# SonarQube MCP server

Sonar's server that gives a coding agent your SonarQube issues, quality gates, coverage and code-snippet analysis, so it checks its own work against your rules.

| | |
|:---|:---|
| **Source** | [SonarSource/sonarqube-mcp-server](https://github.com/SonarSource/sonarqube-mcp-server) |
| **Maintainer** | SonarSource (official) |
| **Licence** | Sonar Source-Available License v1.0 |
| **Transport** | stdio, HTTP |
| **Auth** | `SONARQUBE_TOKEN` in an env var |
| **Needs** | Docker (or any OCI runtime), SonarQube Cloud or SonarQube Server |

## Install

**Claude Code** (SonarQube Cloud)

```bash
claude mcp add sonarqube \
  --env SONARQUBE_TOKEN=$SONAR_TOKEN \
  --env SONARQUBE_ORG=$SONAR_ORG \
  -- docker run --init --pull=always -i --rm -e SONARQUBE_TOKEN -e SONARQUBE_ORG sonarsource/sonarqube-mcp
```

**Claude Code** (SonarQube Server)

```bash
claude mcp add sonarqube \
  --env SONARQUBE_TOKEN=$SONAR_USER_TOKEN \
  --env SONARQUBE_URL=$SONAR_URL \
  -- docker run --init --pull=always -i --rm -e SONARQUBE_TOKEN -e SONARQUBE_URL sonarsource/sonarqube-mcp
```

**Any MCP client** (`mcpServers` config, SonarQube Server)

```json
{
  "mcpServers": {
    "sonarqube": {
      "command": "docker",
      "args": ["run", "--init", "--pull=always", "-i", "--rm", "-e", "SONARQUBE_TOKEN", "-e", "SONARQUBE_URL", "sonarsource/sonarqube-mcp"],
      "env": {
        "SONARQUBE_TOKEN": "<YOUR_USER_TOKEN>",
        "SONARQUBE_URL": "<YOUR_SERVER_URL>"
      }
    }
  }
}
```

The README also has a configuration generator at `mcp.sonarqube.com/config-generator.html` and setups for other clients.

## What it can do

- Read issues, quality gate status, measures, coverage, duplications and dependency risks for a project
- Analyze a code snippet directly in the agent's context
- Change an issue's status (a write operation)
- Pick which tool groups load with `SONARQUBE_TOOLSETS`, to save context

## Notes

Set `SONARQUBE_READ_ONLY=true` to disable every write operation, and `SONARQUBE_TOOLSETS` to load only the groups you need (each loaded tool costs context on every conversation). Keep the token in an environment variable, never in a committed config. The licence is source-available, not open source; check it fits your use.

_Install lines read from the server's README on 2026-12-11. The Monthly Upkeep re-checks every card._
