---
title: "Agent Memory"
created: "1970-01-01T00:00:00Z"
updated: "1970-01-01T00:00:00Z"
slug: "agent-memory"
---

## Memory

## Scribus Agent Guidance

- **Tools**: `vm_status`, `x11_*` (GUI), `terminal_read` / `terminal_send` (Alpine VM shell).
- **Files**: `/home/user` (workspace), `/home/user/drops` (dropped/imported files).
- **GUI vs. CLI**: Use `x11_*` for interactive layout work; use `scribus -g -py` (via `terminal_send` with `press_enter: true`) for Python-scripted batch exports. Scribus Scripter still needs the running X11 `DISPLAY` (active in this kiosk).
- **Scripted CLI examples**:
  - Run script: `scribus -g -py script.py doc.sla`
  - With script args: `scribus -g -py export_pdf.py -- doc.sla out.pdf`
