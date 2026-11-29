import { Plus } from 'lucide-react';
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
import type { Segment } from '../../types';

const CATEGORY_OPTIONS = [
  { value: 'Debate', label: 'Debate' },
  { value: 'Science & Tech', label: 'Science & Tech' },
  { value: 'Language & Literature', label: 'Language & Literature' },
  { value: 'Culture & Arts', label: 'Culture & Arts' },
  { value: 'Gaming & Fun', label: 'Gaming & Fun' },
];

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
        prizePool: '',
        goldDragons: 1000,
        teamSize: 'Solo',
        entryFee: 'Tickify Pass',
        venue: 'Chittagong College',
        date: 'December 25, 2026',
        time: 'TBD',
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
        blurb="Every competition on the Segments page — name, host house, prize, schedule, rules and judging criteria. Segment IDs stay fixed in the background, so re-ordering here is safe."
      />
      <div className="space-y-4">
        {segments.map((seg, i) => (
          <Card
            key={seg.id}
            title={seg.title || 'Untitled segment'}
            subtitle={seg.category}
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
              <Field label="Category">
                <Select value={seg.category} onChange={(v) => update(i, (s) => { s.category = v as Segment['category']; })} options={CATEGORY_OPTIONS} />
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
              <Field label="Entry fee">
                <Text value={seg.entryFee} onChange={(v) => update(i, (s) => { s.entryFee = v; })} />
              </Field>
              <Field label="Venue">
                <Text value={seg.venue} onChange={(v) => update(i, (s) => { s.venue = v; })} />
              </Field>
              <Field label="Date">
                <Text value={seg.date} onChange={(v) => update(i, (s) => { s.date = v; })} />
              </Field>
              <Field label="Time">
                <Text value={seg.time} onChange={(v) => update(i, (s) => { s.time = v; })} />
              </Field>
            </div>

            <Field label="Description" hint="Two sentences shown on the segment card and in the rules modal.">
              <Area rows={2} value={seg.description} onChange={(v) => update(i, (s) => { s.description = v; })} />
            </Field>

            <Field label="Rules (one per line)">
              <StringList values={seg.rules} onChange={(v) => update(i, (s) => { s.rules = v; })} placeholder="Parliamentary debate format…" addLabel="Add rule" />
            </Field>

            <Field label="Judging criteria (one per line)">
              <StringList values={seg.judgingCriteria} onChange={(v) => update(i, (s) => { s.judgingCriteria = v; })} placeholder="Matter & Argumentation (40%)" addLabel="Add criterion" />
            </Field>

            <Field label="Tags" hint="Small chips used for filtering and share text.">
              <StringList values={seg.tags} onChange={(v) => update(i, (s) => { s.tags = v; })} placeholder="Debate" addLabel="Add tag" />
            </Field>

            <Check checked={Boolean(seg.isFeatured)} onChange={(v) => update(i, (s) => { s.isFeatured = v; })}
              label="Feature on the home page / throne-room plaques" />
          </Card>
        ))}
        <button type="button" onClick={add} className={addItemButtonClass}>
          <Plus className="h-4 w-4" /> Add a new segment
        </button>
      </div>
    </div>
  );
}
