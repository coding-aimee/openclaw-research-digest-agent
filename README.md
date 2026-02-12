# OpenClaw Research Digest Agent (Full Workspace)

Daily research digest for tech teams. Pulls top updates from curated tech sources, summarizes into brief bullet points, and delivers to **Telegram**.

This repo is a **full OpenClaw agent workspace** (includes required workspace .md files) plus workflow assets.

## What this repo includes
- **Workspace folder** (`/workspace-research-digest-agent`) containing full OpenClaw agent files
- **Workflow assets** (browser-first research) inside `/workspace-research-digest-agent`
- **Workflow doc** (`/workspace-research-digest-agent/WORKFLOW.md`)
- **Source list** (`/workspace-research-digest-agent/sources.yml`)
- **OpenClaw config template** (`openclaw.json.example`)
- **Setup guide**
- **Skills** (`/workspace-research-digest-agent/skills`)

## Quick Start
1) **Clone repo**
2) Point OpenClaw to the workspace folder:
   ```json
   { "agents": { "defaults": { "workspace": "/path/to/research-digest-agent/workspace-research-digest-agent" } } }
   ```
3) Copy config template:
   ```bash
   cp openclaw.json.example ~/.openclaw/openclaw.json
   ```
4) Set your Telegram details in `.env` (see `.env.example`).
5) Update sources in `workspace-research-digest-agent/sources.yml` if needed.
6) Run the daily workflow manually or schedule with cron (see `workspace-research-digest-agent/cron/` examples).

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
