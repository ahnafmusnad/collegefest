import { CheckCircle2, Clock } from 'lucide-react';
import { Field, SectionHeader, Text, Area, DateTime, Check, StringList } from '../fields';
import type { SectionProps } from '../types';
import { resolveAnnouncementLink } from '../../utils/announcement';

/** Festival Basics — the facts every page quotes: name, dates, venue, countdown, registration status, tickify, announcement ribbon. */
export default function FestivalSection({ draft, patch }: SectionProps) {
  const meta = draft.meta;
  const registrationOpen = Boolean(meta.registrationOpen);

  const set = (key: Exclude<keyof typeof meta, 'registrationOpen'>) => (v: string) =>
    patch((d) => {
      d.meta[key] = v;
    });

  const setRegistrationOpen = (open: boolean) =>
    patch((d) => {
      d.meta.registrationOpen = open;
    });

  return (
    <div>
      <SectionHeader
        title="Festival Basics"
        blurb="The core facts shown across the whole site — registration portal status, the name in the navbar, the dates under the hero, the countdown clock, and the Tickify link. Change these once, they update everywhere."
      />

      {/* ── Registration & Tickify Portal Toggle ─────────────────── */}
      <div className="mb-7 rounded-xl border border-gold/30 bg-gradient-to-br from-ink-2 via-ink-2 to-crimson/15 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-cinzel text-[15px] font-bold text-gold-2">
              Registration &amp; Tickify Portal Status
            </h3>
            <p className="mt-0.5 text-[12px] leading-snug text-bone-dim">
              Control whether the official Tickify portal is live on the website. Group Segment Pre-Registration stays active either way.
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
              registrationOpen
                ? 'border-[#5bc9d6]/55 bg-[#17686e]/25 text-[#8ce8f2]'
                : 'border-[#d4a459]/55 bg-[#4a2b10]/45 text-[#f4da9c]'
            }`}
          >
            {registrationOpen ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Registration Open
              </>
            ) : (
              <>
                <Clock className="h-3.5 w-3.5" />
                Not Opened Yet
              </>
            )}
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Registration status">
          <button
            type="button"
            role="radio"
            aria-checked={!registrationOpen}
            onClick={() => setRegistrationOpen(false)}
            className={`rounded-xl border p-3.5 text-left transition-all ${
              !registrationOpen
                ? 'border-[#e6c37a] bg-[#2a170c]/80 ring-1 ring-[#e6c37a]/45'
                : 'border-iron bg-ink/60 opacity-75 hover:opacity-100 hover:border-gold/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-cinzel text-[13px] font-bold text-[#f8ebd0]">
                <Clock className="h-4 w-4 text-[#e6c37a]" />
                Not Opened Yet
              </span>
              {!registrationOpen && (
                <span className="rounded bg-[#e6c37a]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f4da9c]">
                  Active
                </span>
              )}
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-bone-dim">
              Hides all Tickify sections, links, and Register buttons everywhere. Home, Navbar, Menu, Footer, and Segments display “Registration &amp; Portal Opening Soon”. Only Group Segment Pre-Register remains visible.
            </p>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={registrationOpen}
            onClick={() => setRegistrationOpen(true)}
            className={`rounded-xl border p-3.5 text-left transition-all ${
              registrationOpen
                ? 'border-[#5bc9d6] bg-[#0e2d31]/80 ring-1 ring-[#5bc9d6]/45'
                : 'border-iron bg-ink/60 opacity-75 hover:opacity-100 hover:border-[#5bc9d6]/45'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-cinzel text-[13px] font-bold text-white">
                <CheckCircle2 className="h-4 w-4 text-[#5bc9d6]" />
                Registration Open
              </span>
              {registrationOpen && (
                <span className="rounded bg-[#5bc9d6]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8ce8f2]">
                  Active
                </span>
              )}
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-bone-dim">
              Shows all Tickify registration buttons, banners, and portal links across Home, Navbar, Menu, Segments, Rules modals, Festival Overview, Sponsorships, and Footer.
            </p>
          </button>
        </div>
      </div>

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
        <Field label="Dates (as shown)" hint="Display text used everywhere, e.g. “December 26–27, 2026”.">
          <Text value={meta.dates} onChange={set('dates')} />
        </Field>
        <Field label="Venue">
          <Text value={meta.venue} onChange={set('venue')} />
        </Field>
        <Field label="Countdown target" hint="The moment the big countdown clock reaches zero — the opening ceremony.">
          <DateTime value={meta.countdownTarget} onChange={set('countdownTarget')} />
        </Field>
        <Field
          label="Ticketing link (Tickify)"
          hint={
            registrationOpen
              ? 'Every “Register” / “Get Pass” button on the site points here.'
              : 'Saved for launch day — hidden from visitors while status above is “Not Opened Yet”.'
          }
        >
          <Text value={meta.tickifyLink} onChange={set('tickifyLink')} />
        </Field>
        <Field label="Total prize pool" hint='Shown as “Prize Vault” — e.g. “120,000 BDT”.'>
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
            checked={draft.mehfilAnnouncementEnabled}
            onChange={(v) => patch((d) => { d.mehfilAnnouncementEnabled = v; })}
            label="Show the Mehfil-E-Suroor ribbon before the custom announcement"
          />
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
          <Check
            checked={Boolean(draft.announcement.popup)}
            onChange={(v) => patch((d) => { d.announcement.popup = v; })}
            label="Open a popup instead of leaving the page"
          />
          <p className="-mt-1 text-[11px] leading-snug text-bone-dim">
            When this is on, the ribbon button opens the full notice in a carved-stone popup —
            like a segment's rules card — instead of navigating to a link. Fill in the popup
            title, body and details below. Leave them blank to reuse the announcement text.
          </p>
          {draft.announcement.popup && (
            <div className="space-y-3 rounded-lg border border-[#5bc9d6]/30 bg-[#145e62]/10 p-3.5">
              <Field label="Popup title (optional)" hint="The heading inside the popup. Defaults to the announcement text.">
                <Text value={draft.announcement.title ?? ''} onChange={(v) => patch((d) => { d.announcement.title = v; })} placeholder="Schedule Update" />
              </Field>
              <Field label="Popup body (optional)" hint="The full message. Defaults to the announcement text.">
                <Area rows={4} value={draft.announcement.body ?? ''} onChange={(v) => patch((d) => { d.announcement.body = v; })} placeholder="Day 1 now begins at 9 AM. All registered teams should report to the Parade Ground by 8:30 AM." />
              </Field>
              <Field label="Popup key details (one per line, optional)" hint='Shown as a bulleted list, e.g. "Venue: Parade Ground".'>
                <StringList
                  values={draft.announcement.details ?? []}
                  onChange={(v) => patch((d) => { d.announcement.details = v; })}
                  placeholder="Venue: Parade Ground"
                  addLabel="Add detail"
                />
              </Field>
            </div>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              label="Link button text (optional)"
              hint="Defaults to Learn more when left blank."
            >
              <Text value={draft.announcement.linkLabel ?? ''} onChange={(v) => patch((d) => { d.announcement.linkLabel = v; })} placeholder="Learn more" />
            </Field>
            <Field
              label={draft.announcement.popup ? 'Link URL (not used while the popup is on)' : 'Link URL (optional)'}
              hint={
                draft.announcement.popup
                  ? 'Turn the popup off to use a link instead.'
                  : 'Use a full https:// link or a site path such as /segments. Leave blank for no link.'
              }
            >
              <Text value={draft.announcement.link ?? ''} onChange={(v) => patch((d) => { d.announcement.link = v; })} placeholder="https://… or /segments" />
            </Field>
          </div>
          {!draft.announcement.popup && draft.announcement.link?.trim() && !resolveAnnouncementLink(draft.announcement.link) && (
            <p role="alert" className="text-xs text-[#f0b9b9]">Enter a valid http or https URL, or a site path beginning with /; invalid links will not be shown.</p>
          )}
        </div>
      </div>
    </div>
  );
}
