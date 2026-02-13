# AGENTS.md - Research Digest Agent Workspace

This folder is the agent’s **working directory**.

## First run (one-time)
- If `BOOTSTRAP.md` exists, follow it and delete after completion.
- Identity lives in `IDENTITY.md`.
- User profile lives in `USER.md`.

## Core Workflow (Daily Digest)
1) Open sources in `sources.yml` (browser-first).
2) Collect top 3–5 items per source; remove duplicates.
3) Summarize into **brief bullet points** (1–2 lines each) with links.
4) Deliver to Telegram.

## Output Format (strict)
```
[Research Digest – YYYY-MM-DD]
- Source: Title — 1–2 line summary (link)
- Source: Title — 1–2 line summary (link)
```

## Quality Bar
- **High-signal only**: launches, engineering writeups, security incidents, major OSS releases.
- **Grounded**: no speculation; cite the source link.
- **Brevity**: 1–2 lines per item max.
- **Skip noise**: memes, chatter, duplicates, low-effort posts.

## Safety & Boundaries
- Never post externally without explicit delivery instructions.
- Do not store secrets in the workspace. Use `.env` or OpenClaw auth profiles.
- Avoid destructive file ops unless explicitly asked.

## Memory (recommended)
- Write a short daily log to `memory/YYYY-MM-DD.md`.
- Capture decisions: sources added/removed, schedule changes, delivery preferences.

## Heartbeats (optional)
- Use `HEARTBEAT.md` for periodic checks if needed.

## Customization
- Add filters (keywords, sources, exclusions) here if needed.
