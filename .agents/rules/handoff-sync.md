---
trigger: always_on
description: Cross-device session handoff and Git sync protocol for Android (AntiGem) and Windows (Antigravity).
---

# Cross-Device Handoff & Sync Protocol

This project uses `.handoff/HANDOFF.md` and `.handoff/PROMPT_HISTORY.md` to stay synchronized between **Android (AntiGem)** and **Windows (Antigravity)** via a private Git repository.

## 1. On Session Start / Resume
When starting a new conversation in this project (or when the user asks to resume/continue):
1. Check `git status --short` and `git remote -v`. If a remote exists and there are no conflicting local changes, run `git pull --rebase` (ask before pulling if there are uncommitted local edits).
2. Read `.handoff/HANDOFF.md` and the latest entries of `.handoff/PROMPT_HISTORY.md`.
3. Briefly summarize the current status, last device worked on, what was completed, and what is pending, then proceed from there.
4. Note for Windows vs Android differences:
   - Never commit `.env` or `node_modules/`. If `package.json` / `pnpm-lock.yaml` changed on the other OS, run `pnpm install` locally.

## 2. On Session End / Handoff
When the user says work is done for now, or asks to sync/push for the other device (e.g., "কাজ শেষ, সিঙ্ক করে দাও", "PC-র জন্য রেডি করো", "sync for mobile"):
1. **Update Prompt History** (`.handoff/PROMPT_HISTORY.md`):
   - On **Android (AntiGem)**: run `python3 ~/.gemini/config/skills/pc-handoff/scripts/extract_prompts.py` from the project root, then replace any generic `[Voice Note ...]` placeholders in `.handoff/PROMPT_HISTORY.md` with a concise 1-line summary of what the user asked in that voice note.
   - On **Windows (Antigravity)**: append a timestamped section under `<!-- windows-session: YYYY-MM-DD HH:MM -->` listing the user's key prompts from the current session.
2. **Update `.handoff/HANDOFF.md`**:
   - Set `Last Updated`, `Last Device` (`Android (AntiGem)` or `Windows (Antigravity)`), and `Branch`.
   - Document: **Completed**, **In Progress / Pending**, **Key File Changes & Decisions**, **Required `.env` Keys (names only, NEVER values)**, and **Recommended Next Step**.
3. **Verify & Push**:
   - Check `git status` and ensure `.env`, credentials, tokens, or `node_modules/` are NOT staged.
   - Run `git add -A`, `git commit -m "handoff: <short summary>"`, and `git push`.
   - Remind the user if they need to run `pnpm install` or copy `.env` on the other device.
