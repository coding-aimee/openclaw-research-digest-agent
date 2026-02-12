# OpenClaw Research Digest Agent (Template)

Daily research digest for tech teams. Pulls top updates from curated tech sources, summarizes into brief bullet points, and delivers to **Telegram**.

## What this repo includes
- **Workflow template** (browser-first research, human-in-the-loop optional)
- **Source list** (RSS + sites)
- **OpenClaw config template**
- **Digest format template**
- **Setup guide**

## Quick Start
1) **Clone repo**
2) Copy config template:
   ```bash
   cp openclaw.json.example ~/.openclaw/openclaw.json
   ```
3) Set your Telegram details in `.env` (see `.env.example`).
4) Update sources in `sources.yml` if needed.
5) Run the daily workflow manually or schedule with cron (see `cron/` examples).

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
