import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Download, RotateCw, FlipHorizontal, FlipVertical, Crop, Undo2, Redo2,
  Upload, Sliders, Palette, Eye, RefreshCw, Check, XCircle, ImageOff,
} from 'lucide-react';
import clsx from 'clsx';
import {
  DEFAULT_ADJUST, DEFAULT_TRANSFORM, PRESETS, cssFilter, renderToCanvas,
  canvasToBlob, download, loadImage, type Adjust, type Transform,
} from '../lib/editor';
import { Button, Slider, Chip, Spinner, Toast } from './ui';

interface Snap { adjust: Adjust; tf: Transform }

export default function Editor({
  initialUrl, label, onClear,
}: { initialUrl: string | null; label: string; onClear: () => void }) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [adjust, setAdjust] = useState<Adjust>({ ...DEFAULT_ADJUST });
  const [tf, setTf] = useState<Transform>({ ...DEFAULT_TRANSFORM });
  const [tab, setTab] = useState<'presets' | 'adjust' | 'transform'>('presets');
  const [preview, setPreview] = useState(false);
  const [cropping, setCropping] = useState(false);
  const [cropRect, setCropRect] = useState({ x: 0.08, y: 0.08, w: 0.84, h: 0.84 });
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [format, setFormat] = useState<'png' | 'jpeg' | 'webp'>('png');

  const [past, setPast] = useState<Snap[]>([]);
  const [future, setFuture] = useState<Snap[]>([]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<{ mode: string; sx: number; sy: number; orig: typeof cropRect } | null>(null);

  const flash = useCallback((m: string) => {
    setToast(m); setTimeout(() => setToast(null), 2400);
  }, []);

  /* ---------- load source ---------- */
  useEffect(() => {
    if (!initialUrl) return;
    setLoading(true); setLoadErr(null);
    loadImage(initialUrl)
      .then((i) => {
        setImg(i);
        setAdjust({ ...DEFAULT_ADJUST });
        setTf({ ...DEFAULT_TRANSFORM });
        setPast([]); setFuture([]);
      })
      .catch(() => setLoadErr('That image could not be loaded for editing (blocked by its host).'))
      .finally(() => setLoading(false));
  }, [initialUrl]);

  const pushHistory = useCallback(() => {
    setPast((p) => [...p.slice(-24), { adjust: { ...adjust }, tf: { ...tf } }]);
    setFuture([]);
  }, [adjust, tf]);

  const undo = () => {
    setPast((p) => {
      if (!p.length) return p;
      const prev = p[p.length - 1];
      setFuture((f) => [{ adjust, tf }, ...f]);
      setAdjust(prev.adjust); setTf(prev.tf);
      return p.slice(0, -1);
    });
  };
  const redo = () => {
    setFuture((f) => {
      if (!f.length) return f;
      const nx = f[0];
      setPast((p) => [...p, { adjust, tf }]);
      setAdjust(nx.adjust); setTf(nx.tf);
      return f.slice(1);
    });
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      if (e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      if (e.key === 'z' && e.shiftKey) { e.preventDefault(); redo(); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  /* ---------- live canvas render ---------- */
  useEffect(() => {
    if (!img || !canvasRef.current) return;
    const eff = preview ? DEFAULT_ADJUST : adjust;
    const efftf = preview ? { ...tf, crop: null } : tf;
    const out = renderToCanvas(img, eff, efftf);
    const c = canvasRef.current;
    c.width = out.width; c.height = out.height;
    c.getContext('2d')!.drawImage(out, 0, 0);
  }, [img, adjust, tf, preview]);

  /* ---------- crop drag ---------- */
  const onPointerDown = (mode: string) => (e: React.PointerEvent) => {
    e.preventDefault(); e.stopPropagation();
    (e.target as Element).setPointerCapture?.(e.pointerId);
    dragRef.current = { mode, sx: e.clientX, sy: e.clientY, orig: { ...cropRect } };
  };

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const d = dragRef.current;
      const stage = stageRef.current;
      if (!d || !stage) return;
      const r = stage.getBoundingClientRect();
      const dx = (e.clientX - d.sx) / r.width;
      const dy = (e.clientY - d.sy) / r.height;
      const o = d.orig;
      const cl = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
      let n = { ...o };
      const MIN = 0.06;
      if (d.mode === 'move') {
        n.x = cl(o.x + dx, 0, 1 - o.w);
        n.y = cl(o.y + dy, 0, 1 - o.h);
      } else {
        if (d.mode.includes('w')) { const nx = cl(o.x + dx, 0, o.x + o.w - MIN); n.w = o.w + (o.x - nx); n.x = nx; }
        if (d.mode.includes('e')) { n.w = cl(o.w + dx, MIN, 1 - o.x); }
        if (d.mode.includes('n')) { const ny = cl(o.y + dy, 0, o.y + o.h - MIN); n.h = o.h + (o.y - ny); n.y = ny; }
        if (d.mode.includes('s')) { n.h = cl(o.h + dy, MIN, 1 - o.y); }
      }
      setCropRect(n);
    };
    const up = () => { dragRef.current = null; };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
  }, []);

  const applyCrop = () => {
    if (!img) return;
    pushHistory();
    const base = tf.crop ?? { x: 0, y: 0, w: img.naturalWidth, h: img.naturalHeight };
    setTf({
      ...tf,
      crop: {
        x: base.x + cropRect.x * base.w,
        y: base.y + cropRect.y * base.h,
        w: cropRect.w * base.w,
        h: cropRect.h * base.h,
      },
    });
    setCropping(false);
    setCropRect({ x: 0.08, y: 0.08, w: 0.84, h: 0.84 });
    flash('Cropped');
  };

  const upload = (f: File) => {
    setLoading(true); setLoadErr(null);
    const url = URL.createObjectURL(f);
    loadImage(url)
      .then((i) => {
        setImg(i); setAdjust({ ...DEFAULT_ADJUST }); setTf({ ...DEFAULT_TRANSFORM });
        setPast([]); setFuture([]); flash('Image loaded');
      })
      .catch(() => setLoadErr('Could not read that file.'))
      .finally(() => setLoading(false));
  };

  const save = async () => {
    if (!img) return;
    setBusy(true);
    try {
      const c = renderToCanvas(img, adjust, tf);
      const mime = `image/${format}`;
      const blob = await canvasToBlob(c, mime, 0.95);
      download(blob, `imgforge-edit-${Date.now()}.${format}`);
      flash(`Saved ${c.width}×${c.height} ${format.toUpperCase()}`);
    } catch {
      flash('Export failed');
    } finally { setBusy(false); }
  };

  const resetAll = () => { pushHistory(); setAdjust({ ...DEFAULT_ADJUST }); setTf({ ...DEFAULT_TRANSFORM }); flash('Reset'); };

  const set = <K extends keyof Adjust>(k: K) => (v: number) => setAdjust((a) => ({ ...a, [k]: v }));

  /* ---------- empty state ---------- */
  if (!img && !loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) upload(f); }}
          className="glass rounded-2xl p-14 border-dashed border-2 border-white/12 hover:border-brand-400/45 transition-colors cursor-pointer"
          onClick={() => fileRef.current?.click()}
        >
          <Upload size={44} className="mx-auto text-white/22 mb-4 floaty" />
          <p className="font-semibold text-[15px] mb-1.5">Drop an image, or click to browse</p>
          <p className="text-[13px] text-white/40">
            Or generate one first and hit <span className="text-brand-400">Edit</span> on any tile.
          </p>
          {loadErr && <p className="text-[12px] text-rose-300 mt-4">{loadErr}</p>}
        </div>
        <input ref={fileRef} type="file" accept="image/*" hidden
          onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
      </div>
    );
  }

  return (
    <div className="max-w-[1500px] mx-auto px-4 sm:px-6 pb-24">
      <div className="grid lg:grid-cols-[1fr_320px] gap-5">
        {/* stage */}
        <div className="glass rounded-2xl p-3 sm:p-4">
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <Button size="sm" variant="ghost" onClick={undo} disabled={!past.length} title="Undo (⌘Z)"><Undo2 size={14} /></Button>
              <Button size="sm" variant="ghost" onClick={redo} disabled={!future.length} title="Redo (⇧⌘Z)"><Redo2 size={14} /></Button>
              <div className="w-px h-5 bg-white/10 mx-1" />
              <Button size="sm" variant={cropping ? 'primary' : 'ghost'} onClick={() => setCropping((c) => !c)} title="Crop"><Crop size={14} /></Button>
              <Button size="sm" variant="ghost" title="Rotate 90°"
                onClick={() => { pushHistory(); setTf((t) => ({ ...t, rotate: (t.rotate + 90) % 360 })); }}>
                <RotateCw size={14} />
              </Button>
              <Button size="sm" variant="ghost" title="Flip horizontal"
                onClick={() => { pushHistory(); setTf((t) => ({ ...t, flipX: !t.flipX })); }}>
                <FlipHorizontal size={14} />
              </Button>
              <Button size="sm" variant="ghost" title="Flip vertical"
                onClick={() => { pushHistory(); setTf((t) => ({ ...t, flipY: !t.flipY })); }}>
                <FlipVertical size={14} />
              </Button>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onMouseDown={() => setPreview(true)} onMouseUp={() => setPreview(false)}
                onMouseLeave={() => setPreview(false)}
                onTouchStart={() => setPreview(true)} onTouchEnd={() => setPreview(false)}
                className="px-3 py-1.5 rounded-lg text-xs glass-soft text-white/70 hover:text-white cursor-pointer flex items-center gap-1.5 select-none"
                title="Hold to see the original"
              >
                <Eye size={13} /> Before
              </button>
              <Button size="sm" variant="ghost" onClick={resetAll} title="Reset all"><RefreshCw size={13} /></Button>
              <Button size="sm" variant="ghost" onClick={() => { setImg(null); onClear(); }} title="Close image"><ImageOff size={13} /></Button>
            </div>
          </div>

          <div className="relative checker rounded-xl overflow-hidden flex items-center justify-center min-h-[320px]">
            {loading && <div className="absolute inset-0 flex items-center justify-center"><Spinner size={26} /></div>}
            <div ref={stageRef} className="relative max-w-full">
              <canvas ref={canvasRef} className="max-w-full max-h-[62vh] block object-contain" />
              {cropping && (
                <>
                  <div className="absolute inset-0 bg-black/55 pointer-events-none" />
                  <div
                    className="absolute border-2 border-white/90 cursor-move"
                    style={{
                      left: `${cropRect.x * 100}%`, top: `${cropRect.y * 100}%`,
                      width: `${cropRect.w * 100}%`, height: `${cropRect.h * 100}%`,
                      boxShadow: '0 0 0 9999px rgba(0,0,0,0.42)',
                    }}
                    onPointerDown={onPointerDown('move')}
                  >
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="border border-white/22" />
                      ))}
                    </div>
                    {(['nw', 'ne', 'sw', 'se'] as const).map((h) => (
                      <div key={h}
                        onPointerDown={onPointerDown(h)}
                        className="absolute w-4 h-4 bg-white rounded-sm shadow-lg"
                        style={{
                          cursor: `${h}-resize`,
                          left: h.includes('w') ? -8 : undefined,
                          right: h.includes('e') ? -8 : undefined,
                          top: h.includes('n') ? -8 : undefined,
                          bottom: h.includes('s') ? -8 : undefined,
                        }}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {cropping && (
            <div className="flex gap-2 mt-3 justify-center">
              <Button size="sm" onClick={applyCrop}><Check size={13} /> Apply crop</Button>
              <Button size="sm" variant="ghost" onClick={() => setCropping(false)}><XCircle size={13} /> Cancel</Button>
            </div>
          )}

          <div className="flex items-center justify-between mt-3 text-[10.5px] text-white/30 font-mono">
            <span>{label}</span>
            {canvasRef.current && <span>{canvasRef.current.width} × {canvasRef.current.height}</span>}
          </div>
        </div>

        {/* controls */}
        <div className="glass rounded-2xl p-4 h-fit lg:sticky lg:top-4">
          <div className="flex gap-1 mb-4 p-1 bg-black/25 rounded-xl">
            {([['presets', Palette], ['adjust', Sliders], ['transform', Crop]] as const).map(([t, I]) => (
              <button key={t} onClick={() => setTab(t)}
                className={clsx(
                  'flex-1 py-2 rounded-lg text-[11.5px] font-semibold capitalize transition-all cursor-pointer flex items-center justify-center gap-1.5',
                  tab === t ? 'bg-white/12 text-white shadow' : 'text-white/45 hover:text-white/80',
                )}>
                <I size={12} /> {t}
              </button>
            ))}
          </div>

          {tab === 'presets' && (
            <div className="grid grid-cols-3 gap-2">
              {PRESETS.map((p) => (
                <button key={p.name}
                  onClick={() => { pushHistory(); setAdjust({ ...DEFAULT_ADJUST, ...p.adjust }); }}
                  className="group cursor-pointer active:scale-95 transition-transform">
                  <div className="aspect-square rounded-lg overflow-hidden border border-white/10 group-hover:border-brand-400/55 transition-colors mb-1">
                    {img && (
                      <img src={img.src} alt="" className="w-full h-full object-cover"
                        style={{ filter: cssFilter({ ...DEFAULT_ADJUST, ...p.adjust }) }} />
                    )}
                  </div>
                  <span className="text-[9.5px] text-white/50 group-hover:text-white transition-colors">{p.name}</span>
                </button>
              ))}
            </div>
          )}

          {tab === 'adjust' && (
            <div className="space-y-3.5">
              <Slider label="Brightness" value={adjust.brightness} min={20} max={200} onChange={set('brightness')} unit="%" def={100} />
              <Slider label="Contrast" value={adjust.contrast} min={20} max={220} onChange={set('contrast')} unit="%" def={100} />
              <Slider label="Saturation" value={adjust.saturate} min={0} max={280} onChange={set('saturate')} unit="%" def={100} />
              <Slider label="Temperature" value={adjust.temp} min={-100} max={100} onChange={set('temp')} def={0} />
              <Slider label="Hue" value={adjust.hue} min={0} max={360} onChange={set('hue')} unit="°" def={0} />
              <div className="border-t border-white/8 pt-3.5 space-y-3.5">
                <Slider label="Sharpen" value={adjust.sharpen} min={0} max={100} onChange={set('sharpen')} def={0} />
                <Slider label="Blur" value={adjust.blur} min={0} max={14} step={0.2} onChange={set('blur')} unit="px" def={0} />
                <Slider label="Vignette" value={adjust.vignette} min={0} max={100} onChange={set('vignette')} def={0} />
                <Slider label="Film grain" value={adjust.grain} min={0} max={100} onChange={set('grain')} def={0} />
              </div>
              <div className="border-t border-white/8 pt-3.5 space-y-3.5">
                <Slider label="Sepia" value={adjust.sepia} min={0} max={100} onChange={set('sepia')} unit="%" def={0} />
                <Slider label="Grayscale" value={adjust.grayscale} min={0} max={100} onChange={set('grayscale')} unit="%" def={0} />
                <Slider label="Invert" value={adjust.invert} min={0} max={100} onChange={set('invert')} unit="%" def={0} />
              </div>
            </div>
          )}

          {tab === 'transform' && (
            <div className="space-y-4">
              <div>
                <p className="text-[11px] text-white/45 mb-2 font-semibold uppercase tracking-wider">Rotate</p>
                <div className="flex gap-2 flex-wrap">
                  {[0, 90, 180, 270].map((r) => (
                    <Chip key={r} active={tf.rotate === r} onClick={() => { pushHistory(); setTf((t) => ({ ...t, rotate: r })); }}>{r}°</Chip>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[11px] text-white/45 mb-2 font-semibold uppercase tracking-wider">Flip</p>
                <div className="flex gap-2">
                  <Chip active={tf.flipX} onClick={() => { pushHistory(); setTf((t) => ({ ...t, flipX: !t.flipX })); }}>Horizontal</Chip>
                  <Chip active={tf.flipY} onClick={() => { pushHistory(); setTf((t) => ({ ...t, flipY: !t.flipY })); }}>Vertical</Chip>
                </div>
              </div>
              <div>
                <p className="text-[11px] text-white/45 mb-2 font-semibold uppercase tracking-wider">Crop</p>
                {tf.crop ? (
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-white/50 font-mono">
                      {Math.round(tf.crop.w)}×{Math.round(tf.crop.h)}
                    </span>
                    <Button size="sm" variant="ghost" onClick={() => { pushHistory(); setTf((t) => ({ ...t, crop: null })); }}>
                      Clear
                    </Button>
                  </div>
                ) : (
                  <Button size="sm" variant="soft" onClick={() => setCropping(true)}><Crop size={12} /> Start cropping</Button>
                )}
              </div>
            </div>
          )}

          <div className="border-t border-white/8 mt-5 pt-4 space-y-2.5">
            <div className="flex gap-1.5">
              {(['png', 'jpeg', 'webp'] as const).map((f) => (
                <Chip key={f} active={format === f} onClick={() => setFormat(f)}>{f.toUpperCase()}</Chip>
              ))}
            </div>
            <Button className="w-full" onClick={save} disabled={busy}>
              {busy ? <Spinner size={14} /> : <Download size={15} />} Export full resolution
            </Button>
            <button onClick={() => fileRef.current?.click()}
              className="w-full text-[11.5px] text-white/40 hover:text-white/80 cursor-pointer py-1.5">
              or upload a different image
            </button>
            <input ref={fileRef} type="file" accept="image/*" hidden
              onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
          </div>
        </div>
      </div>
      <Toast msg={toast} />
    </div>
  );
}
