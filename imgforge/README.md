# 🔥 ImgForge

**One prompt. Every model.** A free, no-signup AI image generator that fires a single
prompt at several engines at once, shows the results side by side, and lets you polish
the winner in a full non-destructive editor — all in the browser, no API keys, no backend.

**Live:** https://jackbhai.github.io/imgforge/

---

## What it does

- **Multi-model comparison** — one prompt → 1-4 variants per model, laid out in a grid so
  you can pick the best interpretation instead of re-rolling blindly.
- **Independent fallback** — every tile succeeds or fails on its own and has a Retry
  button; one dead provider never blocks the rest of the run.
- **AI prompt enhancer** — rewrites a rough idea into a detailed prompt.
- **Full image editor** — crop with a draggable rule-of-thirds overlay, rotate, flip,
  12 presets, and 12 adjustments including canvas-level sharpen, vignette and film grain.
- **Full-resolution export** to PNG / JPEG / WebP, with undo–redo history.
- Aspect ratios, negative prompts, per-tile seeds, favourites, and prompt reuse.

## Tech stack

React 19 · Vite 8 · TypeScript 6 · Tailwind CSS v4 · Zustand · lucide-react
· GitHub Actions → GitHub Pages.

## Engines

| Model | Vendor | Notes |
|---|---|---|
| Sana Turbo | Pollinations | Fast (~3-8s). Default. |
| Sana Detail | Pollinations | Same engine, prompt-enriched for texture and light. |
| Flux Dev | AHM7 x Makki | Different architecture, strongest prompt adherence. Slow (1-4 min), off by default. |
| Z-Image-Turbo | imagefree.net | Opt-in, needs a CORS proxy (see below). |

---

## Engineering notes

Everything below was found by probing the live services in a real browser, and each one
changed the design.

**Pollinations rejects `fetch()` but allows `<img>`.**
`fetch()` and `<img crossOrigin="anonymous">` both return
`403 {"error":"Missing Turnstile token"}`, because both send an `Origin` request header
which flips the endpoint into bot-check mode. A plain `<img src>` sends no `Origin` and
loads fine. So generation resolves by loading an ordinary `<img>` and waiting for its
`onload`.

**...but a plain `<img>` is canvas-tainted.** Reading pixels for the editor's sharpen and
grain filters would throw a `SecurityError`. Pollinations caches responses by exact URL, so
the editor re-requests the *same* URL through [wsrv.nl](https://wsrv.nl), an image CDN that
fetches server-side and replies with `Access-Control-Allow-Origin: *`. That returns the
identical picture from cache (~0.5s) and the pixels are canvas-clean. Each variant
therefore carries two URLs: `url` for display and `editUrl` for the canvas.

**Pollinations allows only one in-flight request per IP** — a second concurrent request
returns `429 Queue full for IP`. All Pollinations work goes through a serial queue with a
500 ms gap, so a 4-variant run streams in one tile at a time instead of failing three.

**AHM7's nginx times out before flux_dev finishes.** The upstream needs 60-240s but the
gateway gives up at ~60s, so intermittent 502/504 is normal; requests are retried up to 3×.
Its result images (`access.vheer.com`) are already CORS-clean and need no mirror.

**imagefree.net sends no CORS headers at all**, so a browser on a static host cannot call
it — and every free public proxy tested (corsproxy.io, allorigins, codetabs, thingproxy,
cors.eu.org) was rate-limited, 403, or down. It is therefore opt-in: add your own proxy
under Settings (use `{url}` as the placeholder) and the model switches on.

**A subtle bug worth recording:** the image loader originally cleared `img.src` inside its
cleanup routine *before* reading `naturalWidth`. Clearing the source resets `naturalWidth`
to 0, so every successful load was misread as an empty image and retried until it gave up —
tiles sat on "waiting for a slot" forever while the network showed `200 image/jpeg`. The
fix is to read the dimension first and only reset `src` when genuinely cancelling.

## Local development

```bash
npm install
npm run dev
```

Build for Pages (sets the `/imgforge/` base path):

```bash
GHP_BASE=/imgforge/ npm run build
```

Deployment is automatic: pushing to `main` triggers `.github/workflows/deploy.yml`.

## Licence

MIT
