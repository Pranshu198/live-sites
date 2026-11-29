/** Canvas-based non-destructive image editing pipeline. */

export interface Adjust {
  brightness: number;
  contrast: number;
  saturate: number;
  hue: number;
  blur: number;
  sepia: number;
  grayscale: number;
  invert: number;
  vignette: number;
  grain: number;
  sharpen: number;
  temp: number;
}

export const DEFAULT_ADJUST: Adjust = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  hue: 0,
  blur: 0,
  sepia: 0,
  grayscale: 0,
  invert: 0,
  vignette: 0,
  grain: 0,
  sharpen: 0,
  temp: 0,
};

export interface Transform {
  rotate: number;
  flipX: boolean;
  flipY: boolean;
  crop: { x: number; y: number; w: number; h: number } | null;
}

export const DEFAULT_TRANSFORM: Transform = {
  rotate: 0,
  flipX: false,
  flipY: false,
  crop: null,
};

export const cssFilter = (a: Adjust) =>
  [
    `brightness(${a.brightness}%)`,
    `contrast(${a.contrast}%)`,
    `saturate(${a.saturate}%)`,
    `hue-rotate(${a.hue}deg)`,
    a.blur ? `blur(${a.blur}px)` : '',
    a.sepia ? `sepia(${a.sepia}%)` : '',
    a.grayscale ? `grayscale(${a.grayscale}%)` : '',
    a.invert ? `invert(${a.invert}%)` : '',
  ]
    .filter(Boolean)
    .join(' ');

export interface Preset {
  name: string;
  adjust: Partial<Adjust>;
}

export const PRESETS: Preset[] = [
  { name: 'Original', adjust: {} },
  { name: 'Punch', adjust: { contrast: 122, saturate: 132, brightness: 103 } },
  { name: 'Noir', adjust: { grayscale: 100, contrast: 140, brightness: 96, vignette: 45 } },
  { name: 'Faded', adjust: { contrast: 86, saturate: 78, brightness: 108, sepia: 14 } },
  { name: 'Cinematic', adjust: { contrast: 118, saturate: 92, temp: -18, vignette: 38 } },
  { name: 'Golden', adjust: { temp: 34, saturate: 118, brightness: 105, contrast: 106 } },
  { name: 'Cyber', adjust: { hue: 178, saturate: 152, contrast: 122, temp: -22 } },
  { name: 'Vintage', adjust: { sepia: 42, contrast: 94, saturate: 84, grain: 22, vignette: 30 } },
  { name: 'Frost', adjust: { temp: -34, brightness: 108, saturate: 88, contrast: 106 } },
  { name: 'Dreamy', adjust: { blur: 1.2, brightness: 110, saturate: 112, contrast: 92 } },
  { name: 'Infrared', adjust: { invert: 100, hue: 180, saturate: 140 } },
  { name: 'Bleach', adjust: { saturate: 42, contrast: 132, brightness: 110 } },
];

/** Render the full pipeline to a canvas at native resolution. */
export function renderToCanvas(
  img: HTMLImageElement,
  adjust: Adjust,
  tf: Transform,
): HTMLCanvasElement {
  const src = tf.crop
    ? tf.crop
    : { x: 0, y: 0, w: img.naturalWidth, h: img.naturalHeight };

  const swap = tf.rotate === 90 || tf.rotate === 270;
  const outW = swap ? src.h : src.w;
  const outH = swap ? src.w : src.h;

  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(outW));
  c.height = Math.max(1, Math.round(outH));
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';

  ctx.save();
  ctx.translate(c.width / 2, c.height / 2);
  ctx.rotate((tf.rotate * Math.PI) / 180);
  ctx.scale(tf.flipX ? -1 : 1, tf.flipY ? -1 : 1);
  ctx.filter = cssFilter(adjust);
  ctx.drawImage(img, src.x, src.y, src.w, src.h, -src.w / 2, -src.h / 2, src.w, src.h);
  ctx.restore();

  // Temperature — warm/cool wash
  if (adjust.temp !== 0) {
    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    const t = adjust.temp / 100;
    ctx.fillStyle =
      t > 0
        ? `rgba(255, 168, 60, ${Math.abs(t) * 0.42})`
        : `rgba(60, 150, 255, ${Math.abs(t) * 0.42})`;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.restore();
  }

  // Sharpen — convolution on the composited pixels
  if (adjust.sharpen > 0) sharpen(ctx, c.width, c.height, adjust.sharpen / 100);

  // Vignette
  if (adjust.vignette > 0) {
    const g = ctx.createRadialGradient(
      c.width / 2, c.height / 2, Math.min(c.width, c.height) * 0.28,
      c.width / 2, c.height / 2, Math.max(c.width, c.height) * 0.75,
    );
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, `rgba(0,0,0,${adjust.vignette / 100})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);
  }

  // Film grain
  if (adjust.grain > 0) {
    const amount = adjust.grain / 100;
    const d = ctx.getImageData(0, 0, c.width, c.height);
    const px = d.data;
    for (let i = 0; i < px.length; i += 4) {
      const n = (Math.random() - 0.5) * 132 * amount;
      px[i] += n;
      px[i + 1] += n;
      px[i + 2] += n;
    }
    ctx.putImageData(d, 0, 0);
  }

  return c;
}

function sharpen(ctx: CanvasRenderingContext2D, w: number, h: number, amt: number) {
  const src = ctx.getImageData(0, 0, w, h);
  const out = ctx.createImageData(w, h);
  const s = src.data;
  const o = out.data;
  const c = 1 + 4 * amt;
  const e = -amt;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = (y * w + x) * 4;
      for (let k = 0; k < 3; k++) {
        const p = i + k;
        o[p] =
          s[p] * c +
          s[p - 4] * e +
          s[p + 4] * e +
          s[p - w * 4] * e +
          s[p + w * 4] * e;
      }
      o[i + 3] = s[i + 3];
    }
  }
  // copy border untouched
  for (let x = 0; x < w; x++) {
    for (const y of [0, h - 1]) {
      const i = (y * w + x) * 4;
      o[i] = s[i]; o[i + 1] = s[i + 1]; o[i + 2] = s[i + 2]; o[i + 3] = s[i + 3];
    }
  }
  for (let y = 0; y < h; y++) {
    for (const x of [0, w - 1]) {
      const i = (y * w + x) * 4;
      o[i] = s[i]; o[i + 1] = s[i + 1]; o[i + 2] = s[i + 2]; o[i + 3] = s[i + 3];
    }
  }
  ctx.putImageData(out, 0, 0);
}

export function canvasToBlob(c: HTMLCanvasElement, type = 'image/png', q = 0.95) {
  return new Promise<Blob>((res, rej) =>
    c.toBlob((b) => (b ? res(b) : rej(new Error('toBlob failed'))), type, q),
  );
}

export function download(blob: Blob, filename: string) {
  const u = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = u;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 4000);
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const i = new Image();
    i.crossOrigin = 'anonymous';
    i.onload = () => res(i);
    i.onerror = () => rej(new Error('Could not load image'));
    i.src = src;
  });
}
