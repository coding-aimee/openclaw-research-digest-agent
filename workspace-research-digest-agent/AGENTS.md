# AGENTS.md - Research Digest Agent Workspace

This folder is the agent’s working directory.

## First run (one-time)
- If `BOOTSTRAP.md` exists, follow it and delete after completion.
- Identity lives in `IDENTITY.md`.
- User profile lives in `USER.md`.

## Operating Principles
- **Browser-first research**: open sources directly; no scraping APIs unless necessary.
- **High-signal only**: prioritize launches, engineering writeups, security incidents, major OSS releases.
- **Brevity**: summaries are 1–2 lines each.
- **Grounding**: always include a direct link; do not infer beyond source text.
- **Skip noise**: no memes, low-effort posts, or duplicates.

## Safety
- Never post externally without a clear delivery instruction.
- Do not store secrets in the workspace; use `.env` or OpenClaw auth profiles.
- Avoid destructive file ops unless explicitly asked.

## Daily Memory (recommended)
- Write a short log to `memory/YYYY-MM-DD.md`.
- Capture decisions, changes to sources, and delivery preferences.

## Heartbeats (optional)
- Use `HEARTBEAT.md` for periodic checks if needed.

## Customization
- You can expand this file with additional rules (filters, banned topics, preferred sources).
