import { useEffect, useRef, type ReactNode } from 'react';
import clsx from 'clsx';
import { X } from 'lucide-react';

export function Button({
  children, onClick, variant = 'primary', size = 'md', disabled, className, title, type,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'soft' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  title?: string;
  type?: 'button' | 'submit';
}) {
  return (
    <button
      type={type ?? 'button'}
      title={title}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'press inline-flex items-center justify-center gap-2 rounded-xl font-semibold select-none',
        'disabled:opacity-35 disabled:cursor-not-allowed focus-visible:ring-focus cursor-pointer transition-colors',
        size === 'sm' && 'px-3 py-2 text-xs',
        size === 'md' && 'px-4 py-2.5 text-sm',
        size === 'lg' && 'px-6 py-3.5 text-[15px]',
        variant === 'primary' &&
          'bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg shadow-brand-600/20',
        variant === 'soft' && 'card-soft text-white/85 hover:bg-white/10 hover:text-white',
        variant === 'ghost' && 'text-white/55 hover:text-white hover:bg-white/8',
        variant === 'danger' && 'bg-rose-500/12 text-rose-300 border border-rose-500/25',
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Slider({
  label, value, min, max, step = 1, onChange, unit = '', def,
}: {
  label: string; value: number; min: number; max: number; step?: number;
  onChange: (v: number) => void; unit?: string; def?: number;
}) {
  const dirty = def !== undefined && Math.abs(value - def) > 0.001;
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-[12px] font-medium text-white/65">{label}</span>
        <div className="flex items-center gap-2">
          <span className={clsx('text-[12px] font-mono tabular-nums', dirty ? 'text-brand-400' : 'text-white/40')}>
            {Math.round(value * 10) / 10}{unit}
          </span>
          {dirty && (
            <button onClick={() => onChange(def!)} className="text-[11px] text-white/30 hover:text-white cursor-pointer px-1" title="Reset">↺</button>
          )}
        </div>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full cursor-pointer"
      />
    </div>
  );
}

/** Mobile-first: full-screen sheet that slides up on phones, centred modal on desktop. */
export function Sheet({
  open, onClose, title, children, footer,
}: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', h);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex sm:items-center items-end justify-center bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="sheet-up card w-full sm:max-w-lg sm:rounded-2xl rounded-t-3xl max-h-[92vh] sm:max-h-[86vh] flex flex-col shadow-2xl"
      >
        <div className="shrink-0 px-4 pt-3 pb-3 border-b border-white/7">
          <div className="sm:hidden w-10 h-1 rounded-full bg-white/18 mx-auto mb-3" />
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[15px]">{title}</h3>
            <button onClick={onClose} className="press p-2 -mr-1 rounded-lg hover:bg-white/10 text-white/50 hover:text-white cursor-pointer">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="overflow-y-auto p-4 flex-1">{children}</div>
        {footer && <div className="shrink-0 p-4 pb-safe border-t border-white/7">{footer}</div>}
      </div>
    </div>
  );
}

export function Chip({
  active, onClick, children, title,
}: { active?: boolean; onClick?: () => void; children: ReactNode; title?: string }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={clsx(
        'press shrink-0 px-3.5 py-2 rounded-xl text-[12.5px] font-medium cursor-pointer border transition-colors',
        active
          ? 'bg-brand-500/20 border-brand-400/50 text-white'
          : 'border-white/9 text-white/55 hover:text-white hover:border-white/22',
      )}
    >
      {children}
    </button>
  );
}

export function Spinner({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="spin-slow" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Toast({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return (
    <div className="fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-[60] card px-4 py-2.5 rounded-xl text-[13px] shadow-2xl rise max-w-[90vw] text-center">
      {msg}
    </div>
  );
}

/** Horizontally scrollable row that hides its scrollbar — the mobile chip pattern. */
export function ScrollRow({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={clsx('no-scrollbar flex gap-2 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0', className)}
    >
      {children}
    </div>
  );
}

export function Segmented<T extends string>({
  value, options, onChange,
}: { value: T; options: { id: T; label: string; icon?: ReactNode }[]; onChange: (v: T) => void }) {
  return (
    <div className="flex gap-1 p-1 bg-white/5 rounded-xl">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          className={clsx(
            'press flex-1 py-2 rounded-lg text-[12px] font-semibold cursor-pointer flex items-center justify-center gap-1.5 transition-colors',
            value === o.id ? 'bg-white/12 text-white' : 'text-white/45 hover:text-white/80',
          )}
        >
          {o.icon} {o.label}
        </button>
      ))}
    </div>
  );
}
