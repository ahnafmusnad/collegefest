import { Plus, Crown } from 'lucide-react';
import {
  Card,
  Field,
  SectionHeader,
  Text,
  Area,
  Select,
  ImageInput,
  addItemButtonClass,
} from '../fields';
import type { SectionProps } from '../types';
import type { OrganizerMember } from '../../types';

const CATEGORY_OPTIONS = [
  { value: 'council', label: 'Council (core leadership)' },
  { value: 'steward', label: 'Steward (administration)' },
  { value: 'guard', label: 'Guard (operations / logistics)' },
  { value: 'advisory', label: 'Advisory (patrons & principal)' },
];

const SOCIAL_KEYS = ['linkedin', 'facebook', 'email'] as const;

export default function CouncilSection({ draft, patch }: SectionProps) {
  const members = draft.smallCouncil;
  const protector = draft.protector;

  const setProtector = (fn: (m: OrganizerMember) => void) =>
    patch((d) => fn(d.protector));
  const setMember = (i: number, fn: (m: OrganizerMember) => void) =>
    patch((d) => fn(d.smallCouncil[i]));
  const move = (i: number, dir: -1 | 1) =>
    patch((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.smallCouncil.length) return;
      [d.smallCouncil[i], d.smallCouncil[j]] = [d.smallCouncil[j], d.smallCouncil[i]];
    });
  const remove = (i: number) =>
    patch((d) => {
      d.smallCouncil.splice(i, 1);
    });
  const add = () =>
    patch((d) => {
      d.smallCouncil.push({
        id: `council-${Math.random().toString(36).slice(2, 9)}`,
        name: 'New Organizer',
        gotTitle: '',
        modernRole: '',
        category: 'steward',
        batch: 'Organizing Committee',
        department: 'Carnaval da Chittagong College',
        houseAllegiance: '',
        quote: '',
        image: '',
        socials: {},
      });
    });

  return (
    <div>
      <SectionHeader
        title="The Small Council — Organizers"
        blurb="Everyone shown on the Organizers page: the Chief Patron in the High Seat, then the council reel. Portraits, roles, quotes and contact links are all editable here."
      />

      {/* ------- chief patron ------- */}
      <Card title="The High Seat — Chief Patron" subtitle="Shown alone above the council reel">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-gold/80">
          <Crown className="h-3.5 w-3.5" /> Protector of the Realm
        </div>
        <MemberFields
          member={protector}
          onChange={(fn) => setProtector(fn)}
        />
      </Card>

      {/* ------- council reel ------- */}
      <div className="mt-6 space-y-4">
        {members.map((m, i) => (
          <Card
            key={m.id}
            title={m.name || 'Unnamed organizer'}
            subtitle={m.modernRole || m.gotTitle || undefined}
            onMoveUp={i > 0 ? () => move(i, -1) : undefined}
            onMoveDown={i < members.length - 1 ? () => move(i, 1) : undefined}
            onRemove={() => {
              if (window.confirm(`Remove “${m.name}” from the organizers?`)) remove(i);
            }}
          >
            <MemberFields member={m} onChange={(fn) => setMember(i, fn)} />
          </Card>
        ))}
        <button type="button" onClick={add} className={addItemButtonClass}>
          <Plus className="h-4 w-4" /> Add an organizer
        </button>
      </div>
    </div>
  );
}

const MemberFields: React.FC<{
  member: OrganizerMember;
  onChange: (fn: (m: OrganizerMember) => void) => void;
}> = ({ member, onChange }) => (
  <>
    <div className="grid gap-4 md:grid-cols-2">
      <Field label="Full name">
        <Text value={member.name} onChange={(v) => onChange((m) => { m.name = v; })} />
      </Field>
      <Field label="Display role" hint="Shown on the card — e.g. “President, CCPS”. Used for cards and filtering.">
        <Text value={member.modernRole} onChange={(v) => onChange((m) => { m.modernRole = v; if (!m.gotTitle) m.gotTitle = v; })} />
      </Field>
      <Field label="In-world title" hint="Optional — the Game-of-Thrones style title. Defaults to the display role.">
        <Text value={member.gotTitle} onChange={(v) => onChange((m) => { m.gotTitle = v; })} />
      </Field>
      <Field label="Council category">
        <Select value={member.category} options={CATEGORY_OPTIONS}
          onChange={(v) => onChange((m) => { m.category = v as OrganizerMember['category']; })} />
      </Field>
      <Field label="Batch / group">
        <Text value={member.batch} onChange={(v) => onChange((m) => { m.batch = v; })} />
      </Field>
      <Field label="Department">
        <Text value={member.department} onChange={(v) => onChange((m) => { m.department = v; })} />
      </Field>
    </div>
    <Field label="House allegiance / affiliation">
      <Text value={member.houseAllegiance} onChange={(v) => onChange((m) => { m.houseAllegiance = v; })} />
    </Field>
    <Field label="Quote">
      <Area rows={2} value={member.quote} onChange={(v) => onChange((m) => { m.quote = v; })} />
    </Field>
    <Field label="Portrait">
      <ImageInput value={member.image} onChange={(v) => onChange((m) => { m.image = v; })}
        hint="Portrait photo. Leave empty to show the monogram (initials) instead." />
    </Field>
    <div className="grid gap-3 md:grid-cols-3">
      {SOCIAL_KEYS.map((key) => (
        <Field key={key} label={key === 'email' ? 'Email' : key === 'linkedin' ? 'LinkedIn URL' : 'Facebook URL'}>
          <Text
            value={member.socials?.[key] ?? ''}
            onChange={(v) => onChange((m) => { m.socials = { ...m.socials, [key]: v || undefined }; })}
            placeholder={key === 'email' ? 'name@example.com' : 'https://…'}
          />
        </Field>
      ))}
    </div>
  </>
);
