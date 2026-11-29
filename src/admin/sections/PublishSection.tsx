import { useRef, useState } from 'react';
import {
  Save,
  Download,
  Upload,
  AlertTriangle,
  Database,
  HardDrive,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { buildDefaultContent, type SiteContent } from '../../content/defaultContent';
import { useContent, type RemoteStatus } from '../../content/ContentContext';
import type { SectionProps } from '../types';

interface PublishSectionProps extends SectionProps {
  dirty: boolean;
  busy: boolean;
  onSave: () => void;
  onDiscard: () => void;
  onImport: (doc: SiteContent, opts?: { markDirty?: boolean }) => void;
  onToast: (msg: string) => void;
}

const STATUS_META: Record<RemoteStatus, { label: string; tone: string }> = {
  connected: { label: 'Live database connected — changes publish to the whole internet', tone: 'text-[#8fd6a0] border-[#2c5a3a]' },
  preview: { label: 'Preview mode — Supabase not configured, saves stay in this browser only', tone: 'text-[#f0c987] border-[#6b4f1d]' },
  loading: { label: 'Connecting to database…', tone: 'text-bone-dim border-iron' },
  error: { label: 'Database unreachable — the site is showing its built-in content', tone: 'text-[#f0b9b9] border-[#5a2c2c]' },
};

export default function PublishSection({
  draft,
  dirty,
  busy,
  onSave,
  onDiscard,
  onImport,
  onToast,
}: PublishSectionProps) {
  const { remoteStatus, lastSavedAt, resetToFactoryDefaults } = useContent();
  const fileRef = useRef<HTMLInputElement>(null);
  const [resetting, setResetting] = useState(false);
  const status = STATUS_META[remoteStatus];

  const downloadBackup = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cdcc-content-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const uploadBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed || typeof parsed !== 'object' || !parsed.meta || !Array.isArray(parsed.segments)) {
        throw new Error('That file is not a CDCC content backup.');
      }
      onImport(parsed as SiteContent);
      onToast('Backup loaded into the editor — press “Save & Publish” to make it live.');
    } catch (err) {
      onToast(err instanceof Error ? err.message : 'Could not read that backup file.');
    }
  };

  const factoryReset = async () => {
    const first = window.confirm('Reset EVERYTHING to the built-in defaults? All edits made in this panel will be discarded for public visitors.');
    if (!first) return;
    const second = window.confirm('Really sure? Download a backup first if you are not.');
    if (!second) return;
    setResetting(true);
    const result = await resetToFactoryDefaults();
    if (result.ok) {
      onImport(buildDefaultContent(), { markDirty: false });
      onToast('Site content reset to the built-in defaults.');
    } else {
      onToast(result.error ?? 'Reset failed.');
    }
    setResetting(false);
  };

  return (
    <div>
      <div className="mb-5 border-b border-iron pb-4">
        <h2 className="font-cinzel text-xl font-bold text-gold-2">Save & Publish</h2>
        <p className="mt-1 text-[13px] leading-snug text-bone-dim">
          Nothing on the site changes until you press Save &amp; Publish. You can edit all day —
          visitors keep seeing the current version until the moment you publish.
        </p>
      </div>

      {/* status */}
      <div className={`flex items-start gap-3 rounded-xl border bg-ink-2/80 px-4 py-3 text-[13px] leading-snug ${status.tone}`}>
        {remoteStatus === 'connected' ? <Database className="mt-0.5 h-4 w-4 shrink-0" /> : <HardDrive className="mt-0.5 h-4 w-4 shrink-0" />}
        <div>
          <p className="font-semibold">{status.label}</p>
          {lastSavedAt && (
            <p className="mt-1 text-[11px] uppercase tracking-[0.14em] opacity-80">
              Last published: {new Date(lastSavedAt).toLocaleString()}
            </p>
          )}
        </div>
      </div>

      {/* save / discard */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onSave}
          disabled={busy || !dirty}
          className="inline-flex items-center gap-2 rounded-xl border border-gold/50 bg-gradient-to-b from-[#caa64f] to-[#8f7134] px-6 py-3.5 font-cinzel text-sm font-black uppercase tracking-[0.18em] text-[#221a08] shadow-[0_10px_30px_-10px_rgba(202,166,79,0.6)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
          {busy ? 'Publishing…' : 'Save & Publish'}
        </button>
        <button
          type="button"
          onClick={onDiscard}
          disabled={busy || !dirty}
          className="rounded-xl border border-iron px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-bone-dim transition-colors hover:text-bone disabled:cursor-not-allowed disabled:opacity-40"
        >
          Discard changes
        </button>
        {!dirty && (
          <span className="inline-flex items-center gap-2 text-[12px] text-[#8fd6a0]">
            <CheckCircle2 className="h-4 w-4" /> Everything is published.
          </span>
        )}
      </div>

      {/* backup */}
      <div className="mt-8 rounded-xl border border-iron bg-ink-2/80 p-4 sm:p-5">
        <h3 className="font-cinzel text-[15px] font-bold text-bone">Backup & Restore</h3>
        <p className="mt-1 mb-3 text-[12px] text-bone-dim">
          Download a snapshot of everything in the editor. Restoring loads the file back into the
          editor — it only goes live when you press Save &amp; Publish.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={downloadBackup}
            className="inline-flex items-center gap-2 rounded-lg border border-crimson-2/60 bg-crimson/40 px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-2 transition-colors hover:bg-crimson/70">
            <Download className="h-4 w-4" /> Download backup (.json)
          </button>
          <button type="button" onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-iron px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-bone-dim transition-colors hover:text-bone">
            <Upload className="h-4 w-4" /> Restore from backup
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={uploadBackup} />
        </div>
      </div>

      {/* danger zone */}
      <div className="mt-6 rounded-xl border border-[#5a2c2c] bg-[#1d1010]/60 p-4 sm:p-5">
        <h3 className="flex items-center gap-2 font-cinzel text-[15px] font-bold text-[#f0b9b9]">
          <AlertTriangle className="h-4 w-4" /> Danger zone — reset to defaults
        </h3>
        <p className="mt-1 mb-3 text-[12px] leading-snug text-[#d9a9a9]/80">
          Wipes the published content and puts the original built-in festival copy back for every
          visitor. Your uploaded photos stay in storage but will no longer be referenced.
        </p>
        <button type="button" onClick={factoryReset} disabled={resetting}
          className="inline-flex items-center gap-2 rounded-lg border border-[#8a4444] bg-[#3a1d1d] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f0b9b9] transition-colors hover:bg-[#4a2424] disabled:opacity-60">
          {resetting ? <Loader2 className="h-4 w-4 animate-spin" /> : <AlertTriangle className="h-4 w-4" />}
          Reset everything to factory defaults
        </button>
      </div>
    </div>
  );
}
