/**
 * Shared building blocks for the Admin Console — deliberately plain and
 * label-heavy so a non-technical committee member can find their way around.
 * Every control speaks in festival language, shows plain-English help text,
 * and never asks for a raw ID unless it truly is one.
 */
import React, { useRef, useState } from 'react';
import {
  ChevronUp,
  ChevronDown,
  X,
  Plus,
  Upload,
  Loader2,
  Trash2,
} from 'lucide-react';
import { uploadSiteImage } from '../lib/images';

/* ---------------------------------------------------------- layout bits */

export const SectionHeader: React.FC<{ title: string; blurb: string }> = ({ title, blurb }) => (
  <div className="mb-5 border-b border-iron pb-4">
    <h2 className="font-cinzel text-xl font-bold text-gold-2">{title}</h2>
    <p className="mt-1 text-[13px] leading-snug text-bone-dim">{blurb}</p>
  </div>
);

export const Card: React.FC<{
  title: string;
  subtitle?: string;
  onRemove?: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  children: React.ReactNode;
}> = ({ title, subtitle, onRemove, onMoveUp, onMoveDown, children }) => (
  <div className="rounded-xl border border-iron bg-ink-2/80 p-4 sm:p-5 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]">
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="min-w-0">
        <h3 className="font-cinzel text-[15px] font-bold text-bone leading-snug">{title}</h3>
        {subtitle && <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-ash">{subtitle}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {onMoveUp && (
          <button type="button" onClick={onMoveUp} title="Move up" aria-label="Move up"
            className="rounded-md border border-iron p-1.5 text-bone-dim hover:text-gold-2 hover:border-gold/50 transition-colors">
            <ChevronUp className="h-4 w-4" />
          </button>
        )}
        {onMoveDown && (
          <button type="button" onClick={onMoveDown} title="Move down" aria-label="Move down"
            className="rounded-md border border-iron p-1.5 text-bone-dim hover:text-gold-2 hover:border-gold/50 transition-colors">
            <ChevronDown className="h-4 w-4" />
          </button>
        )}
        {onRemove && (
          <button type="button" onClick={onRemove} title="Remove" aria-label="Remove"
            className="rounded-md border border-[#5a2c2c] p-1.5 text-[#d99] hover:bg-[#3a1d1d] hover:text-[#f0b9b9] transition-colors">
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
    <div className="space-y-4">{children}</div>
  </div>
);

const fieldClass =
  'w-full rounded-lg border border-iron bg-ink px-3 py-2 text-sm text-bone placeholder-ash outline-none transition-colors focus:border-crimson-2 focus:ring-1 focus:ring-crimson-2';

export const Field: React.FC<{ label: string; hint?: string; children: React.ReactNode }> = ({
  label,
  hint,
  children,
}) => (
  <label className="block">
    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-bone-dim">
      {label}
    </span>
    {children}
    {hint && <span className="mt-1 block text-[11px] leading-snug text-ash">{hint}</span>}
  </label>
);

/* ---------------------------------------------------------- inputs */

export const Text: React.FC<{
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}> = ({ value, onChange, placeholder }) => (
  <input type="text" className={fieldClass} value={value ?? ''} placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)} />
);

export const Area: React.FC<{
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}> = ({ value, onChange, rows = 3, placeholder }) => (
  <textarea className={fieldClass} rows={rows} value={value ?? ''} placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)} />
);

export const Num: React.FC<{
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}> = ({ value, onChange, min, max, step }) => (
  <input type="number" className={fieldClass} value={Number.isFinite(value) ? value : 0}
    min={min} max={max} step={step ?? 1}
    onChange={(e) => onChange(Number(e.target.value) || 0)} />
);

/** date/datetime value stored as ISO-ish string; edited with the browser picker. */
export const DateTime: React.FC<{ value: string; onChange: (v: string) => void }> = ({ value, onChange }) => {
  const normalized = (value ?? '').slice(0, 16);
  return (
    <input type="datetime-local" className={fieldClass} value={normalized}
      onChange={(e) => onChange(e.target.value ? `${e.target.value}:00` : '')} />
  );
};

export const Select: React.FC<{
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}> = ({ value, onChange, options }) => (
  <select className={fieldClass} value={value} onChange={(e) => onChange(e.target.value)}>
    {options.map((o) => (
      <option key={o.value} value={o.value}>{o.label}</option>
    ))}
  </select>
);

export const Check: React.FC<{ checked: boolean; onChange: (v: boolean) => void; label: string }> = ({
  checked,
  onChange,
  label,
}) => (
  <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-iron bg-ink px-3 py-2.5 select-none">
    <input type="checkbox" className="h-4 w-4 accent-[#17686e]" checked={checked}
      onChange={(e) => onChange(e.target.checked)} />
    <span className="text-sm text-bone">{label}</span>
  </label>
);

/** Color picker + hex text. Empty value = stylesheet default (when allowClear). */
export const Color: React.FC<{
  value: string;
  onChange: (v: string) => void;
  allowClear?: boolean;
}> = ({ value, onChange, allowClear = true }) => (
  <div className="flex items-center gap-2">
    <input
      type="color"
      aria-label="Pick color"
      className="h-9 w-12 shrink-0 cursor-pointer rounded-md border border-iron bg-ink p-1"
      value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : '#145e62'}
      onChange={(e) => onChange(e.target.value)}
    />
    <input type="text" className={fieldClass} placeholder="#145e62 (or empty for default)"
      value={value ?? ''} onChange={(e) => onChange(e.target.value.trim())} />
    {allowClear && value && (
      <button type="button" onClick={() => onChange('')} title="Use default"
        className="shrink-0 rounded-md border border-iron p-2 text-bone-dim hover:text-gold-2 transition-colors">
        <X className="h-4 w-4" />
      </button>
    )}
  </div>
);

/** Editable list of plain strings (rules, perks, tags…). */
export const StringList: React.FC<{
  values: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  addLabel?: string;
}> = ({ values, onChange, placeholder, addLabel = 'Add item' }) => {
  const update = (i: number, v: string) => {
    const next = [...values];
    next[i] = v;
    onChange(next);
  };
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= values.length) return;
    const next = [...values];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-2">
      {values.map((v, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-6 shrink-0 text-right font-cinzel text-[10px] text-ash">{i + 1}.</span>
          <input className={fieldClass} value={v} placeholder={placeholder}
            onChange={(e) => update(i, e.target.value)} />
          <button type="button" onClick={() => move(i, -1)} aria-label="Move up"
            className="shrink-0 rounded-md border border-iron p-1.5 text-bone-dim hover:text-gold-2 transition-colors">
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => move(i, 1)} aria-label="Move down"
            className="shrink-0 rounded-md border border-iron p-1.5 text-bone-dim hover:text-gold-2 transition-colors">
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => onChange(values.filter((_, j) => j !== i))} aria-label="Remove"
            className="shrink-0 rounded-md border border-[#5a2c2c] p-1.5 text-[#d99] hover:text-[#f0b9b9] transition-colors">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...values, ''])}
        className="inline-flex items-center gap-2 rounded-lg border border-dashed border-iron px-3 py-2 text-xs font-semibold text-bone-dim transition-colors hover:border-crimson-2 hover:text-gold-2">
        <Plus className="h-4 w-4" /> {addLabel}
      </button>
    </div>
  );
};

/** Image path text field + upload button + live thumbnail. */
export const ImageInput: React.FC<{
  value: string;
  onChange: (v: string) => void;
  hint?: string;
}> = ({ value, onChange, hint }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pick = () => inputRef.current?.click();
  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    setError(null);
    const result = await uploadSiteImage(file);
    setUploading(false);
    if (!result.ok) {
      setError(result.error ?? 'Upload failed.');
      return;
    }
    if (result.url) onChange(result.url);
  };

  return (
    <div>
      <div className="flex items-stretch gap-2">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-iron bg-ink">
          {value ? (
            <img src={value} alt="preview" className="h-full w-full object-cover" onError={(e) => {
              (e.target as HTMLImageElement).style.opacity = '0.25';
            }} />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[9px] uppercase text-ash">none</div>
          )}
        </div>
        <input className={fieldClass} value={value ?? ''} placeholder="/images/… or upload →"
          onChange={(e) => onChange(e.target.value)} />
        <button type="button" onClick={pick} disabled={uploading} title="Upload image"
          className="flex shrink-0 items-center gap-2 rounded-lg border border-crimson-2/60 bg-crimson/40 px-3 text-xs font-semibold text-gold-2 transition-colors hover:bg-crimson/70 disabled:opacity-60">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          <span className="hidden sm:inline">{uploading ? 'Uploading…' : 'Upload'}</span>
        </button>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
      </div>
      {error && <p className="mt-1 text-[11px] text-[#f0b9b9]">{error}</p>}
      {hint && !error && <p className="mt-1 text-[11px] leading-snug text-ash">{hint}</p>}
    </div>
  );
};

export const addItemButtonClass =
  'inline-flex items-center gap-2 rounded-lg border border-dashed border-iron px-4 py-2.5 text-xs font-semibold text-bone-dim transition-colors hover:border-crimson-2 hover:text-gold-2';
