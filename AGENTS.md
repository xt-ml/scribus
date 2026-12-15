# AGENTS.md - Scribus WebVM kiosk

This project contains a ShadowClaw kiosk configuration and portable Alpine recipe, not ShadowClaw runtime source.

## Important files

- `shadow-claw.config.json`: PWA identity, kiosk controls, X11 tools, theme, storage, and network policy.
- `.well-known/recipes/scribus.recipe.json`: Alpine packages, Scribus entrypoint, and X11 health check.
- `pages/main/index.html`: fallback page and kiosk launch link.
- `pages/main/MEMORY.md`: minimal agent guidance covering GUI, X11, and `scribus -g -py` scripted CLI usage.
- `pages/main/theme.css`: dark kiosk theme.
- `pages/resources/`: manifest, icons, routes, 404 page, and discovery metadata.
- `README.md`: user-facing kiosk, sharing, and build guidance.

## Invariants

- Keep the site URL, manifest ID, scope, and start URL aligned with `https://xt-ml.github.io/scribus/`.
- Preserve provisioning-only package networking, disabled guest runtime networking, and the persistent `scribus` disk namespace.
- Preserve the fallback page and its ability to return to a starting or running kiosk.
- Keep frameless kiosk controls and the seven configured VM, X11, and terminal tools (`vm_status`, `x11_list_windows`, `x11_wait_for_window`, `x11_screenshot`, `x11_interact`, `terminal_read`, `terminal_send`) available.
- Use `scribus -g -py script.py` in the terminal (with the running X11 `DISPLAY`) for Python-scripted automation, and `x11_*` tools for interactive GUI work.
- Keep the manifest share target aligned with ShadowClaw's handler; do not imply that shared files automatically open in Scribus.
- Keep the theme, discovery files, and documentation consistent with the configuration and recipe.

## Validation

```bash
shadow-claw recipe validate ./.well-known/recipes/scribus.recipe.json
shadow-claw build --prod \
  --origin https://xt-ml.github.io/scribus/ \
  --base-path /scribus/
```
