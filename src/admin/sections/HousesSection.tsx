import { useState } from 'react';
import { Plus, AlertTriangle } from 'lucide-react';
import type { SiteContent } from '../../content/defaultContent';
import type { HouseDetails } from '../../data/houseDetails';
import {
  Card,
  Field,
  SectionHeader,
  Text,
  Area,
  Num,
  StringList,
  ImageInput,
  addItemButtonClass,
} from '../fields';
import type { SectionProps } from '../types';

const emptyDetails = (): HouseDetails => ({
  code: '',
  epithet: '',
  membersLabel: '',
  foundingPurpose: '',
  pillars: [],
  president: { name: '', role: '', title: '', image: '', quote: '' },
  coreMembers: [],
  moments: [],
});

/** Guarantees the draft has a details record for `id`, then returns it for mutation. */
const ensureDetails = (d: SiteContent, id: string): HouseDetails => {
  if (!d.houseDetails) d.houseDetails = {};
  if (!d.houseDetails[id]) d.houseDetails[id] = emptyDetails();
  if (!Array.isArray(d.houseDetails[id].pillars)) d.houseDetails[id].pillars = [];
  if (!Array.isArray(d.houseDetails[id].coreMembers)) d.houseDetails[id].coreMembers = [];
  if (!Array.isArray(d.houseDetails[id].moments)) d.houseDetails[id].moments = [];
  if (!d.houseDetails[id].president) {
    d.houseDetails[id].president = { name: '', role: '', title: '', image: '', quote: '' };
  }
  return d.houseDetails[id];
};

export default function HousesSection({ draft, patch }: SectionProps) {
  const houses = draft.houses;
  const [activeId, setActiveId] = useState<string>(houses[0]?.id ?? '');
  const index = Math.max(0, houses.findIndex((h) => h.id === activeId));
  const house = houses[index];
  const details = draft.houseDetails?.[house?.id];

  if (!house) {
    return (
      <div>
        <SectionHeader title="The Four Great Houses" blurb="No houses configured." />
        <button type="button" className={addItemButtonClass} onClick={() =>
          patch((d) => {
            d.houses.push(makeNewHouse());
            d.houseDetails[d.houses[d.houses.length - 1].id] = emptyDetails();
          })
        }>
          <Plus className="h-4 w-4" /> Add the first house
        </button>
      </div>
    );
  }

  const setHouse = (fn: (h: SiteContent['houses'][number]) => void) =>
    patch((d) => fn(d.houses[index]));
  const setDetails = (fn: (hd: HouseDetails) => void) =>
    patch((d) => fn(ensureDetails(d, house.id)));

  const removeHouse = () => {
    if (!window.confirm(`Remove "${house.name}" and all of its chronicle details? Segments linked to this house keep their text but lose the house link. This cannot be undone.`)) return;
    patch((d) => {
      const id = d.houses[index].id;
      d.houses.splice(index, 1);
      delete d.houseDetails[id];
    });
    const rest = draft.houses.filter((h) => h.id !== house.id);
    setActiveId(rest[0]?.id ?? '');
  };

  const addHouse = () => {
    const nh = makeNewHouse();
    patch((d) => {
      d.houses.push(nh);
      d.houseDetails[nh.id] = emptyDetails();
    });
    setActiveId(nh.id);
  };

  return (
    <div>
      <SectionHeader
        title="The Four Great Houses"
        blurb="Each club of Chittagong College gets a house identity here — name, motto, sigil, logo, lore, achievements and the people shown on the Clubs page. Club crest images live on the Clubs page, the Home cards and the footer."
      />

      {/* house switcher */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {houses.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => setActiveId(h.id)}
            className={`rounded-lg border px-3 py-2 font-cinzel text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
              h.id === house.id
                ? 'border-gold bg-crimson/50 text-gold-2'
                : 'border-iron bg-ink-2 text-bone-dim hover:text-bone'
            }`}
          >
            {h.shortName || h.name}
          </button>
        ))}
        <button type="button" onClick={addHouse} className={addItemButtonClass}>
          <Plus className="h-4 w-4" /> Add house
        </button>
      </div>

      <div className="space-y-5">
        {/* ---------------- identity card ---------------- */}
        <Card
          title={`Identity — ${house.shortName || house.name}`}
          subtitle="Shown on Home cards, Clubs page, footer & quiz"
          onRemove={houses.length > 1 ? removeHouse : undefined}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Full club name">
              <Text value={house.name} onChange={(v) => setHouse((h) => { h.name = v; })} />
            </Field>
            <Field label="Short name" hint='Card headings — e.g. "The Muses".'>
              <Text value={house.shortName} onChange={(v) => setHouse((h) => { h.shortName = v; })} />
            </Field>
            <Field label="House name" hint='The Game-of-Thrones title — e.g. "House Lannister".'>
              <Text value={house.houseName} onChange={(v) => setHouse((h) => { h.houseName = v; })} />
            </Field>
            <Field label="Motto">
              <Text value={house.motto} onChange={(v) => setHouse((h) => { h.motto = v; })} />
            </Field>
            <Field label="Sigil" hint='e.g. "The Golden Lion"'>
              <Text value={house.sigil} onChange={(v) => setHouse((h) => { h.sigil = v; })} />
            </Field>
            <Field label="Founded (year)">
              <Text value={house.founded} onChange={(v) => setHouse((h) => { h.founded = v; })} />
            </Field>
            <Field label="Members shown" hint="Number used in the stats bar.">
              <Num min={0} value={house.memberCount} onChange={(v) => setHouse((h) => { h.memberCount = v; })} />
            </Field>
            <Field label="House points" hint="The leaderboard points shown on the Clubs page.">
              <Num min={0} value={house.points} onChange={(v) => setHouse((h) => { h.points = v; })} />
            </Field>
            <Field label="Trophies label" hint='Free text, e.g. "40+".'>
              <Text value={house.trophiesWon} onChange={(v) => setHouse((h) => { h.trophiesWon = v; })} />
            </Field>
          </div>

          <Field label="Logo / crest" hint="Used on house cards and the quiz result screen.">
            <ImageInput value={house.logo} onChange={(v) => setHouse((h) => { h.logo = v; })} />
          </Field>

          <Field label="Lore" hint="The story of the club — shown in the archive modal and lore sections.">
            <Area rows={4} value={house.lore} onChange={(v) => setHouse((h) => { h.lore = v; })} />
          </Field>

          <Field label="Achievements" hint="One per line — shown as the house’s honours list.">
            <StringList
              values={house.achievements}
              onChange={(v) => setHouse((h) => { h.achievements = v; })}
              placeholder="Champions – CUSD Nationals 2026"
              addLabel="Add achievement"
            />
          </Field>

          <div className="grid gap-3 md:grid-cols-3">
            <Field label="Facebook URL">
              <Text value={house.links?.facebook ?? ''} onChange={(v) => setHouse((h) => { h.links = { ...h.links, facebook: v }; })} />
            </Field>
            <Field label="Instagram URL" hint="Optional — leave empty to hide.">
              <Text value={house.links?.instagram ?? ''} onChange={(v) => setHouse((h) => { h.links = { ...h.links, instagram: v }; })} />
            </Field>
            <Field label="Website URL" hint="Optional — leave empty to hide.">
              <Text value={house.links?.website ?? ''} onChange={(v) => setHouse((h) => { h.links = { ...h.links, website: v }; })} />
            </Field>
          </div>
        </Card>

        {/* ---------------- chronicle (clubs page) ---------------- */}
        <Card title="House Chronicle" subtitle="Clubs page — epithet, pillars, leaders & moments">
          {details ? (
            <>
              <div className="grid gap-4 md:grid-cols-3">
                <Field label="Code" hint='e.g. "CCPAC"'>
                  <Text value={details.code} onChange={(v) => setDetails((hd) => { hd.code = v; })} />
                </Field>
                <Field label="Epithet" hint='e.g. "Keepers of the Cold Stars"'>
                  <Text value={details.epithet} onChange={(v) => setDetails((hd) => { hd.epithet = v; })} />
                </Field>
                <Field label="Members label" hint='Overrides the number — e.g. "250+". Leave empty to auto-generate.'>
                  <Text value={details.membersLabel ?? ''} onChange={(v) => setDetails((hd) => { hd.membersLabel = v; })} />
                </Field>
              </div>

              <Field label="Why the house exists">
                <Area rows={3} value={details.foundingPurpose}
                  onChange={(v) => setDetails((hd) => { hd.foundingPurpose = v; })} />
              </Field>

              {/* pillars */}
              <div>
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-bone-dim">
                  Pillars (title + text)
                </span>
                <div className="space-y-2">
                  {details.pillars.map((p, i) => (
                    <div key={i} className="grid gap-2 rounded-lg border border-iron bg-ink p-2 md:grid-cols-[1fr_2fr_auto]">
                      <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
                        placeholder="Pillar title" value={p.title}
                        onChange={(e) => setDetails((hd) => { hd.pillars[i].title = e.target.value; })} />
                      <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
                        placeholder="What it means" value={p.text}
                        onChange={(e) => setDetails((hd) => { hd.pillars[i].text = e.target.value; })} />
                      <button type="button" aria-label="Remove pillar"
                        className="rounded-md border border-[#5a2c2c] px-3 text-[#d99] hover:text-[#f0b9b9]"
                        onClick={() => setDetails((hd) => { hd.pillars.splice(i, 1); })}>
                        ✕
                      </button>
                    </div>
                  ))}
                  <button type="button" className={addItemButtonClass}
                    onClick={() => setDetails((hd) => { hd.pillars.push({ title: '', text: '' }); })}>
                    <Plus className="h-4 w-4" /> Add pillar
                  </button>
                </div>
              </div>

              {/* president */}
              <PersonFields
                label="House leader (president)"
                person={details.president}
                onChange={(person) => setDetails((hd) => { hd.president = person; })}
                withQuote
              />

              {/* core members */}
              <div>
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-bone-dim">
                  Core members
                </span>
                <div className="space-y-3">
                  {details.coreMembers.map((m, i) => (
                    <PersonFields
                      key={i}
                      label={`Member ${i + 1}`}
                      person={m}
                      onChange={(person) => setDetails((hd) => { hd.coreMembers[i] = person; })}
                      onRemove={() => setDetails((hd) => { hd.coreMembers.splice(i, 1); })}
                    />
                  ))}
                  <button type="button" className={addItemButtonClass}
                    onClick={() => setDetails((hd) => {
                      hd.coreMembers.push({ name: '', role: '', title: '', image: '' });
                    })}>
                    <Plus className="h-4 w-4" /> Add member
                  </button>
                </div>
              </div>

              {/* moments gallery */}
              <div>
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-bone-dim">
                  Moments (photo gallery)
                </span>
                <div className="space-y-3">
                  {details.moments.map((m, i) => (
                    <div key={i} className="space-y-2 rounded-lg border border-iron bg-ink p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-cinzel text-[10px] uppercase tracking-[0.2em] text-ash">Moment {i + 1}</span>
                        <button type="button" aria-label="Remove moment"
                          className="rounded-md border border-[#5a2c2c] px-2.5 py-1 text-xs text-[#d99] hover:text-[#f0b9b9]"
                          onClick={() => setDetails((hd) => { hd.moments.splice(i, 1); })}>
                          Remove
                        </button>
                      </div>
                      <ImageInput value={m.img} onChange={(v) => setDetails((hd) => { hd.moments[i].img = v; })} />
                      <div className="grid gap-2 md:grid-cols-2">
                        <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
                          placeholder="Moment title" value={m.title}
                          onChange={(e) => setDetails((hd) => { hd.moments[i].title = e.target.value; })} />
                        <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
                          placeholder="Short caption" value={m.caption}
                          onChange={(e) => setDetails((hd) => { hd.moments[i].caption = e.target.value; })} />
                      </div>
                    </div>
                  ))}
                  <button type="button" className={addItemButtonClass}
                    onClick={() => setDetails((hd) => {
                      hd.moments.push({ img: '', title: '', caption: '' });
                    })}>
                    <Plus className="h-4 w-4" /> Add moment
                  </button>
                </div>
              </div>
            </>
          ) : (
            <p className="flex items-center gap-2 text-sm text-[#f0c987]">
              <AlertTriangle className="h-4 w-4" /> No chronicle record yet — it will be created automatically on first save.
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}

const makeNewHouse = (): SiteContent['houses'][number] => ({
  id: `house-${Math.random().toString(36).slice(2, 9)}`,
  name: 'New Club (ABBR)',
  shortName: 'New Club',
  houseName: 'House Newcomer',
  motto: 'Unwritten Motto',
  sigil: 'The Unmarked Banner',
  iconName: 'Shield',
  logo: '',
  colorScheme: {
    primary: '#145e62',
    secondary: '#17686e',
    border: 'border-crimson/50',
    glow: 'shadow-crimson/40',
    bgGradient: 'from-ink-3/80 via-ink-2/90 to-ink/80',
    accent: 'text-crimson-2',
  },
  lore: 'Tell the story of this house…',
  founded: String(new Date().getFullYear()),
  achievements: [],
  memberCount: 0,
  points: 0,
  trophiesWon: '0',
  links: { facebook: '', instagram: '', website: '' },
});

const PersonFields: React.FC<{
  label: string;
  person: { name: string; role: string; title: string; image: string; quote?: string };
  onChange: (p: { name: string; role: string; title: string; image: string; quote?: string }) => void;
  onRemove?: () => void;
  withQuote?: boolean;
}> = ({ label, person, onChange, onRemove, withQuote }) => (
  <div className="space-y-2 rounded-lg border border-iron bg-ink p-3">
    <div className="flex items-center justify-between gap-2">
      <span className="font-cinzel text-[10px] uppercase tracking-[0.2em] text-ash">{label}</span>
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label="Remove member"
          className="rounded-md border border-[#5a2c2c] px-2.5 py-1 text-xs text-[#d99] hover:text-[#f0b9b9]">
          Remove
        </button>
      )}
    </div>
    <div className="grid gap-2 md:grid-cols-2">
      <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
        placeholder="Full name" value={person.name}
        onChange={(e) => onChange({ ...person, name: e.target.value })} />
      <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
        placeholder="Role, e.g. “President, CCPS”" value={person.role}
        onChange={(e) => onChange({ ...person, role: e.target.value })} />
    </div>
    <input className="w-full rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
      placeholder="Card title, e.g. “The Keeper of Light”" value={person.title}
      onChange={(e) => onChange({ ...person, title: e.target.value })} />
    <ImageInput value={person.image} onChange={(v) => onChange({ ...person, image: v })}
      hint="Portrait photo (~square). Leave empty to show a monogram instead." />
    {withQuote && (
      <textarea rows={2} className="w-full rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
        placeholder="Optional quote shown on the leader card" value={person.quote ?? ''}
        onChange={(e) => onChange({ ...person, quote: e.target.value })} />
    )}
  </div>
);
