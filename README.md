# [Scribus WebVM kiosk](https://xt-ml.github.io/scribus/)

[![ShadowClaw](https://img.shields.io/badge/Github-xt--ml%2Fshadow--claw-red.svg)](https://github.com/xt-ml/shadow-claw)
[![scribus](https://img.shields.io/badge/Github-xt--ml%2Fscribus-blue.svg)](https://github.com/xt-ml/scribus)
[![Ask DeepWiki](https://img.shields.io/badge/DeepWiki-xt--ml%2Fscribus-blue.svg)](https://deepwiki.com/xt-ml/scribus)

[![scribus](pages/resources/assets/screenshots/scribus-screenshot.png)](https://xt-ml.github.io/scribus/)

Scribus runs as a native X11 application in an Alpine Linux virtual machine in the browser, using [ShadowClaw](https://github.com/xt-ml/shadow-claw) and Unkernel. The planned deployment is [xt-ml.github.io/scribus](https://xt-ml.github.io/scribus/).

## Starting and using the kiosk

The first start downloads and installs Scribus and its dependencies; this can take several minutes. The starting screen reports provisioning progress and logs. After the recipe's health-check timeout, **Open ShadowClaw** is available while startup continues.

The kiosk has a frameless X11 canvas. Tap or pull down the top-center handle (or drag it to any screen edge) for keyboard, full screen, and **Open ShadowClaw** controls. From the fallback page, select **Launch Scribus** to return to the starting screen or the running window. `?kiosk=0` also opens ShadowClaw.

The VM disk is persistent browser storage under the `scribus` namespace, so later starts normally reuse the installed packages. Clearing browser data or resetting the disk removes that storage. Package networking is enabled during provisioning and disabled for guest runtime.

## Sharing and automation

The installable PWA registers a share target for text, URLs, and files on supported platforms. ShadowClaw handles shared content; registration does not automatically open a shared file in Scribus.

The initial configuration enables `vm_status`, `x11_list_windows`, `x11_wait_for_window`, `x11_screenshot`, `x11_interact`, `terminal_read`, and `terminal_send` and exposes WebMCP. Existing browser profiles retain their previously configured tools and may need these enabled manually.

### CLI and scripted automation mode

Scribus supports no-GUI splash Python scripting via `-g` (`--no-gui`) and `-py` (`--python-script`) in the VM terminal (note that Scripter still requires the running X11 `DISPLAY` already started by the kiosk):

```sh
scribus -g -py script.py doc.sla
scribus -g -py export_pdf.py -- doc.sla out.pdf
```

## Configuration and build

- [`shadow-claw.config.json`](shadow-claw.config.json) configures the kiosk, X11 tools, PWA identity, theme, persistent disk, and network policy.
- [`.well-known/recipes/scribus.recipe.json`](.well-known/recipes/scribus.recipe.json) declares the Alpine packages, entrypoint, and X11 health check.
- [`pages/main/index.html`](pages/main/index.html) is the fallback page and kiosk launch link.
- [`pages/main/MEMORY.md`](pages/main/MEMORY.md) provides concise workspace, tool, and CLI guidance for agents.
- [`pages/main/theme.css`](pages/main/theme.css) and [`pages/resources/`](pages/resources/) contain the theme, PWA assets, and site metadata.

With the ShadowClaw CLI installed, validate the recipe and build for GitHub Pages:

```bash
shadow-claw recipe validate ./.well-known/recipes/scribus.recipe.json
shadow-claw build --prod \
  --origin https://xt-ml.github.io/scribus/ \
  --base-path /scribus/
```

The default build output is `dist/public/`. Before deploying, verify that it includes both `service-worker.js` and `service-worker/share-target.js`; the share target requires the service worker. Deploy that directory to the `/scribus/` GitHub Pages site.
