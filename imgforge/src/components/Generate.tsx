import { useState, useRef, useCallback, useEffect } from 'react';
import {
  Sparkles, Wand2, Download, Pencil, Dices, AlertTriangle, RotateCw, Copy,
  Heart, Layers, Zap, SlidersHorizontal, Film, Trash2, Check,
} from 'lucide-react';
import clsx from 'clsx';
import {
  ENGINES, RATIOS, RATIO_LIST, STYLES, generate, enhancePrompt, randomSeed,
  engineById, applyStyle, type EngineId, type Ratio,
} from '../lib/providers';
import { useStore, type Variant, type Batch } from '../lib/store';
import { Button, Chip, Spinner, Sheet, Toast, ScrollRow } from './ui';
import { download } from '../lib/editor';

const IDEAS = [
  'A weathered street musician playing violin on a rainy cobblestone alley, soft neon reflections, shallow depth of field',
  'Bioluminescent jellyfish drifting through a submerged cathedral, volumetric god rays, deep teal palette',
  'Luxury watch on white marble, soft shadow, studio product photography, minimalist',
  'A tiny astronaut tending a greenhouse on Mars, warm interior light against a rust-red dust storm',
  'Brutalist concrete library overgrown with moss, shafts of afternoon sun, 35mm film grain',
  'Kitsune spirit in a neon Tokyo alley, ukiyo-e meets cyberpunk, rain-slicked pavement',
  'An origami crane the size of a house parked in a suburban driveway, overcast morning',
  'Macro shot of frost crystals forming on a autumn leaf, morning light, extreme detail',
];

export default function Generate({
  onEdit, onAnimate,
}: {
  onEdit: (url: string, label: string) => void;
  onAnimate: (url: string) => void;
}) {
  const { batches, addBatch, patchVariant, removeBatch } = useStore();
  const [prompt, setPrompt] = useState('');
  const [negative, setNegative] = useState('');
  const [style, setStyle] = useState('none');
  const [ratio, setRatio] = useState<Ratio>('1:1');
  const [selected, setSelected] = useState<EngineId[]>(
    ENGINES.filter((e) => e.defaultOn).map((e) => e.id),
  );
  const [count, setCount] = useState(4);
  const [busy, setBusy] = useState(false);
  const [enhancing, setEnhancing] = useState(false);
  const [showOpts, setShowOpts] = useState(false);
  const [lightbox, setLightbox] = useState<{ v: Variant; b: Batch } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const flash = useCallback((m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => () => abortRef.current?.abort(), []);

  const toggle = (id: EngineId) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const doEnhance = async () => {
    if (!prompt.trim() || enhancing) return;
    setEnhancing(true);
    try {
      setPrompt(await enhancePrompt(prompt));
      flash('Prompt enhanced');
    } catch {
      flash('Enhancer unavailable');
    } finally {
      setEnhancing(false);
    }
  };

  const run = async () => {
    const p = prompt.trim();
    if (!p) return flash('Write a prompt first');
    if (!selected.length) return flash('Pick at least one engine');

    setBusy(true);
    const ac = new AbortController();
    abortRef.current = ac;

    const batchId = crypto.randomUUID();
    const variants: Variant[] = [];
    for (const eid of selected) {
      for (let i = 0; i < count; i++) {
        variants.push({
          id: crypto.randomUUID(),
          engine: eid,
          seed: randomSeed(),
          status: 'queued',
        });
      }
    }

    addBatch({
      id: batchId, prompt: p, negative: negative.trim(), style, ratio,
      createdAt: Date.now(), variants,
    });

    const styled = applyStyle(p, style);

    await Promise.allSettled(
      variants.map(async (v, idx) => {
        await new Promise((r) => setTimeout(r, idx * 200));
        if (ac.signal.aborted) return;
        patchVariant(batchId, v.id, { status: 'running', stage: 'starting' });
        try {
          const res = await generate({
            prompt: styled,
            negative: negative.trim(),
            ratio,
            seed: v.seed,
            engine: v.engine,
            signal: ac.signal,
            onStage: (stage) => patchVariant(batchId, v.id, { stage }),
          });
          patchVariant(batchId, v.id, {
            status: 'done', url: res.url, editUrl: res.editUrl, ms: res.ms, stage: undefined,
            fallback: !!res.fellBackFrom,
          });
        } catch (e) {
          const err = e as Error;
          patchVariant(batchId, v.id, {
            status: 'error',
            error: err.name === 'AbortError' ? 'Cancelled' : err.message,
            stage: undefined,
          });
        }
      }),
    );

    setBusy(false);
    abortRef.current = null;
  };

  const retryOne = async (batch: Batch, v: Variant) => {
    patchVariant(batch.id, v.id, { status: 'running', stage: 'retrying', error: undefined });
    try {
      const res = await generate({
        prompt: applyStyle(batch.prompt, batch.style),
        negative: batch.negative,
        ratio: batch.ratio,
        seed: randomSeed(),
        engine: v.engine,
        onStage: (stage) => patchVariant(batch.id, v.id, { stage }),
      });
      patchVariant(batch.id, v.id, {
        status: 'done', url: res.url, editUrl: res.editUrl, ms: res.ms, seed: res.seed, stage: undefined,
        fallback: !!res.fellBackFrom,
      });
    } catch (e) {
      patchVariant(batch.id, v.id, { status: 'error', error: (e as Error).message, stage: undefined });
    }
  };

  const grab = async (v: Variant, name: string) => {
    if (!v.url) return;
    try {
      const blob = await (await fetch(v.editUrl ?? v.url)).blob();
      if (!blob.type.startsWith('image/')) throw new Error('bad');
      download(blob, `imgforge-${name.slice(0, 24).replace(/\W+/g, '-')}-${v.seed}.jpg`);
      flash('Saved');
    } catch {
      window.open(v.url, '_blank');
    }
  };

  const total = selected.length * count;
  const activeStyle = STYLES.find((s) => s.id === style)!;

  return (
    <div className="max-w-[1400px] mx-auto px-4 pb-28 sm:pb-16">
      {/* ============ Composer ============ */}
      <div className="card rounded-2xl p-3.5 sm:p-4 mb-6">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) run();
            }}
            placeholder="Describe your image…"
            rows={3}
            className="w-full bg-white/[0.03] border border-white/8 rounded-xl p-3.5 text-[15px] leading-relaxed
                       placeholder:text-white/25 resize-none focus:ring-focus transition"
          />
          <div className="flex gap-2 mt-2">
            <Button size="sm" variant="soft" onClick={doEnhance} disabled={enhancing || !prompt.trim()} className="flex-1">
              {enhancing ? <Spinner size={13} /> : <Wand2 size={13} />} Enhance
            </Button>
            <Button size="sm" variant="soft" onClick={() => setPrompt(IDEAS[Math.floor(Math.random() * IDEAS.length)])} title="Surprise me">
              <Dices size={14} />
            </Button>
            <Button size="sm" variant="soft" onClick={() => setShowOpts(true)} title="Options">
              <SlidersHorizontal size={14} />
              <span className="hidden sm:inline">Options</span>
            </Button>
          </div>
        </div>

        {/* quick style row */}
        <div className="mt-3.5">
          <div className="text-[10.5px] uppercase tracking-wider text-white/32 font-semibold mb-2">Style</div>
          <ScrollRow>
            {STYLES.map((s) => (
              <Chip key={s.id} active={style === s.id} onClick={() => setStyle(s.id)}>{s.name}</Chip>
            ))}
          </ScrollRow>
        </div>

        {/* ratio row */}
        <div className="mt-3.5">
          <div className="text-[10.5px] uppercase tracking-wider text-white/32 font-semibold mb-2">Aspect ratio</div>
          <ScrollRow>
            {RATIO_LIST.map((r) => (
              <Chip key={r} active={ratio === r} onClick={() => setRatio(r)} title={RATIOS[r].label}>{r}</Chip>
            ))}
          </ScrollRow>
        </div>

        {/* engines */}
        <div className="mt-3.5">
          <div className="text-[10.5px] uppercase tracking-wider text-white/32 font-semibold mb-2">Engines</div>
          <div className="grid grid-cols-3 gap-2">
            {ENGINES.map((e) => {
              const on = selected.includes(e.id);
              return (
                <button
                  key={e.id}
                  onClick={() => toggle(e.id)}
                  className={clsx(
                    'press text-left p-2.5 rounded-xl border cursor-pointer transition-colors',
                    on ? 'bg-white/7 border-white/22' : 'border-white/7 opacity-55',
                  )}
                  style={on ? { borderColor: e.accent + '77' } : undefined}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: e.accent }} />
                    <span className="font-semibold text-[12.5px] truncate">{e.name}</span>
                    {e.speed === 'fast' && <Zap size={9} className="text-amber-400 shrink-0" />}
                  </div>
                  <div className="text-[9.5px] text-white/38">{e.tag}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* variants per engine */}
        <div className="mt-3.5">
          <div className="text-[10.5px] uppercase tracking-wider text-white/32 font-semibold mb-2">
            Variants per engine
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                onClick={() => setCount(n)}
                className={clsx(
                  'press flex-1 py-2.5 rounded-xl text-[13px] font-semibold cursor-pointer border transition-colors',
                  count === n
                    ? 'bg-brand-500/20 border-brand-400/50 text-white'
                    : 'border-white/9 text-white/50',
                )}
              >
                {n}×
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-4">
          {busy ? (
            <Button size="lg" variant="danger" onClick={() => { abortRef.current?.abort(); setBusy(false); flash('Cancelled'); }} className="w-full">
              Cancel
            </Button>
          ) : (
            <Button size="lg" onClick={run} disabled={!prompt.trim() || !selected.length} className="w-full">
              <Sparkles size={17} /> Generate {total} image{total !== 1 && 's'}
            </Button>
          )}
          {activeStyle.id !== 'none' && (
            <p className="text-[10.5px] text-white/28 mt-2 text-center">Style: {activeStyle.name}</p>
          )}
        </div>
      </div>

      {/* ============ Results ============ */}
      {batches.length === 0 && (
        <div className="text-center py-20">
          <Layers size={46} className="text-white/10 mx-auto mb-4 floaty" />
          <p className="text-white/38 text-[14px]">Your images will appear here</p>
          <p className="text-white/20 text-[12.5px] mt-1">One prompt, many looks — pick the best.</p>
        </div>
      )}

      {batches.map((b) => (
        <div key={b.id} className="mb-8 rise">
          <div className="flex items-start gap-2 mb-2.5">
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-white/72 leading-snug line-clamp-2">{b.prompt}</p>
              <div className="flex items-center gap-2 mt-1 text-[10px] text-white/28 font-mono">
                <span>{b.ratio}</span>
                <span>·</span>
                <span>{new Date(b.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                {b.style !== 'none' && <><span>·</span><span>{STYLES.find((s) => s.id === b.style)?.name}</span></>}
              </div>
            </div>
            <button
              onClick={() => { setPrompt(b.prompt); setNegative(b.negative); setRatio(b.ratio); setStyle(b.style); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="press p-2 rounded-lg text-white/35 hover:text-white cursor-pointer" title="Reuse prompt">
              <Copy size={14} />
            </button>
            <button onClick={() => removeBatch(b.id)} className="press p-2 rounded-lg text-white/35 hover:text-rose-300 cursor-pointer" title="Delete">
              <Trash2 size={14} />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {b.variants.map((v) => {
              const meta = engineById(v.engine);
              const ar = RATIOS[b.ratio];
              return (
                <div key={v.id} className="card rounded-xl overflow-hidden group relative">
                  <div className="relative checker" style={{ aspectRatio: `${ar.w}/${ar.h}` }}>
                    {v.status === 'done' && v.url && (
                      <>
                        <button className="absolute inset-0 w-full h-full cursor-zoom-in" onClick={() => setLightbox({ v, b })}>
                          <img src={v.url} alt={b.prompt} loading="lazy" className="w-full h-full object-cover" />
                        </button>
                        {v.favorite && <Heart size={13} className="absolute top-2 right-2 fill-rose-400 text-rose-400 drop-shadow" />}
                      </>
                    )}

                    {(v.status === 'running' || v.status === 'queued') && (
                      <div className="absolute inset-0 shimmer flex flex-col items-center justify-center gap-2">
                        <Spinner size={20} />
                        <span className="text-[10px] text-white/40 px-2 text-center">{v.stage ?? 'queued'}</span>
                      </div>
                    )}

                    {v.status === 'error' && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center">
                        <AlertTriangle size={17} className="text-amber-400/65" />
                        <span className="text-[10px] text-white/42 leading-snug">{v.error}</span>
                        <Button size="sm" variant="soft" onClick={() => retryOne(b, v)}>
                          <RotateCw size={10} /> Retry
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between px-2.5 py-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: meta.accent }} />
                      <span className="text-[10.5px] text-white/55 truncate">{meta.name}</span>
                      {v.fallback && (
                        <span
                          className="text-[8.5px] uppercase tracking-wide text-amber-300/70 border border-amber-300/25 rounded px-1 py-px shrink-0"
                          title="The Pro engine was unavailable, so a backup engine rendered this one."
                        >
                          backup
                        </span>
                      )}
                    </div>
                    {v.status === 'done' && v.ms && (
                      <span className="text-[9px] text-white/25 font-mono">{(v.ms / 1000).toFixed(1)}s</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* ============ Lightbox ============ */}
      <Sheet
        open={!!lightbox}
        onClose={() => setLightbox(null)}
        title="Preview"
        footer={
          lightbox && (
            <div className="grid grid-cols-2 gap-2">
              <Button variant="soft" onClick={() => { onEdit(lightbox.v.editUrl ?? lightbox.v.url!, engineById(lightbox.v.engine).name); setLightbox(null); }}>
                <Pencil size={14} /> Edit
              </Button>
              <Button variant="soft" onClick={() => { onAnimate(lightbox.v.editUrl ?? lightbox.v.url!); setLightbox(null); }}>
                <Film size={14} /> Animate
              </Button>
              <Button variant="soft" onClick={() => grab(lightbox.v, lightbox.b.prompt)}>
                <Download size={14} /> Save
              </Button>
              <Button
                variant="soft"
                onClick={() => {
                  useStore.getState().patchVariant(lightbox.b.id, lightbox.v.id, { favorite: !lightbox.v.favorite });
                  setLightbox({ ...lightbox, v: { ...lightbox.v, favorite: !lightbox.v.favorite } });
                }}
              >
                <Heart size={14} className={lightbox.v.favorite ? 'fill-rose-400 text-rose-400' : ''} />
                {lightbox.v.favorite ? 'Saved' : 'Favourite'}
              </Button>
            </div>
          )
        }
      >
        {lightbox?.v.url && (
          <div className="space-y-3">
            <img src={lightbox.v.url} alt="" className="w-full rounded-xl" />
            <p className="text-[12px] text-white/50 leading-relaxed">{lightbox.b.prompt}</p>
            <div className="flex gap-3 text-[10px] text-white/28 font-mono">
              <span>{engineById(lightbox.v.engine).name}</span>
              <span>seed {lightbox.v.seed}</span>
              <span>{lightbox.b.ratio}</span>
            </div>
          </div>
        )}
      </Sheet>

      {/* ============ Options sheet ============ */}
      <Sheet open={showOpts} onClose={() => setShowOpts(false)} title="Advanced options"
        footer={<Button className="w-full" onClick={() => setShowOpts(false)}><Check size={15} /> Done</Button>}>
        <div className="space-y-5">
          <div>
            <label className="block text-[12.5px] font-semibold mb-2">Negative prompt</label>
            <input
              value={negative}
              onChange={(e) => setNegative(e.target.value)}
              placeholder="things to avoid…"
              className="w-full bg-white/[0.03] border border-white/8 rounded-xl px-3.5 py-3 text-[14px] placeholder:text-white/22 focus:ring-focus"
            />
            <p className="text-[11px] text-white/32 mt-1.5">Appended as an avoid-list to every engine.</p>
          </div>
          <div>
            <div className="text-[12.5px] font-semibold mb-2">Engine notes</div>
            <ul className="space-y-2.5 text-[11.5px] text-white/45 leading-relaxed">
              <li><span className="text-white/75 font-semibold">Aurora / Lumen</span> — same fast core, Lumen adds a detail-and-light bias. They queue one at a time upstream, so tiles arrive in sequence.</li>
              <li><span className="text-white/75 font-semibold">Vertex</span> — a different architecture with the best prompt adherence. Slower (roughly 10-45s) and strictly one job at a time, so several Vertex variants take a while.</li>
            </ul>
          </div>
        </div>
      </Sheet>

      <Toast msg={toast} />
    </div>
  );
}
