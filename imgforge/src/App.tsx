import { useState, useCallback } from 'react';
import { Sparkles, Wand2, SlidersHorizontal, Flame } from 'lucide-react';
import clsx from 'clsx';
import Generate from './components/Generate';
import Studio from './components/Studio';
import Editor from './components/Editor';

type Tab = 'create' | 'studio' | 'edit';

const TABS: { id: Tab; label: string; icon: typeof Sparkles }[] = [
  { id: 'create', label: 'Create', icon: Sparkles },
  { id: 'studio', label: 'Studio', icon: Wand2 },
  { id: 'edit', label: 'Adjust', icon: SlidersHorizontal },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('create');
  const [editUrl, setEditUrl] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState('Image');
  const [seedImage, setSeedImage] = useState<string | null>(null);

  const go = (t: Tab) => {
    setTab(t);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFilters = useCallback((url: string, label = 'Image') => {
    setEditUrl(url);
    setEditLabel(label);
    go('edit');
  }, []);

  const openStudio = useCallback((url: string) => {
    setSeedImage(url);
    go('studio');
  }, []);

  return (
    <div className="ambient min-h-full flex flex-col">
      {/* ---------- header ---------- */}
      <header className="sticky top-0 z-40 pt-safe bg-black/85 backdrop-blur-xl border-b border-white/6">
        <div className="max-w-[1400px] mx-auto px-4 h-14 flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 grid place-items-center shadow-lg shadow-brand-600/25">
              <Flame size={16} className="text-white" />
            </div>
            <div className="leading-none">
              <div className="font-bold text-[15px] tracking-tight text-grad">ImgForge</div>
              <div className="text-[9px] text-white/28 mt-0.5">create · edit · animate</div>
            </div>
          </div>

          {/* desktop nav */}
          <nav className="ml-auto hidden sm:flex gap-1 p-1 bg-white/5 rounded-xl">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => go(t.id)}
                className={clsx(
                  'press px-4 py-2 rounded-lg text-[12.5px] font-semibold cursor-pointer flex items-center gap-1.5 transition-colors',
                  tab === t.id ? 'bg-white/12 text-white' : 'text-white/45 hover:text-white/85',
                )}
              >
                <t.icon size={13} /> {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ---------- hero (create tab only) ---------- */}
      {tab === 'create' && (
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 pt-8 pb-6 text-center">
          <h1 className="text-[28px] sm:text-5xl font-bold tracking-tight mb-2.5 leading-[1.1]">
            <span className="text-grad">One prompt.<br className="sm:hidden" /> Many looks.</span>
          </h1>
          <p className="text-white/38 text-[13.5px] sm:text-[15px] max-w-lg mx-auto leading-relaxed">
            Generate up to 12 variants at once, compare them, then edit or animate
            the winner. No sign-up, no keys.
          </p>
        </section>
      )}

      <main className={clsx('relative z-10 flex-1', tab !== 'create' && 'pt-6')}>
        {tab === 'create' && <Generate onEdit={openFilters} onAnimate={openStudio} />}
        {tab === 'studio' && (
          <Studio
            seedImage={seedImage}
            onClearSeed={() => setSeedImage(null)}
            onEditResult={(u) => openFilters(u, 'Edited')}
          />
        )}
        {tab === 'edit' && (
          <Editor initialUrl={editUrl} label={editLabel} onClear={() => setEditUrl(null)} />
        )}
      </main>

      <footer className="relative z-10 hidden sm:block border-t border-white/6 mt-auto">
        <div className="max-w-[1400px] mx-auto px-4 py-5 text-[11px] text-white/22 flex justify-between">
          <span>ImgForge — React 19 · Vite · Tailwind v4</span>
          <span>Free · no sign-up · no API keys</span>
        </div>
      </footer>

      {/* ---------- mobile bottom nav ---------- */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-black/92 backdrop-blur-xl border-t border-white/8 pb-safe">
        <div className="flex">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => go(t.id)}
              className={clsx(
                'press flex-1 py-2.5 flex flex-col items-center gap-1 cursor-pointer transition-colors',
                tab === t.id ? 'text-brand-400' : 'text-white/38',
              )}
            >
              <t.icon size={19} />
              <span className="text-[10px] font-semibold">{t.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
