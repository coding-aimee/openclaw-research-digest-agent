# OpenClaw Research Digest Agent (Full Workspace)

Daily research digest for tech teams. Pulls top updates from curated tech sources, summarizes into brief bullet points, and delivers to **Telegram**.

This repo is a **full OpenClaw agent workspace** (includes required workspace .md files) plus workflow assets.

## What this repo includes
- **Full agent workspace files**: AGENTS.md, SOUL.md, USER.md, IDENTITY.md, TOOLS.md, HEARTBEAT.md, BOOTSTRAP.md
- **Workflow assets** (browser-first research)
- **Source list** (RSS + sites)
- **OpenClaw config template**
- **Digest format template**
- **Setup guide**

## Quick Start
1) **Clone repo**
2) Point OpenClaw to this workspace by setting:
   ```json
   { "agents": { "defaults": { "workspace": "/path/to/research-digest-agent" } } }
   ```
3) Copy config template:
   ```bash
   cp openclaw.json.example ~/.openclaw/openclaw.json
   ```
4) Set your Telegram details in `.env` (see `.env.example`).
5) Update sources in `sources.yml` if needed.
6) Run the daily workflow manually or schedule with cron (see `cron/` examples).

> Note: The workflow is **browser-based** for research (no API keys needed for most sources). For X/Twitter, login in the browser is required.

## Digest Output Format
```
[Research Digest – YYYY-MM-DD]
- Source: Title — 1–2 line summary (link)
- Source: Title — 1–2 line summary (link)
```

## Recommended Schedule
Daily at **08:00 Africa/Lagos**.

## Support
If you need a customized version (additional sources, filters, or delivery channels), open an issue or fork this repo.
