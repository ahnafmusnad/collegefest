import { Plus } from 'lucide-react';
import {
  Card,
  Field,
  SectionHeader,
  Text,
  Area,
  Num,
  Select,
  StringList,
  addItemButtonClass,
} from '../fields';
import type { SectionProps } from '../types';
import type { FestDaySchedule } from '../../types';

const EVENT_TYPE_OPTIONS = [
  { value: 'ceremony', label: 'Ceremony' },
  { value: 'competition', label: 'Competition' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'banquet', label: 'Banquet / Feast' },
];

export default function ScheduleSection({ draft, patch }: SectionProps) {
  const schedule = draft.schedule;
  const locations = draft.campusLocations;

  const setDay = (i: number, fn: (d: FestDaySchedule) => void) =>
    patch((d) => fn(d.schedule[i]));
  const moveDay = (i: number, dir: -1 | 1) =>
    patch((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.schedule.length) return;
      [d.schedule[i], d.schedule[j]] = [d.schedule[j], d.schedule[i]];
    });
  const removeDay = (i: number) =>
    patch((d) => {
      d.schedule.splice(i, 1);
    });
  const addDay = () =>
    patch((d) => {
      const nextDay = d.schedule.length + 1;
      d.schedule.push({
        day: nextDay,
        date: '',
        title: `Day ${nextDay}`,
        gotTitle: '',
        description: '',
        events: [],
      });
    });

  return (
    <div>
      <SectionHeader
        title="Schedule & Campus Arenas"
        blurb="The two-day order of battle shown on the Chronicle page, plus the venue records powering the Campus Arenas map (coordinates are percentages on the carved map, 0–100)."
      />

      {/* -------- days -------- */}
      <div className="space-y-4">
        {schedule.map((day, i) => (
          <Card
            key={i}
            title={day.title || `Day ${day.day}`}
            subtitle={day.date || 'No date set'}
            onMoveUp={i > 0 ? () => moveDay(i, -1) : undefined}
            onMoveDown={i < schedule.length - 1 ? () => moveDay(i, 1) : undefined}
            onRemove={() => {
              if (window.confirm('Remove this whole day, including all of its events?')) removeDay(i);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Day number">
                <Num min={1} value={day.day} onChange={(v) => setDay(i, (d) => { d.day = v; })} />
              </Field>
              <Field label="Date (as shown)">
                <Text value={day.date} onChange={(v) => setDay(i, (d) => { d.date = v; })} placeholder="Saturday, December 26, 2026" />
              </Field>
              <Field label="Day title">
                <Text value={day.title} onChange={(v) => setDay(i, (d) => { d.title = v; })} />
              </Field>
              <Field label="In-world subtitle">
                <Text value={day.gotTitle} onChange={(v) => setDay(i, (d) => { d.gotTitle = v; })} />
              </Field>
            </div>
            <Field label="Day description">
              <Area rows={2} value={day.description} onChange={(v) => setDay(i, (d) => { d.description = v; })} />
            </Field>

            {/* events */}
            <div>
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-bone-dim">
                Events on this day
              </span>
              <p className="mb-2 text-[11px] leading-snug text-ash">
                Type each time exactly as it should read on the public schedule (for example
                “9:30–11:00 AM”). A slot still marked “TBA” prints as “To be announced”.
              </p>
              <div className="space-y-2">
                {day.events.map((evt, j) => (
                  <div key={j} className="grid gap-2 rounded-lg border border-iron bg-ink p-2 lg:grid-cols-[92px_2fr_1fr_1fr_auto]">
                    <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
                      aria-label="Time" title="Time as shown on the public schedule" placeholder="e.g. 9:30–11:00 AM" value={evt.time}
                      onChange={(e) => setDay(i, (d) => { d.events[j].time = e.target.value; })} />
                    <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
                      aria-label="Event title" placeholder="Event" value={evt.title}
                      onChange={(e) => setDay(i, (d) => { d.events[j].title = e.target.value; })} />
                    <input className="rounded-md border border-iron bg-ink-2 px-3 py-2 text-sm text-bone outline-none focus:border-crimson-2"
                      aria-label="Venue" placeholder="Venue" value={evt.venue}
                      onChange={(e) => setDay(i, (d) => { d.events[j].venue = e.target.value; })} />
                    <Select value={evt.type} options={EVENT_TYPE_OPTIONS}
                      onChange={(v) => setDay(i, (d) => { d.events[j].type = v as typeof evt.type; })} />
                    <div className="flex items-center gap-2">
                      <input className="w-36 rounded-md border border-iron bg-ink-2 px-3 py-2 text-xs text-bone placeholder-ash outline-none focus:border-crimson-2 lg:w-40"
                        aria-label="House (optional)" placeholder="House (optional)" value={evt.house ?? ''}
                        onChange={(e) => setDay(i, (d) => { d.events[j].house = e.target.value || undefined; })} />
                      <button type="button" aria-label="Remove event"
                        className="rounded-md border border-[#5a2c2c] px-2.5 py-2 text-xs text-[#d99] hover:text-[#f0b9b9]"
                        onClick={() => setDay(i, (d) => { d.events.splice(j, 1); })}>
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
                <button type="button" className={addItemButtonClass}
                  onClick={() => setDay(i, (d) => {
                    d.events.push({ time: 'TBA', title: '', venue: '', type: 'competition' });
                  })}>
                  <Plus className="h-4 w-4" /> Add event to Day {day.day}
                </button>
              </div>
            </div>
          </Card>
        ))}
        <button type="button" onClick={addDay} className={addItemButtonClass}>
          <Plus className="h-4 w-4" /> Add another day
        </button>
      </div>

      {/* -------- campus locations -------- */}
      <div className="mt-8">
        <SectionHeader
          title="Campus Arenas (Venue Records)"
          blurb="The venues on the carved campus map in the Chronicle page. Coordinates are percentages of the map artwork."
        />
        <div className="space-y-4">
          {locations.map((loc, i) => (
            <Card
              key={loc.id}
              title={loc.name || 'Unnamed venue'}
              subtitle={loc.gotAlias}
              onRemove={() => {
                if (window.confirm(`Remove the “${loc.name}” venue from the campus map?`)) {
                  patch((d) => { d.campusLocations.splice(i, 1); });
                }
              }}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Venue name">
                  <Text value={loc.name} onChange={(v) => patch((d) => { d.campusLocations[i].name = v; })} />
                </Field>
                <Field label="In-world alias">
                  <Text value={loc.gotAlias} onChange={(v) => patch((d) => { d.campusLocations[i].gotAlias = v; })} />
                </Field>
                <Field label="Map X (0–100)">
                  <Num min={0} max={100} step={0.5} value={loc.coordinates.x}
                    onChange={(v) => patch((d) => { d.campusLocations[i].coordinates.x = v; })} />
                </Field>
                <Field label="Map Y (0–100)">
                  <Num min={0} max={100} step={0.5} value={loc.coordinates.y}
                    onChange={(v) => patch((d) => { d.campusLocations[i].coordinates.y = v; })} />
                </Field>
              </div>
              <Field label="Description">
                <Area rows={2} value={loc.description}
                  onChange={(v) => patch((d) => { d.campusLocations[i].description = v; })} />
              </Field>
              <Field label="Events hosted here (one per line)">
                <StringList values={loc.eventsHosted}
                  onChange={(v) => patch((d) => { d.campusLocations[i].eventsHosted = v; })}
                  placeholder="Opening Ceremony" addLabel="Add event" />
              </Field>
            </Card>
          ))}
          <button type="button" className={addItemButtonClass}
            onClick={() => patch((d) => {
              d.campusLocations.push({
                id: `loc-${Math.random().toString(36).slice(2, 9)}`,
                name: 'New Venue',
                gotAlias: 'The New Ground',
                description: '',
                coordinates: { x: 50, y: 50 },
                eventsHosted: [],
              });
            })}>
            <Plus className="h-4 w-4" /> Add a venue
          </button>
        </div>
      </div>
    </div>
  );
}
