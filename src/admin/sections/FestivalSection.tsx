import { Field, SectionHeader, Text, Area, DateTime, Check } from '../fields';
import type { SectionProps } from '../types';

/** Festival Basics — the facts every page quotes: name, dates, venue, countdown, tickify, announcement ribbon. */
export default function FestivalSection({ draft, patch }: SectionProps) {
  const meta = draft.meta;
  const set = (key: keyof typeof meta) => (v: string) =>
    patch((d) => {
      (d.meta[key] as string) = v;
    });

  return (
    <div>
      <SectionHeader
        title="Festival Basics"
        blurb="The core facts shown across the whole site — the name in the navbar, the dates under the hero, the countdown clock, and the registration link. Change these once, they update everywhere."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Festival name">
          <Text value={meta.name} onChange={set('name')} />
        </Field>
        <Field label="Edition" hint='e.g. "Inaugural Edition" or "2nd Edition"'>
          <Text value={meta.edition} onChange={set('edition')} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Tagline" hint="The poetic one-line motto shown on the festival description page.">
            <Text value={meta.tagline} onChange={set('tagline')} />
          </Field>
        </div>
        <Field label="Dates (as shown)" hint="Display text used everywhere, e.g. “December 25–26, 2026”.">
          <Text value={meta.dates} onChange={set('dates')} />
        </Field>
        <Field label="Venue">
          <Text value={meta.venue} onChange={set('venue')} />
        </Field>
        <Field label="Countdown target" hint="The moment the big countdown clock reaches zero — the opening ceremony.">
          <DateTime value={meta.countdownTarget} onChange={set('countdownTarget')} />
        </Field>
        <Field label="Ticketing link (Tickify)" hint="Every “Register” / “Get Pass” button on the site points here.">
          <Text value={meta.tickifyLink} onChange={set('tickifyLink')} />
        </Field>
        <Field label="Total prize pool" hint='Shown as “Prize Vault” — e.g. “150,000+ BDT”.'>
          <Text value={meta.totalPrizePool} onChange={set('totalPrizePool')} />
        </Field>
        <Field label="Expected footfall">
          <Text value={meta.expectedFootfall} onChange={set('expectedFootfall')} />
        </Field>
        <Field label="Participating institutions">
          <Text value={meta.participatingInstitutions} onChange={set('participatingInstitutions')} />
        </Field>
      </div>

      <div className="mt-8 rounded-xl border border-gold/25 bg-gradient-to-br from-crimson/20 to-ink-2 p-4 sm:p-5">
        <h3 className="font-cinzel text-[15px] font-bold text-gold-2">Announcement Ribbon</h3>
        <p className="mt-1 mb-3 text-[12px] leading-snug text-bone-dim">
          Optional gold-and-teal strip pinned to the very top of every page — perfect for
          “Schedule changed to 2 PM” or “Registration now open”. Visitors can dismiss it with the ✕.
        </p>
        <div className="space-y-3">
          <Check
            checked={draft.announcement.show}
            onChange={(v) => patch((d) => { d.announcement.show = v; })}
            label="Show the announcement ribbon on the site"
          />
          <Field label="Announcement text">
            <Area rows={2} value={draft.announcement.text}
              onChange={(v) => patch((d) => { d.announcement.text = v; })}
              placeholder="Registration closes 20 December — grab your pass on Tickify!" />
          </Field>
        </div>
      </div>
    </div>
  );
}
