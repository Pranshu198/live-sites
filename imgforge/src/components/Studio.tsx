import { useState, useRef, useCallback, useEffect } from 'react';
import {
  Upload, Wand2, Film, Download, ImageOff, Sparkles,
} from 'lucide-react';
import {
  aiEdit, animate, fileToDataUrl, RATIO_LIST,
  type Ratio,
} from '../lib/providers';
import { Button, Chip, Spinner, Toast, ScrollRow, Segmented } from './ui';
import { download, loadImage } from '../lib/editor';

type Mode = 'edit' | 'video';

const EDIT_IDEAS = [
  'make it snow heavily',
  'turn it into a watercolour painting',
  'change the season to autumn',
  'make it night with neon lighting',
  'add dramatic storm clouds',
  'convert to pencil sketch',
];

const MOTION_IDEAS = [
  'slow cinematic zoom in',
  'gentle camera pan to the right',
  'drifting clouds and subtle parallax',
  'falling snow, slow forward dolly',
];

export default function Studio({
  seedImage, onClearSeed, onEditResult,
}: {
  seedImage: string | null;
  onClearSeed: () => void;
  onEditResult: (url: string) => void;
}) {
  const [mode, setMode] = useState<Mode>('edit');
  const [src, setSrc] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // edit
  const [editPrompt, setEditPrompt] = useState('');
  const [editRatio, setEditRatio] = useState<Ratio | 'auto'>('auto');
  const [editOut, setEditOut] = useState<string | null>(null);

  // video
  const [motionPrompt, setMotionPrompt] = useState('');
  const [duration, setDuration] = useState(5);
  const [vidRatio, setVidRatio] = useState<'auto' | '9:16' | '16:9'>('auto');
  const [videoOut, setVideoOut] = useState<string | null>(null);


  const flash = useCallback((m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2600);
  }, []);

  /* Pull in an image handed over from the Generate tab. */
  useEffect(() => {
    if (!seedImage) return;
    (async () => {
      try {
        setStage('loading image');
        const img = await loadImage(seedImage);
        const c = document.createElement('canvas');
        // Keep the payload modest — the edit engine is happier and faster.
        const max = 1024;
        const sc = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        c.width = Math.round(img.naturalWidth * sc);
        c.height = Math.round(img.naturalHeight * sc);
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        setSrc(c.toDataURL('image/jpeg', 0.92));
        onClearSeed();
      } catch {
        flash('Could not load that image');
        onClearSeed();
      } finally {
        setStage('');
      }
    })();
  }, [seedImage, onClearSeed, flash]);

  const upload = async (f: File) => {
    try {
      const raw = await fileToDataUrl(f);
      const img = await loadImage(raw);
      const c = document.createElement('canvas');
      const max = 1024;
      const sc = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      c.width = Math.round(img.naturalWidth * sc);
      c.height = Math.round(img.naturalHeight * sc);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      setSrc(c.toDataURL('image/jpeg', 0.92));
      setEditOut(null); setVideoOut(null);
      flash('Image loaded');
    } catch {
      flash('Could not read that file');
    }
  };

  const reset = () => {
    setSrc(null); setEditOut(null); setVideoOut(null);
  };

  const saveOut = async (url: string, ext: 'jpg' | 'mp4') => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      download(blob, `imgforge-${Date.now()}.${ext}`);
      flash('Saved');
    } catch {
      window.open(url, '_blank', 'noopener');
    }
  };

  const runEdit = async () => {
    if (!src || !editPrompt.trim()) return flash('Add an image and a prompt');
    setBusy(true); setEditOut(null);
    const ac = new AbortController(); abortRef.current = ac;
    try {
      const r = await aiEdit({
        prompt: editPrompt, imageDataUrl: src, ratio: editRatio,
        signal: ac.signal, onStage: setStage,
      });
      setEditOut(r.url);
      flash(`Done in ${(r.ms / 1000).toFixed(1)}s`);
    } catch (e) {
      flash((e as Error).message);
    } finally {
      setBusy(false); setStage(''); abortRef.current = null;
    }
  };

  const runVideo = async () => {
    if (!src || !motionPrompt.trim()) return flash('Add an image and describe the motion');
    setBusy(true); setVideoOut(null);
    const ac = new AbortController(); abortRef.current = ac;
    try {
      const r = await animate({
        prompt: motionPrompt, imageDataUrl: src, ratio: vidRatio,
        duration, signal: ac.signal, onStage: setStage,
      });
      setVideoOut(r.url);
      flash(`Rendered in ${(r.ms / 1000).toFixed(1)}s`);
    } catch (e) {
      flash((e as Error).message);
    } finally {
      setBusy(false); setStage(''); abortRef.current = null;
    }
  };


  return (
    <div className="max-w-[1200px] mx-auto px-4 pb-28 sm:pb-16">
      <div className="mb-4">
        <Segmented<Mode>
          value={mode}
          onChange={setMode}
          options={[
            { id: 'edit', label: 'AI Edit', icon: <Wand2 size={12} /> },
            { id: 'video', label: 'Animate', icon: <Film size={12} /> },
          ]}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* ---------- source ---------- */}
        <div className="card rounded-2xl p-3">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <span className="text-[11px] uppercase tracking-wider text-white/32 font-semibold">Source</span>
            <div className="flex gap-1">
              <button onClick={() => fileRef.current?.click()} className="press p-1.5 rounded-lg text-white/40 hover:text-white cursor-pointer" title="Replace">
                <Upload size={14} />
              </button>
              <button onClick={reset} className="press p-1.5 rounded-lg text-white/40 hover:text-rose-300 cursor-pointer" title="Remove">
                <ImageOff size={14} />
              </button>
            </div>
          </div>
          <div className="checker rounded-xl overflow-hidden">
            <img src={src ?? undefined} alt="source" className="w-full max-h-[46vh] object-contain" />
          </div>
        </div>

        {/* ---------- result ---------- */}
        <div className="card rounded-2xl p-3">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <span className="text-[11px] uppercase tracking-wider text-white/32 font-semibold">
              Result
            </span>
            {mode === 'edit' && editOut && (
              <div className="flex gap-1">
                <button onClick={() => onEditResult(editOut)} className="press p-1.5 rounded-lg text-white/40 hover:text-white cursor-pointer" title="Open in filter editor">
                  <Sparkles size={14} />
                </button>
                <button onClick={() => saveOut(editOut, 'jpg')} className="press p-1.5 rounded-lg text-white/40 hover:text-white cursor-pointer" title="Save">
                  <Download size={14} />
                </button>
              </div>
            )}
            {mode === 'video' && videoOut && (
              <button onClick={() => saveOut(videoOut, 'mp4')} className="press p-1.5 rounded-lg text-white/40 hover:text-white cursor-pointer" title="Save">
                <Download size={14} />
              </button>
            )}
          </div>

          <div className="checker rounded-xl overflow-hidden min-h-[220px] flex items-center justify-center relative">
            {busy && (
              <div className="absolute inset-0 shimmer flex flex-col items-center justify-center gap-2.5 z-10">
                <Spinner size={22} />
                <span className="text-[11px] text-white/45">{stage || 'working'}…</span>
                <span className="text-[10px] text-white/25 px-6 text-center">
                  {mode === 'video' ? 'Video takes ~30s' : 'Usually 20-60s'}
                </span>
              </div>
            )}

            {mode === 'edit' && editOut && (
              <img src={editOut} alt="edited" className="w-full max-h-[46vh] object-contain" />
            )}
            {mode === 'video' && videoOut && (
              <video src={videoOut} controls autoPlay loop playsInline className="w-full max-h-[46vh]" />
            )}

            {!busy && !editOut && !videoOut && (
              <p className="text-[12.5px] text-white/25 py-14 px-6 text-center">
                {mode === 'edit' ? 'Describe a change below' : 'Describe the motion below'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ---------- controls ---------- */}
      <div className="card rounded-2xl p-3.5 mt-4">
        {mode === 'edit' && (
          <>
            <textarea
              value={editPrompt}
              onChange={(e) => setEditPrompt(e.target.value)}
              placeholder="How should this image change?"
              rows={2}
              className="w-full bg-white/[0.03] border border-white/8 rounded-xl p-3.5 text-[14px] placeholder:text-white/25 resize-none focus:ring-focus"
            />
            <ScrollRow className="mt-2.5">
              {EDIT_IDEAS.map((s) => (
                <Chip key={s} onClick={() => setEditPrompt(s)}>{s}</Chip>
              ))}
            </ScrollRow>
            <div className="mt-3">
              <div className="text-[10.5px] uppercase tracking-wider text-white/32 font-semibold mb-2">Output ratio</div>
              <ScrollRow>
                <Chip active={editRatio === 'auto'} onClick={() => setEditRatio('auto')}>auto</Chip>
                {RATIO_LIST.map((r) => (
                  <Chip key={r} active={editRatio === r} onClick={() => setEditRatio(r)}>{r}</Chip>
                ))}
              </ScrollRow>
            </div>
            <Button size="lg" className="w-full mt-3.5" onClick={runEdit} disabled={busy || !editPrompt.trim()}>
              {busy ? <Spinner size={15} /> : <Wand2 size={16} />} Reimagine
            </Button>
          </>
        )}

        {mode === 'video' && (
          <>
            <textarea
              value={motionPrompt}
              onChange={(e) => setMotionPrompt(e.target.value)}
              placeholder="Describe the camera motion…"
              rows={2}
              className="w-full bg-white/[0.03] border border-white/8 rounded-xl p-3.5 text-[14px] placeholder:text-white/25 resize-none focus:ring-focus"
            />
            <ScrollRow className="mt-2.5">
              {MOTION_IDEAS.map((s) => (
                <Chip key={s} onClick={() => setMotionPrompt(s)}>{s}</Chip>
              ))}
            </ScrollRow>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <div className="text-[10.5px] uppercase tracking-wider text-white/32 font-semibold mb-2">Format</div>
                <div className="flex gap-2">
                  {(['auto', '9:16', '16:9'] as const).map((r) => (
                    <Chip key={r} active={vidRatio === r} onClick={() => setVidRatio(r)}>{r}</Chip>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[10.5px] uppercase tracking-wider text-white/32 font-semibold mb-2">Seconds</div>
                <div className="flex gap-2">
                  {[5, 10].map((d) => (
                    <Chip key={d} active={duration === d} onClick={() => setDuration(d)}>{d}s</Chip>
                  ))}
                </div>
              </div>
            </div>
            <Button size="lg" className="w-full mt-3.5" onClick={runVideo} disabled={busy || !motionPrompt.trim()}>
              {busy ? <Spinner size={15} /> : <Film size={16} />} Animate
            </Button>
          </>
        )}

      </div>

      <input ref={fileRef} type="file" accept="image/*" hidden
        onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
      <Toast msg={toast} />
    </div>
  );
}
