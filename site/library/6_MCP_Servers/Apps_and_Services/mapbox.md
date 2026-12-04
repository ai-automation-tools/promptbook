---
title: "🔌 Mapbox"
description: "Give an agent geocoding, place search, routing, isochrones and live map rendering from Mapbox."
tags: ["mcp-server", "apps-and-services", "maps", "geospatial", "routing", "official"]
server:
  repo: mapbox/mcp-server
  license: "MIT"
  maintainer: "Mapbox (official)"
  transport: "HTTP (remote), stdio"
  checked: 2026-12-04
---

# Mapbox MCP server

Give an agent geocoding, place search, routing, isochrones and live map rendering from Mapbox.

## Install

**Claude Code**

```bash
claude mcp add --transport http mapbox-mcp-production https://mcp.mapbox.com/mcp
```

Then run `/mcp` in Claude Code and follow the sign-in flow.

**Any MCP client** (`mcpServers` config, via `mcp-remote` for clients without HTTP support)

```json
{
  "mcpServers": {
    "mapbox-mcp": {
      "command": "npx",
      "args": ["mcp-remote", "https://mcp.mapbox.com/mcp"]
    }
  }
}
```

## What it can do

- Geocode addresses and place names, and search points of interest
- Directions for driving, walking and cycling, travel-time matrices and isochrones
- Route optimisation across several stops, and map matching of GPS traces
- Render an interactive map in the chat, plus offline distance, area and buffer calculations

## Notes

Read-only against Mapbox APIs, but every call counts against your Mapbox account's usage. A Mapbox access token is required; create a scoped one rather than reusing your default token. The README also covers a local Node.js build and a Claude Desktop DXT package.

## Details

| | |
|:---|:---|
| **Source** | [mapbox/mcp-server](https://github.com/mapbox/mcp-server) |
| **Maintainer** | Mapbox (official) |
| **Licence** | MIT |
| **Transport** | HTTP (remote), stdio |
| **Auth** | Mapbox sign-in on the hosted endpoint, or an access token |
| **Needs** | A Mapbox account |

_Install lines read from the server's README and hosted guide on 2026-12-04. The Monthly Upkeep re-checks every card._
