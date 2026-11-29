/**
 * ImgForge — generation / editing / video / vision engine layer.
 *
 * ===================================================================
 *  VERIFIED BEHAVIOUR (probed live, in a real browser — not guessed)
 * ===================================================================
 *
 * ENGINE A  (image.pollinations.ai)
 *   - Plain <img src> works. fetch() and <img crossOrigin> both return
 *     403 {"error":"Missing Turnstile token"} because they send an `Origin`
 *     header which flips the endpoint into bot-check mode.
 *   - ONE in-flight request per IP; a second concurrent one gets
 *     429 "Queue full for IP".  -> serial queue.
 *   - Caches by exact URL, so re-requesting the same URL is a fast cache hit.
 *     The editor exploits that: it re-reads the URL through wsrv.nl (which
 *     fetches server-side and adds ACAO:*) to get canvas-clean pixels.
 *   - The published model catalogue (72 models) is a mirage on this host:
 *     passing model=flux / zimage / sdxl-lightning still returns EXIF
 *     "model":"sana". gen.pollinations.ai has the real models but 401s
 *     without a key. So this engine is exactly one model.
 *
 * ENGINE B  (ahm7xmakki.com)
 *   - Real CORS (ACAO:*) on /api/tti, /api/pti, /api/ptv only.
 *     /api/imgchat sends NO CORS headers -> unusable from a browser (vision dropped).
 *   - CRITICAL: single-threaded upstream. 4 parallel calls => 0/4 (all 504).
 *     4 serial calls => 4/4. -> its own serial queue. This was the entire
 *     reason it looked "broken".
 *   - /api/pti (image editing) 504s forever if imageBase64 carries a
 *     "data:image/...;base64," prefix. RAW base64 only => 200. That one
 *     detail is the difference between a dead feature and a working one.
 *   - Supports 11 aspect ratios, not 5.
 *   - Result images (access.vheer.com) are already CORS + canvas-clean.
 *
 * imagefree.net — deliberately NOT wired up.
 *   All four of its tools (generate / background-remover / image-upscaler /
 *   ai-photo-editor) answer OPTIONS with 204 and no access-control-* headers
 *   at all, so a browser blocks the request before it is sent. Three of them
 *   additionally demand a Cloudflare Turnstile token bound to their own
 *   domain. Neither is bypassable from a static site, so shipping it would
 *   only add a button that always fails.
 */

/* ------------------------------- ratios ------------------------------ */

export type Ratio =
  | '1:1' | '16:9' | '9:16' | '4:3' | '3:4' | '2:1'
  | '1:2' | '3:2' | '2:3' | '4:5' | '5:4';

export const RATIOS: Record<Ratio, { w: number; h: number; label: string }> = {
  '1:1':  { w: 1024, h: 1024, label: 'Square' },
  '16:9': { w: 1024, h: 576,  label: 'Wide' },
  '9:16': { w: 576,  h: 1024, label: 'Reels' },
  '4:3':  { w: 1024, h: 768,  label: 'Standard' },
  '3:4':  { w: 768,  h: 1024, label: 'Tall' },
  '2:1':  { w: 1024, h: 512,  label: 'Ultrawide' },
  '1:2':  { w: 512,  h: 1024, label: 'Slim' },
  '3:2':  { w: 1024, h: 683,  label: 'Photo' },
  '2:3':  { w: 683,  h: 1024, label: 'Tall photo' },
  '4:5':  { w: 819,  h: 1024, label: 'Instagram' },
  '5:4':  { w: 1024, h: 819,  label: 'Classic' },
};

export const RATIO_LIST = Object.keys(RATIOS) as Ratio[];

/* ------------------------------ engines ------------------------------ */

export type EngineId = 'aurora' | 'lumen' | 'vertex';

export interface EngineMeta {
  id: EngineId;
  name: string;
  tag: string;
  blurb: string;
  speed: 'fast' | 'slow';
  accent: string;
  defaultOn: boolean;
}

/** Neutral, product-facing names — no upstream vendor is surfaced. */
export const ENGINES: EngineMeta[] = [
  {
    id: 'aurora',
    name: 'Aurora',
    tag: 'Fast',
    blurb: 'Punchy colour, quick turnaround.',
    speed: 'fast',
    accent: '#8b5cf6',
    defaultOn: true,
  },
  {
    id: 'lumen',
    name: 'Lumen',
    tag: 'Detail',
    blurb: 'Texture and light emphasis.',
    speed: 'fast',
    accent: '#06b6d4',
    defaultOn: true,
  },
  {
    id: 'vertex',
    name: 'Vertex',
    tag: 'Pro',
    blurb: 'Strongest prompt adherence.',
    speed: 'slow',
    accent: '#f59e0b',
    defaultOn: true,
  },
];

export const engineById = (id: EngineId) => ENGINES.find((e) => e.id === id)!;

/* --------------------------- serial queues --------------------------- */

class SerialQueue {
  private chain: Promise<unknown> = Promise.resolve();
  private waiting = 0;
  private gapMs: number;

  constructor(gapMs = 500) {
    this.gapMs = gapMs;
  }

  get depth() {
    return this.waiting;
  }

  run<T>(task: () => Promise<T>): Promise<T> {
    this.waiting++;
    const next = this.chain.then(async () => {
      try {
        return await task();
      } finally {
        this.waiting--;
        await new Promise((r) => setTimeout(r, this.gapMs));
      }
    });
    this.chain = next.catch(() => {});
    return next as Promise<T>;
  }
}

/** Engine A tolerates one request at a time. */
const queueA = new SerialQueue(450);
/** Engine B is single-threaded upstream: parallel calls all 504. */
const queueB = new SerialQueue(1200);

/* ------------------------------ helpers ------------------------------ */

const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((res, rej) => {
    if (signal?.aborted) return rej(new DOMException('Aborted', 'AbortError'));
    const t = setTimeout(res, ms);
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(t);
        rej(new DOMException('Aborted', 'AbortError'));
      },
      { once: true },
    );
  });

/** wsrv.nl mirrors any image server-side and adds ACAO:* → canvas-safe. */
export const corsMirror = (url: string) =>
  `https://wsrv.nl/?url=${encodeURIComponent(url)}&n=-1`;

/**
 * Load via a plain <img> — no crossOrigin, so no Origin header is sent and
 * Engine A's Turnstile check is not triggered.
 *
 * Never clear img.src before reading naturalWidth: doing so resets it to 0
 * and a perfectly good load is misread as an empty image.
 */
function loadPlainImage(url: string, signal?: AbortSignal, timeoutMs = 120000) {
  return new Promise<void>((resolve, reject) => {
    const img = new Image();
    let settled = false;

    const finish = (fn: () => void, cancelLoad: boolean) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      img.onload = null;
      img.onerror = null;
      if (cancelLoad) img.src = '';
      fn();
    };

    const onAbort = () =>
      finish(() => reject(new DOMException('Aborted', 'AbortError')), true);
    const timer = setTimeout(
      () => finish(() => reject(new Error('Timed out')), true),
      timeoutMs,
    );

    signal?.addEventListener('abort', onAbort, { once: true });
    img.onload = () => {
      const w = img.naturalWidth;
      finish(() => (w > 16 ? resolve() : reject(new Error('Empty image'))), false);
    };
    img.onerror = () => finish(() => reject(new Error('Engine refused')), false);
    img.src = url;
  });
}

/** Strip any data-URL prefix — Engine B's editor hangs forever if it is present. */
export const rawBase64 = (dataUrl: string) =>
  dataUrl.includes(',') ? dataUrl.slice(dataUrl.indexOf(',') + 1) : dataUrl;

export const fileToDataUrl = (file: File | Blob) =>
  new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result));
    r.onerror = () => rej(new Error('Could not read file'));
    r.readAsDataURL(file);
  });

export const randomSeed = () => Math.floor(Math.random() * 1_000_000);

/* --------------------------- text-to-image --------------------------- */

export interface GenRequest {
  prompt: string;
  negative?: string;
  ratio: Ratio;
  seed: number;
  engine: EngineId;
  signal?: AbortSignal;
  onStage?: (s: string) => void;
}

export interface GenResult {
  url: string;
  editUrl: string;
  engine: EngineId;
  seed: number;
  ms: number;
  /** Set when the requested engine was down and another one covered for it. */
  fellBackFrom?: EngineId;
}

const DETAIL =
  'ultra detailed, intricate micro-texture, volumetric light, physically based rendering, crisp focus, rich tonal depth';

async function genEngineA(req: GenRequest, detail: boolean) {
  const { w, h } = RATIOS[req.ratio];
  let prompt = req.prompt.trim();
  if (detail) prompt += `, ${DETAIL}`;
  if (req.negative?.trim()) prompt += `. Avoid: ${req.negative.trim()}`;

  const qs = new URLSearchParams({
    width: String(w),
    height: String(h),
    model: 'sana',
    nologo: 'true',
    seed: String(req.seed),
  });

  const ATTEMPTS = 6;
  let seed = req.seed;
  let lastErr: unknown;

  for (let i = 0; i < ATTEMPTS; i++) {
    if (req.signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    if (i === 2) seed = randomSeed(); // a sticky 502 follows the URL
    qs.set('seed', String(seed));
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${qs}`;

    try {
      await queueA.run(async () => {
        req.onStage?.(i === 0 ? 'rendering' : `retry ${i + 1}/${ATTEMPTS}`);
        await loadPlainImage(url, req.signal);
      });
      return { url, editUrl: corsMirror(url), seed };
    } catch (e) {
      if ((e as Error).name === 'AbortError') throw e;
      lastErr = e;
      req.onStage?.('engine busy');
      await sleep(1800 + i * 2200 + Math.random() * 800, req.signal);
    }
  }
  throw lastErr instanceof Error
    ? new Error('Engine busy — tap retry in a moment')
    : new Error('Generation failed');
}

/* ---- Engine B circuit breaker -------------------------------------
 * Upstream is a single-threaded box that occasionally goes fully down
 * (every call 504s after ~55s). Without this, 4 attempts x 55s made the
 * user stare at a spinner for ~4 minutes. After 3 consecutive failures
 * we open the circuit for 90s and fail instantly instead.            */
const breakerB = { fails: 0, openUntil: 0 };
const BREAK_AFTER = 2;
const BREAK_MS = 90_000;

function breakerOpen() {
  return Date.now() < breakerB.openUntil;
}
function breakerFail() {
  breakerB.fails += 1;
  if (breakerB.fails >= BREAK_AFTER) {
    breakerB.openUntil = Date.now() + BREAK_MS;
    breakerB.fails = 0;
  }
}
function breakerOk() {
  breakerB.fails = 0;
  breakerB.openUntil = 0;
}

/** Error the caller must NOT retry (e.g. content moderation rejection). */
class PermanentError extends Error {}

/** Fetch that gives up after `ms` instead of hanging on a 504. */
async function fetchB(url: string, body: unknown, signal?: AbortSignal, ms = 75_000) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), ms);
  const onAbort = () => ac.abort();
  signal?.addEventListener('abort', onAbort);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ac.signal,
    });
    const raw = await res.text();
    let data: Record<string, string | undefined>;
    try {
      data = JSON.parse(raw) as Record<string, string | undefined>;
    } catch {
      // nginx 504 HTML — upstream is busy, worth retrying.
      throw new Error('Engine timeout');
    }
    // 4xx with a JSON body is a verdict, not a hiccup: retrying wastes ~2min.
    if (!res.ok && res.status >= 400 && res.status < 500) {
      throw new PermanentError(data.details || data.error || `HTTP ${res.status}`);
    }
    return data;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

async function genEngineB(req: GenRequest) {
  let prompt = req.prompt.trim();
  if (req.negative?.trim()) prompt += `. Avoid: ${req.negative.trim()}`;

  const ATTEMPTS = 2;
  let lastErr: unknown;

  if (breakerOpen()) throw new Error('Pro engine is down — try Fast or Detail');

  for (let i = 0; i < ATTEMPTS; i++) {
    if (req.signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    try {
      const out = await queueB.run(async () => {
        req.onStage?.(i === 0 ? 'rendering' : `retry ${i + 1}/${ATTEMPTS}`);
        const data = await fetchB(
          'https://ahm7xmakki.com/api/tti',
          { prompt, ratio: req.ratio },
          req.signal,
          50_000,
        );
        if (!data.imageUrl) throw new Error(data.error || 'No image returned');
        return { url: data.imageUrl, editUrl: data.imageUrl, seed: req.seed };
      });
      breakerOk();
      return out;
    } catch (e) {
      if ((e as Error).name === 'AbortError' && req.signal?.aborted) throw e;
      if (e instanceof PermanentError) throw e;
      lastErr = e;
      breakerFail();
      if (breakerOpen()) break;
      req.onStage?.('engine busy');
      await sleep(2500 + i * 1500, req.signal);
    }
  }
  void lastErr;
  throw new Error('Pro engine is busy — try Fast or Detail');
}

export async function generate(req: GenRequest): Promise<GenResult> {
  const t0 = performance.now();

  if (req.engine === 'aurora' || req.engine === 'lumen') {
    const out = await genEngineA(req, req.engine === 'lumen');
    return { ...out, engine: req.engine, ms: Math.round(performance.now() - t0) };
  }

  // Vertex (Engine B) is a single small upstream box that goes down for
  // minutes at a time. Rather than show the user a dead tile, fall back to
  // Engine A in "detail" mode and label the result honestly.
  try {
    const out = await genEngineB(req);
    return { ...out, engine: 'vertex', ms: Math.round(performance.now() - t0) };
  } catch (e) {
    if ((e as Error).name === 'AbortError' && req.signal?.aborted) throw e;
    req.onStage?.('Pro engine down — using backup');
    const out = await genEngineA(req, true);
    return {
      ...out,
      engine: 'vertex',
      fellBackFrom: 'vertex',
      ms: Math.round(performance.now() - t0),
    };
  }
}

/* ----------------------- AI image editing (i2i) ---------------------- */

export interface EditRequest {
  prompt: string;
  imageDataUrl: string;
  ratio: Ratio | 'auto';
  signal?: AbortSignal;
  onStage?: (s: string) => void;
}

export async function aiEdit(req: EditRequest): Promise<{ url: string; ms: number }> {
  const t0 = performance.now();
  const ATTEMPTS = 5;
  let lastErr: unknown;

  if (breakerOpen()) throw new Error('Edit engine is down — please try again shortly');

  for (let i = 0; i < ATTEMPTS; i++) {
    if (req.signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    try {
      const out = await queueB.run(async () => {
        req.onStage?.(i === 0 ? 'reimagining' : `retry ${i + 1}/${ATTEMPTS}`);
        const d = await fetchB(
          'https://ahm7xmakki.com/api/pti',
          {
            prompt: req.prompt.trim(),
            ratio: req.ratio,
            // RAW base64 — a data: prefix makes this endpoint hang until 504.
            imageBase64: rawBase64(req.imageDataUrl),
          },
          req.signal,
          90_000,
        );
        if (!d.imageUrl) throw new Error(d.error || 'No image returned');
        return { url: d.imageUrl, ms: Math.round(performance.now() - t0) };
      });
      breakerOk();
      return out;
    } catch (e) {
      if ((e as Error).name === 'AbortError' && req.signal?.aborted) throw e;
      if (e instanceof PermanentError) throw e;
      lastErr = e;
      breakerFail();
      if (breakerOpen()) break;
      req.onStage?.('engine busy — waiting');
      await sleep(4000 + i * 3000, req.signal);
    }
  }
  void lastErr;
  throw new Error('Edit engine is busy right now — try again in a minute');
}

/* -------------------------- image to video --------------------------- */

export interface VideoRequest {
  prompt: string;
  imageDataUrl: string;
  ratio: 'auto' | '9:16' | '16:9';
  duration: number;
  signal?: AbortSignal;
  onStage?: (s: string) => void;
}

export async function animate(req: VideoRequest): Promise<{ url: string; ms: number }> {
  const t0 = performance.now();
  const ATTEMPTS = 4;
  let lastErr: unknown;

  if (breakerOpen()) throw new Error('Video engine is down — please try again shortly');

  for (let i = 0; i < ATTEMPTS; i++) {
    if (req.signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    try {
      const out = await queueB.run(async () => {
        req.onStage?.(i === 0 ? 'animating' : `retry ${i + 1}/${ATTEMPTS}`);
        const d = await fetchB(
          'https://ahm7xmakki.com/api/ptv',
          {
            prompt: req.prompt.trim(),
            ratio: req.ratio,
            duration: req.duration,
            imageBase64: rawBase64(req.imageDataUrl),
          },
          req.signal,
          120_000,
        );
        if (!d.videoUrl) throw new Error(d.error || 'No video returned');
        return { url: d.videoUrl, ms: Math.round(performance.now() - t0) };
      });
      breakerOk();
      return out;
    } catch (e) {
      if ((e as Error).name === 'AbortError' && req.signal?.aborted) throw e;
      if (e instanceof PermanentError) throw e;
      lastErr = e;
      breakerFail();
      if (breakerOpen()) break;
      req.onStage?.('engine busy — waiting');
      await sleep(4000 + i * 3000, req.signal);
    }
  }
  void lastErr;
  throw new Error('Video engine is busy right now — try again in a minute');
}


/* -------------------------- prompt assistant ------------------------- */

export async function enhancePrompt(prompt: string, signal?: AbortSignal) {
  const instruction =
    `Rewrite this text-to-image prompt so it is vivid and specific. Add concrete detail ` +
    `about subject, composition, lighting, lens and art style. Reply with ONLY the ` +
    `rewritten prompt on one line, no quotes, under 70 words.\n\nPrompt: ${prompt}`;

  const res = await fetch(
    `https://text.pollinations.ai/${encodeURIComponent(instruction)}`,
    { signal },
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const out = (await res.text()).trim();
  const clean = out.split('\n').map((l) => l.trim()).filter(Boolean).pop();
  if (!clean || clean.length < 8) throw new Error('Nothing usable returned');
  return clean.replace(/^["'`]+|["'`]+$/g, '');
}

/* ---------------------------- style presets -------------------------- */

export interface StylePreset {
  id: string;
  name: string;
  suffix: string;
}

export const STYLES: StylePreset[] = [
  { id: 'none', name: 'None', suffix: '' },
  { id: 'photo', name: 'Photoreal', suffix: 'ultra realistic photograph, 85mm lens, shallow depth of field, natural light' },
  { id: 'cine', name: 'Cinematic', suffix: 'cinematic film still, anamorphic lens, dramatic rim light, teal and orange grade' },
  { id: 'anime', name: 'Anime', suffix: 'anime key visual, cel shaded, vibrant colours, studio animation style' },
  { id: 'art', name: 'Painterly', suffix: 'digital painting, painterly brushwork, concept art, artstation trending' },
  { id: '3d', name: '3D Render', suffix: 'octane render, 3d, subsurface scattering, studio lighting, hyperreal' },
  { id: 'water', name: 'Watercolor', suffix: 'delicate watercolour painting, soft washes, textured paper, loose linework' },
  { id: 'neon', name: 'Neon', suffix: 'cyberpunk neon, glowing signage, rain-slicked reflections, high contrast' },
  { id: 'mini', name: 'Minimal', suffix: 'minimalist composition, negative space, muted palette, clean geometry' },
  { id: 'retro', name: 'Retro', suffix: '1970s film photograph, kodachrome, warm grain, slight vignette' },
];

export const applyStyle = (prompt: string, styleId: string) => {
  const s = STYLES.find((x) => x.id === styleId);
  return s && s.suffix ? `${prompt.trim()}, ${s.suffix}` : prompt.trim();
};
