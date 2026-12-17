---
title: "healthvietnam/healthvietnam.com"
description: "Five installable Agent Skills (SKILL.md) for evidence-based medical Q&A, lab interpretation, WHO Asia-Pacific nutrition planning, maternal/sleep wellness, and 8-language Southeast Asia health navigation, paired with a zero-auth Streamable HTTP Remote MCP server (41 clinical tools)."
repo: healthvietnam/healthvietnam.com
tags: ["skill","skill-library","health","mcp"]
---
# healthvietnam/healthvietnam.com

Five installable Agent Skills (`SKILL.md`) for evidence-based medical Q&A, lab interpretation, WHO Asia-Pacific nutrition planning, maternal/sleep wellness, and 8-language Southeast Asia health navigation, backed by a zero-auth Streamable HTTP Remote MCP server (`https://healthvietnam.com/mcp`) exposing 6 read-only tools and 41 clinical calculators/screeners.

A skill library: browse and install its skills from [the repo on GitHub](https://github.com/healthvietnam/healthvietnam.com). Promptbook keeps one card for it rather than a copy of each skill.

---

*Summary of repository capabilities (`CC BY 4.0`):*

## 5 Installable Agent Skills (`skills/`)

| Skill | Focus |
| :--- | :--- |
| `medical-qa-research` | Evidence-based medical & medication Q&A across 8 live languages (`vi`, `en`, `zh`, `th`, `id`, `lo`, `km`, `my`) with red-flag safety screening and canonical citations |
| `lab-result-interpreter` | Plain-language lab panel interpretation (CMP/liver, renal eGFR CKD-EPI 2021, lipids, thyroid, CBC, ADAG eAG/HbA1c) with critical-value escalation |
| `nutrition-and-diet-planner` | Daily nutrition planning anchored to WHO Asia-Pacific BMI (`>= 23` overweight, `>= 25` obesity), Mifflin-St Jeor TDEE, macros, hydration, and local meals |
| `maternal-and-family-wellness` | Pregnancy due date / gestation, pediatric vaccination & screening schedules, menopause, and sleep/mental-wellness guidance |
| `sea-multilingual-health-navigator` | Cross-language clinical discovery across all 15 directory languages (8 live full editions + 7 language gateways) and specialty topic graphs |

## Zero-Auth Remote Health MCP (`https://healthvietnam.com/mcp`)

Read-only Streamable HTTP JSON-RPC endpoint requiring no API key or OAuth:

- `search_medical_guides` — full-text clinical guide retrieval
- `get_medical_knowledge_graph` — article and topic dependency graphs
- `list_health_topics` — 20 clinical & public-health topic taxonomies
- `recommend_clinical_tools` — tool recommendation across 41 clinical tools
- `calculate_health_metric` — 37 stateless deterministic health & WHO Asia-Pacific calculations
- `get_clinical_methodology` — equations, clinical cutoffs, and references

## Quick Install

```json
{
  "mcpServers": {
    "health-vietnam": {
      "type": "http",
      "url": "https://healthvietnam.com/mcp"
    }
  }
}
```

Or install all five `SKILL.md` directories from [github.com/healthvietnam/healthvietnam.com](https://github.com/healthvietnam/healthvietnam.com) (see `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`).
