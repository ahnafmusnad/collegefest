import { ExternalLink, Globe, Link2, Plus, User, Users } from 'lucide-react';
import {
  Card,
  Field,
  SectionHeader,
  Text,
  Area,
  Num,
  Check,
  Select,
  StringList,
  addItemButtonClass,
} from '../fields';
import type { SectionProps } from '../types';
import type { Segment, SegmentGroupKey } from '../../types';
import {
  resolvePreRegisterUrl,
  resolveSegmentGroup,
  SEGMENT_GROUP_OPTIONS,
  SEGMENT_GROUP_META,
} from '../../utils/segments';

const CATEGORY_OPTIONS = [
  { value: 'Debate', label: 'Debate' },
  { value: 'Science & Tech', label: 'Science & Tech' },
  { value: 'Language & Literature', label: 'Language & Literature' },
  { value: 'Culture & Arts', label: 'Culture & Arts' },
  { value: 'Gaming & Fun', label: 'Gaming & Fun' },
  { value: 'Online', label: 'Online' },
];

/* The three banners on the Segments page — this is what decides which card
   a competition appears under, not its subject category. */
const GROUP_OPTIONS = SEGMENT_GROUP_OPTIONS.map((o) => ({ value: o.value, label: o.label }));

const GROUP_BADGE: Record<SegmentGroupKey, { icon: React.ReactNode; className: string }> = {
  group: { icon: <Users className="h-3 w-3" />, className: 'border-crimson/60 bg-crimson/30 text-[#e7b3b3]' },
  solo: { icon: <User className="h-3 w-3" />, className: 'border-gold/60 bg-gold/20 text-gold-2' },
  online: { icon: <Globe className="h-3 w-3" />, className: 'border-[#5bc9d6]/60 bg-[#5bc9d6]/15 text-[#8ce8f2]' },
};

export default function SegmentsSection({ draft, patch }: SectionProps) {
  const segments = draft.segments;
  const houseOptions = draft.houses.map((h) => ({ value: h.id, label: h.shortName || h.name }));

  const update = (i: number, fn: (s: Segment) => void) =>
    patch((d) => fn(d.segments[i]));
  const move = (i: number, dir: -1 | 1) =>
    patch((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.segments.length) return;
      [d.segments[i], d.segments[j]] = [d.segments[j], d.segments[i]];
    });
  const remove = (i: number) =>
    patch((d) => {
      d.segments.splice(i, 1);
    });
  const add = () =>
    patch((d) => {
      d.segments.push({
        id: `seg-${Math.random().toString(36).slice(2, 9)}`,
        title: 'New Segment',
        gotTitle: 'The New Trial',
        houseId: d.houses[0]?.id ?? '',
        category: 'Culture & Arts',
        segmentGroup: 'online',
        preRegisterLink: '',
        prizePool: '',
        goldDragons: 1000,
        teamSize: 'Solo',
        entryFee: 'Tickify Pass',
        venue: 'Chittagong College',
        date: 'December 25, 2026',
        time: 'TBA',
        description: '',
        rules: [],
        judgingCriteria: [],
        tags: [],
        isFeatured: false,
      });
    });

  return (
    <div>
      <SectionHeader
        title="Segments & Trials"
        blurb="Every competition on the Segments page — name, host house, trial group, pre-registration link (for Group Segments), prize, schedule, rules and judging criteria. “Trial group” decides which banner (Group, Solo or Online) the segment appears under; “Category” is its subject. Segment IDs stay fixed in the background, so re-ordering here is safe."
      />

      {/* Which segments sit in which banner, at a glance */}
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        {(['group', 'solo', 'online'] as SegmentGroupKey[]).map((key) => {
          const inGroup = segments.filter((s) => resolveSegmentGroup(s) === key);
          const preRegReadyCount =
            key === 'group'
              ? inGroup.filter((s) => Boolean(resolvePreRegisterUrl(s.preRegisterLink))).length
              : 0;
          return (
            <div key={key} className="rounded-xl border border-iron bg-ink-2/70 p-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] border-iron text-bone-dim">
                  {GROUP_BADGE[key].icon}
                  {SEGMENT_GROUP_META[key].label}
                </div>
                {key === 'group' && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#5bc9d6]/40 bg-[#5bc9d6]/10 px-2 py-0.5 text-[10px] font-semibold text-[#8ce8f2]">
                    <Link2 className="h-2.5 w-2.5" />
                    {preRegReadyCount}/{inGroup.length} pre-reg links
                  </span>
                )}
              </div>
              <p className="mt-2 text-2xl font-semibold text-gold-2 leading-none">{inGroup.length}</p>
              <p className="mt-1 text-[11px] leading-snug text-bone-dim">
                {SEGMENT_GROUP_META[key].description}
              </p>
              <p className="mt-2 text-[11px] leading-snug text-ash">
                {inGroup.map((s) => s.title || 'Untitled').join(' · ') || 'No segments yet'}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mb-6 space-y-4">
        <Card title="Registration fees" subtitle="Displayed on the Segments page">
          {draft.registrationFees.map((fee, i) => (
            <div key={i} className="grid gap-2 sm:grid-cols-[1fr_150px_auto] sm:items-end">
              <Field label="Description"><Text value={fee.label} onChange={v => patch(d => { d.registrationFees[i].label = v; })} /></Field>
              <Field label="Amount"><Text value={fee.amount} onChange={v => patch(d => { d.registrationFees[i].amount = v; })} /></Field>
              <button type="button" onClick={() => patch(d => { d.registrationFees.splice(i, 1); })} className="border border-iron px-3 py-2 text-xs text-bone-dim hover:text-white" aria-label={`Remove fee ${fee.label}`}>Remove</button>
            </div>
          ))}
          <button type="button" onClick={() => patch(d => { d.registrationFees.push({ label: '', amount: '' }); })} className={addItemButtonClass}><Plus className="h-4 w-4" /> Add fee</button>
        </Card>

        <Card title="Solo packages" subtitle="Bundle offers shown inside the Solo Segments banner">
          {draft.soloPackages.map((pkg, i) => (
            <div key={i} className="grid gap-2 sm:grid-cols-[1fr_150px_auto] sm:items-end">
              <Field label="Description"><Text value={pkg.label} onChange={v => patch(d => { d.soloPackages[i].label = v; })} /></Field>
              <Field label="Amount"><Text value={pkg.amount} onChange={v => patch(d => { d.soloPackages[i].amount = v; })} /></Field>
              <button type="button" onClick={() => patch(d => { d.soloPackages.splice(i, 1); })} className="border border-iron px-3 py-2 text-xs text-bone-dim hover:text-white" aria-label={`Remove package ${pkg.label}`}>Remove</button>
            </div>
          ))}
          <button type="button" onClick={() => patch(d => { d.soloPackages.push({ label: '', amount: '' }); })} className={addItemButtonClass}><Plus className="h-4 w-4" /> Add package</button>
        </Card>
      </div>

      <div className="space-y-4">
        {segments.map((seg, i) => {
          const groupKey = resolveSegmentGroup(seg);
          const isGroup = groupKey === 'group';
          const preRegHref = isGroup ? resolvePreRegisterUrl(seg.preRegisterLink) : null;
          const subtitle = isGroup
            ? `${SEGMENT_GROUP_META[groupKey].label} · ${seg.category} · ${
                preRegHref ? 'Pre-reg link set' : 'No pre-reg link yet'
              }`
            : `${SEGMENT_GROUP_META[groupKey].label} · ${seg.category}`;

          return (
            <Card
              key={seg.id}
              title={seg.title || 'Untitled segment'}
              subtitle={subtitle}
              onMoveUp={i > 0 ? () => move(i, -1) : undefined}
              onMoveDown={i < segments.length - 1 ? () => move(i, 1) : undefined}
              onRemove={() => {
                if (window.confirm(`Remove “${seg.title}” from the Segments page?`)) remove(i);
              }}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Segment name">
                  <Text value={seg.title} onChange={(v) => update(i, (s) => { s.title = v; })} />
                </Field>
                <Field label="In-world subtitle" hint='Shown under the name, e.g. "The Grand Tourney of Silver Tongues".'>
                  <Text value={seg.gotTitle} onChange={(v) => update(i, (s) => { s.gotTitle = v; })} />
                </Field>
                <Field label="Hosted by (house)">
                  <Select value={seg.houseId} onChange={(v) => update(i, (s) => { s.houseId = v; })} options={houseOptions} />
                </Field>
                <Field label="Category" hint="The subject the trial belongs to — shown as a chip on the rules card.">
                  <Select value={seg.category} onChange={(v) => update(i, (s) => { s.category = v as Segment['category']; })} options={CATEGORY_OPTIONS} />
                </Field>
                <Field label="Trial group" hint="Which banner it appears under on the Segments page: group (team, on-ground), solo (individual, on-ground) or online.">
                  <div className="flex items-center gap-2">
                    <Select
                      value={groupKey}
                      onChange={(v) => update(i, (s) => { s.segmentGroup = v as SegmentGroupKey; })}
                      options={GROUP_OPTIONS}
                    />
                    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${GROUP_BADGE[groupKey].className}`}>
                      {GROUP_BADGE[groupKey].icon}
                      {SEGMENT_GROUP_META[groupKey].label.split(' ')[0]}
                    </span>
                  </div>
                </Field>
                <Field label="Prize pool" hint='e.g. "Valyrian Steel Crest & Gold Medal"'>
                  <Text value={seg.prizePool} onChange={(v) => update(i, (s) => { s.prizePool = v; })} />
                </Field>
                <Field label="Gold dragons" hint="The in-world point value shown on the card.">
                  <Num min={0} step={50} value={seg.goldDragons} onChange={(v) => update(i, (s) => { s.goldDragons = v; })} />
                </Field>
                <Field label="Team size">
                  <Text value={seg.teamSize} onChange={(v) => update(i, (s) => { s.teamSize = v; })} />
                </Field>
                <Field label="Duration" hint='Optional, e.g. "1.5 Hours" or "5 min / participant".'>
                  <Text value={seg.duration ?? ''} onChange={(v) => update(i, (s) => { s.duration = v; })} placeholder="1.5 Hours" />
                </Field>
                <Field label="Format" hint='Optional, e.g. "Bangla Asian Parliamentary" or "Buzzer Rounds".'>
                  <Text value={seg.format ?? ''} onChange={(v) => update(i, (s) => { s.format = v; })} placeholder="Buzzer Rounds" />
                </Field>
                <Field label="Registration fee" hint='Shown as a box in the segment details modal, e.g. "300 TK". Leave blank to hide.'>
                  <Text value={seg.entryFee} onChange={(v) => update(i, (s) => { s.entryFee = v; })} />
                </Field>
                <Field label="Venue">
                  <Text value={seg.venue} onChange={(v) => update(i, (s) => { s.venue = v; })} />
                </Field>
                <Field label="Date">
                  <Text value={seg.date} onChange={(v) => update(i, (s) => { s.date = v; })} />
                </Field>
                <Field label="Time" hint="Leave as “TBA” until the hour is announced — visitors then see “TBA”, never a guessed time.">
                  <Text value={seg.time} onChange={(v) => update(i, (s) => { s.time = v; })} placeholder="TBA" />
                </Field>
              </div>

              {isGroup && (
                <div className="rounded-lg border border-[#5bc9d6]/40 bg-[#145e62]/15 p-3.5">
                  <Field
                    label="Pre-registration link (Group Segment)"
                    hint="Used by the “Pre-Register” button to the right of “TBA” on this Group Segment (and in its rules modal). Paste the full form/registration URL; leave blank until it is ready."
                  >
                    <div className="flex items-center gap-2">
                      <Text
                        value={seg.preRegisterLink ?? ''}
                        onChange={(v) => update(i, (s) => { s.preRegisterLink = v; })}
                        placeholder="https://forms.gle/…"
                      />
                      {preRegHref && (
                        <a
                          href={preRegHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open link in a new tab to test it"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-iron bg-ink px-3 py-2 text-xs font-semibold text-gold-2 hover:border-[#5bc9d6] transition-colors"
                        >
                          Test
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                    {(seg.preRegisterLink ?? '').trim().length > 0 && !preRegHref && (
                      <span className="mt-1 block text-[11px] text-[#f0c987]">
                        That doesn’t look like a valid web link yet — paste a full URL like https://forms.gle/…
                      </span>
                    )}
                  </Field>
                </div>
              )}

              <Field label="Description" hint="Shown on the segment card and inside the segment details modal.">
                <Area rows={3} value={seg.description} onChange={(v) => update(i, (s) => { s.description = v; })} />
              </Field>

              <Field label="Categories & eligibility (one per line)" hint='e.g. "Junior: Class 8–10 & O Levels", "Senior: HSC 26, 27, 28 & A Levels".'>
                <StringList
                  values={seg.categories ?? []}
                  onChange={(v) => update(i, (s) => { s.categories = v; })}
                  placeholder="Junior: Class 8–10 & O Levels"
                  addLabel="Add category"
                />
              </Field>

              <Field label="Rules & key details (one per line)" hint="Leave empty if everything is covered in structured sections below.">
                <StringList values={seg.rules} onChange={(v) => update(i, (s) => { s.rules = v; })} placeholder="Parliamentary debate format…" addLabel="Add rule" />
              </Field>

              <Field
                label="Structured sections (Syllabus / Format blocks)"
                hint="Optional titled blocks shown in a grid inside the modal (e.g. English Olympiad Segment A–D, Physics Auction Budget Rules)."
              >
                <div className="space-y-2.5">
                  {(seg.detailSections ?? []).map((sec, sIdx) => (
                    <div key={sIdx} className="space-y-2 rounded-lg border border-iron/70 bg-ink/50 p-3">
                      <div className="flex items-center gap-2">
                        <Text
                          value={sec.title}
                          onChange={(v) =>
                            update(i, (s) => {
                              const list = [...(s.detailSections ?? [])];
                              list[sIdx] = { ...list[sIdx], title: v };
                              s.detailSections = list;
                            })
                          }
                          placeholder="Section heading (e.g. Syllabus — Segment A)"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            update(i, (s) => {
                              s.detailSections = (s.detailSections ?? []).filter((_, idx) => idx !== sIdx);
                            })
                          }
                          className="shrink-0 rounded-lg border border-iron px-2.5 py-2 text-[11px] font-semibold text-bone-dim hover:border-crimson hover:text-[#f0b9b9] transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                      <StringList
                        values={sec.items}
                        onChange={(items) =>
                          update(i, (s) => {
                            const list = [...(s.detailSections ?? [])];
                            list[sIdx] = { ...list[sIdx], items };
                            s.detailSections = list;
                          })
                        }
                        placeholder="Add item…"
                        addLabel="Add item"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      update(i, (s) => {
                        s.detailSections = [...(s.detailSections ?? []), { title: '', items: [] }];
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-iron px-3 py-1.5 text-[11px] font-semibold text-bone-dim hover:border-gold/60 hover:text-gold-2 transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add structured section
                  </button>
                </div>
              </Field>

              <Field label="Scoring & judging (one per line)" hint="Leave empty to hide the Scoring section.">
                <StringList values={seg.judgingCriteria} onChange={(v) => update(i, (s) => { s.judgingCriteria = v; })} placeholder="Points for correct answers" addLabel="Add scoring rule" />
              </Field>

              <Field label="Tags" hint="Small chips used for filtering and share text.">
                <StringList values={seg.tags} onChange={(v) => update(i, (s) => { s.tags = v; })} placeholder="Debate" addLabel="Add tag" />
              </Field>

              <Check checked={Boolean(seg.isFeatured)} onChange={(v) => update(i, (s) => { s.isFeatured = v; })}
                label="Feature on the home page / throne-room plaques" />
            </Card>
          );
        })}
        <button type="button" onClick={add} className={addItemButtonClass}>
          <Plus className="h-4 w-4" /> Add a new segment
        </button>
      </div>
    </div>
  );
}
