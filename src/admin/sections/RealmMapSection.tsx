import { Field, SectionHeader, Text, Area, Num, Select } from '../fields';
import type { SectionProps } from '../types';

const PAGE_LABELS: Record<string, string> = {
  home: 'Home',
  description: 'Chronicle (Description)',
  clubs: 'Clubs',
  segments: 'Segments',
  sponsorships: 'Sponsorships',
  organizers: 'Organizers',
  qna: 'Questions & Answers',
};

const ANCHOR_OPTIONS = [
  { value: 'left', label: 'Label left of pin' },
  { value: 'right', label: 'Label right of pin' },
  { value: 'top', label: 'Label above pin' },
  { value: 'bottom', label: 'Label below pin' },
];
const KIND_OPTIONS = [
  { value: 'land', label: 'Land seat' },
  { value: 'sea', label: 'Sea seat' },
];
const ICON_OPTIONS = ['Crown', 'Scroll', 'Shield', 'Swords', 'Coins', 'Users'].map((v) => ({ value: v, label: v }));

/** The navigable seats on the realm map shown by the Menu button. */
export default function RealmMapSection({ draft, patch }: SectionProps) {
  const nodes = draft.realmNodes;

  return (
    <div>
      <SectionHeader
        title="Realm Map (Menu)"
        blurb="The Game-of-Thrones map that opens from the Menu button. Rename the seats, re-word their cartouche blurbs, or nudge pins. Coordinates are percentages of the map artwork (0–100)."
      />
      <div className="space-y-4">
        {nodes.map((n, i) => (
          <div key={n.page} className="rounded-xl border border-iron bg-ink-2/80 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="font-cinzel text-[11px] font-bold uppercase tracking-[0.2em] text-gold-2">
                {PAGE_LABELS[n.page] ?? n.page}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-ash">unlocks “{n.page}” page</span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <Field label="Seat name (on the map)">
                <Text value={n.name} onChange={(v) => patch((d) => { d.realmNodes[i].name = v; })} />
              </Field>
              <Field label="Alias">
                <Text value={n.alias} onChange={(v) => patch((d) => { d.realmNodes[i].alias = v; })} />
              </Field>
            </div>
            <div className="mt-3">
              <Field label="Blurb (cartouche)">
                <Area rows={2} value={n.blurb} onChange={(v) => patch((d) => { d.realmNodes[i].blurb = v; })} />
              </Field>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-6">
              <Field label="Icon">
                <Select value={n.icon} options={ICON_OPTIONS} onChange={(v) => patch((d) => { d.realmNodes[i].icon = v; })} />
              </Field>
              <Field label="Kind">
                <Select value={n.kind} options={KIND_OPTIONS} onChange={(v) => patch((d) => { d.realmNodes[i].kind = v as typeof n.kind; })} />
              </Field>
              <Field label="Pin X %">
                <Num min={0} max={100} step={0.5} value={n.x} onChange={(v) => patch((d) => { d.realmNodes[i].x = v; })} />
              </Field>
              <Field label="Pin Y %">
                <Num min={0} max={100} step={0.5} value={n.y} onChange={(v) => patch((d) => { d.realmNodes[i].y = v; })} />
              </Field>
              <Field label="Label offset X">
                <Num min={-30} max={30} step={0.5} value={n.lx} onChange={(v) => patch((d) => { d.realmNodes[i].lx = v; })} />
              </Field>
              <Field label="Label offset Y">
                <Num min={-30} max={30} step={0.5} value={n.ly} onChange={(v) => patch((d) => { d.realmNodes[i].ly = v; })} />
              </Field>
            </div>
            <div className="mt-3">
              <Field label="Label anchor">
                <Select value={n.anchor} options={ANCHOR_OPTIONS} onChange={(v) => patch((d) => { d.realmNodes[i].anchor = v as typeof n.anchor; })} />
              </Field>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
