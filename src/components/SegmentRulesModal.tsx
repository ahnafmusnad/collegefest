import React, { useEffect, useState } from 'react';
import {
  X,
  MapPin,
  Clock,
  Users,
  ShieldAlert,
  ScrollText,
  Gem,
  CalendarDays,
  Swords,
  Coins,
  BookOpen,
  Layers,
} from 'lucide-react';
import { Segment } from '../types';
import { useContent } from '../content/ContentContext';
import {
  resolvePreRegisterUrl,
  resolveSegmentGroup,
  segmentGroupLabel,
  timeLabel,
  TIME_TBA_TITLE,
} from '../utils/segments';
import Button from './ui/Button';
import AdjudicatorPanel from './AdjudicatorPanel';
import PreRegisterButton from './ui/PreRegisterButton';

interface SegmentRulesModalProps {
  segment: Segment | null;
  onClose: () => void;
}

/* One quick-fact cell of the decree header */
const FactCell: React.FC<{ icon: React.ReactNode; label: string; value: string; title?: string }> = ({
  icon,
  label,
  value,
  title,
}) => (
  <div className="flex items-center gap-2.5 border border-[#5bc9d6]/20 bg-ink/60 px-3 py-2.5 backdrop-blur-sm">
    <span className="flex h-7 w-7 shrink-0 rotate-45 items-center justify-center border border-[#5bc9d6]/40 bg-ink-2/80">
      <span className="-rotate-45 text-[#5bc9d6]">{icon}</span>
    </span>
    <div className="min-w-0">
      <div className="text-[8.5px] font-cinzel uppercase tracking-[0.22em] text-ash">{label}</div>
      <div className="text-[12px] font-bold leading-snug text-gold-2 sm:text-[12.5px]" title={title}>
        {value}
      </div>
    </div>
  </div>
);

/**
 * SEGMENT RULES MODAL — "The Royal Decree".
 * Carved teal-stone slab (stone-teal.webp), diamond sigil close button,
 * and — critically — the OUTER layer owns the scroll, so on phones the
 * decree always starts at the top and scrolls to its seal. Nothing is
 * ever clipped off-screen.
 */
export const SegmentRulesModal: React.FC<SegmentRulesModalProps> = ({
  segment,
  onClose,
}) => {
  const { content } = useContent();
  const FOUR_HOUSES = content.houses;
  const FEST_METADATA = content.meta;
  const [showPendingNotice, setShowPendingNotice] = useState(false);
  const [showAdjudicators, setShowAdjudicators] = useState(false);

  useEffect(() => {
    setShowPendingNotice(false);
    setShowAdjudicators(false);
  }, [segment?.id]);

  /* esc-to-close + body scroll lock while the decree is open */
  useEffect(() => {
    if (!segment) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showAdjudicators) setShowAdjudicators(false);
        else onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [segment, onClose, showAdjudicators]);

  if (!segment) return null;

  const house = FOUR_HOUSES.find((h) => h.id === segment.houseId);
  const registrationOpen = Boolean(FEST_METADATA.registrationOpen);
  const isGroupSegment = resolveSegmentGroup(segment) === 'group';
  const preRegUrl = isGroupSegment ? resolvePreRegisterUrl(segment.preRegisterLink) : null;

  const trimmedFee = segment.entryFee?.trim() ?? '';
  const showFeeFact = Boolean(trimmedFee) && (registrationOpen || !/tickify/i.test(trimmedFee));

  const facts: { icon: React.ReactNode; label: string; value: string; title?: string }[] = [];
  if (segment.date?.trim()) {
    facts.push({ icon: <CalendarDays className="h-3.5 w-3.5" />, label: 'Date', value: segment.date });
  }
  if (segment.venue?.trim()) {
    facts.push({ icon: <MapPin className="h-3.5 w-3.5" />, label: 'Venue', value: segment.venue });
  }
  if (segment.teamSize?.trim()) {
    facts.push({ icon: <Users className="h-3.5 w-3.5" />, label: 'Team Size', value: segment.teamSize });
  }
  if (segment.duration?.trim()) {
    facts.push({ icon: <Clock className="h-3.5 w-3.5" />, label: 'Duration', value: segment.duration });
  } else {
    facts.push({
      icon: <Clock className="h-3.5 w-3.5" />,
      label: 'Schedule',
      value: timeLabel(segment.time),
      title: TIME_TBA_TITLE,
    });
  }
  if (segment.format?.trim()) {
    facts.push({ icon: <Swords className="h-3.5 w-3.5" />, label: 'Format', value: segment.format });
  }
  if (showFeeFact) {
    facts.push({ icon: <Coins className="h-3.5 w-3.5" />, label: 'Reg. Fee', value: trimmedFee });
  }

  const categories = (segment.categories ?? []).filter((c) => c.trim().length > 0);
  const detailSections = (segment.detailSections ?? []).filter(
    (sec) => sec.title.trim().length > 0 && sec.items.length > 0
  );
  const rules = (segment.rules ?? []).filter((r) => r.trim().length > 0);
  const judgingCriteria = (segment.judgingCriteria ?? []).filter((c) => c.trim().length > 0);

  return (
    <>
    <div
      aria-hidden={showAdjudicators || undefined}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/85 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={`${segment.title} details`}
    >
      {/* min-h-full + m-auto = centred when short, scrollable-from-top when tall */}
      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <div
          className="rules-scroll relative m-auto w-full max-w-2xl p-5 text-bone sm:p-8 md:p-9"
          onClick={(e) => e.stopPropagation()}
        >
          {/* corner brackets */}
          <span className="pointer-events-none absolute top-2 left-2 h-5 w-5 border-t-2 border-l-2 border-gold-2/70" aria-hidden="true" />
          <span className="pointer-events-none absolute top-2 right-2 h-5 w-5 border-t-2 border-r-2 border-gold-2/70" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 border-b-2 border-l-2 border-gold-2/70" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b-2 border-r-2 border-gold-2/70" aria-hidden="true" />

          {/* top crest */}
          <div className="pointer-events-none absolute -top-3.5 left-1/2 hidden -translate-x-1/2 sm:block" aria-hidden="true">
            <span className="flex h-7 w-7 rotate-45 items-center justify-center border border-[#5bc9d6]/60 bg-ink-2 shadow-[0_0_16px_rgba(91,201,214,0.45)]">
              <Gem className="h-3 w-3 -rotate-45 text-[#5bc9d6]" />
            </span>
          </div>

          {/* diamond sigil close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close segment details"
            className="sigil-close absolute top-4 right-4 z-20 flex h-9 w-9 rotate-45 items-center justify-center border border-[#5bc9d6]/50 bg-ink-2/85 text-bone-dim hover:text-white sm:top-5 sm:right-5"
          >
            <X className="h-4 w-4 -rotate-45" />
          </button>

          {/* ── Header ────────────────────────────────────── */}
          <div className="pr-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border border-[#5bc9d6]/45 bg-ink/70 px-2.5 py-1 font-cinzel text-[9px] font-bold uppercase tracking-[0.24em] text-[#8ce8f2] sm:text-[10px]">
                {segment.category}
              </span>
              <span className="border border-[#5bc9d6]/45 bg-ink/70 px-2.5 py-1 font-cinzel text-[9px] font-bold uppercase tracking-[0.24em] text-[#8ce8f2] sm:text-[10px]">
                {segmentGroupLabel(segment)}
              </span>
              {house && (
                <span className="flex items-center gap-1.5 border border-iron/70 bg-ink/70 px-2.5 py-1 font-cinzel text-[9px] font-bold uppercase tracking-[0.2em] text-bone-dim sm:text-[10px]">
                  <span className="h-1 w-1 rotate-45 bg-[#5bc9d6]" aria-hidden="true" />
                  {house.houseName} &middot; {house.shortName}
                </span>
              )}
            </div>

            <h2 className="mt-3 font-cinzel text-xl font-bold tracking-wide text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.8)] sm:text-2xl md:text-[27px]">
              {segment.title}
            </h2>
            {segment.gotTitle?.trim() && (
              <p className="mt-1.5 flex items-center gap-2 font-garamond text-sm italic text-[#9fd8d2] sm:text-[15px]">
                <ScrollText className="h-3.5 w-3.5 shrink-0 text-[#5bc9d6]" />
                &ldquo;{segment.gotTitle}&rdquo;
              </p>
            )}
          </div>

          {/* ── Quick facts ───────────────────────────────── */}
          {facts.length > 0 && (
            <div
              className={`mt-5 grid gap-2 ${
                facts.length === 4 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {facts.map((fact) => (
                <FactCell
                  key={fact.label}
                  icon={fact.icon}
                  label={fact.label}
                  value={fact.value}
                  title={fact.title}
                />
              ))}
            </div>
          )}

          {/* ── Description ───────────────────────────────── */}
          {segment.description?.trim() && (
            <p className="mt-5 border-l-2 border-[#5bc9d6]/40 pl-4 text-[13px] leading-relaxed text-bone/90 sm:text-sm">
              {segment.description}
            </p>
          )}

          {/* ── Categories & Eligibility ──────────────────── */}
          {categories.length > 0 && (
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Layers className="h-4 w-4 shrink-0 text-[#5bc9d6]" />
                <h3 className="font-cinzel text-[11px] font-bold uppercase tracking-[0.26em] text-gold-2 sm:text-xs">
                  Categories &amp; Eligibility
                </h3>
                <span className="h-px flex-1 bg-gradient-to-r from-[#5bc9d6]/40 to-transparent" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {categories.map((cat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 border border-[#5bc9d6]/30 bg-ink/60 px-3.5 py-2.5 text-xs font-medium text-[#dcefee] backdrop-blur-sm sm:text-[13px]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-2" aria-hidden="true" />
                    <span>{cat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Structured Sections (Syllabus / Auction Breakdown) ── */}
          {detailSections.length > 0 && (
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2.5">
                <BookOpen className="h-4 w-4 shrink-0 text-[#5bc9d6]" />
                <h3 className="font-cinzel text-[11px] font-bold uppercase tracking-[0.26em] text-gold-2 sm:text-xs">
                  {detailSections.every((s) => /^syllabus/i.test(s.title))
                    ? 'Syllabus'
                    : 'Format & Guidelines'}
                </h3>
                <span className="h-px flex-1 bg-gradient-to-r from-[#5bc9d6]/40 to-transparent" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {detailSections.map((sec, sIdx) => {
                  const spanFull =
                    detailSections.length % 2 === 1 && sIdx === detailSections.length - 1;
                  return (
                    <div
                      key={sIdx}
                      className={`border border-iron/55 bg-ink/55 p-3.5 backdrop-blur-sm ${
                        spanFull ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <h4 className="font-cinzel text-[11px] font-bold uppercase tracking-[0.18em] text-[#8ce8f2]">
                        {sec.title.replace(/^Syllabus\s*[—-]\s*/i, '')}
                      </h4>
                      <ul className="mt-2 space-y-1.5">
                        {sec.items.map((item, iIdx) => (
                          <li
                            key={iIdx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-bone-dim sm:text-[12.5px]"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-gold-2/85" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {segment.id === 'seg-debate-fest' && (
            <button type="button" onClick={() => setShowAdjudicators(true)} className="mt-6 flex w-full items-center justify-center gap-3 border border-[#5bc9d6]/55 bg-[#0d3032]/80 px-4 py-4 font-cinzel text-[11px] font-bold uppercase tracking-[0.2em] text-[#c5f1ed] transition hover:border-[#9ce9e5] hover:bg-[#174548] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9ce9e5] sm:text-xs">
              <Users className="h-4 w-4" /> Core Adjudicator Panel <span aria-hidden="true">→</span>
            </button>
          )}

          {/* ── Rules & Basics ────────────────────────────── */}
          {rules.length > 0 && (
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2.5">
                <ShieldAlert className="h-4 w-4 shrink-0 text-[#5bc9d6]" />
                <h3 className="font-cinzel text-[11px] font-bold uppercase tracking-[0.26em] text-gold-2 sm:text-xs">
                  Rules &amp; Key Details
                </h3>
                <span className="h-px flex-1 bg-gradient-to-r from-[#5bc9d6]/40 to-transparent" aria-hidden="true" />
              </div>
              <ul className="space-y-2">
                {rules.map((rule, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 border border-iron/40 bg-ink/55 px-3.5 py-2.5 text-xs leading-relaxed text-bone-dim backdrop-blur-sm transition-colors duration-300 hover:border-[#5bc9d6]/40 hover:text-bone sm:text-[13px]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#5bc9d6]/80" aria-hidden="true" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Scoring & Judging (only when real criteria exist) ── */}
          {judgingCriteria.length > 0 && (
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Gem className="h-4 w-4 shrink-0 text-[#5bc9d6]" />
                <h3 className="font-cinzel text-[11px] font-bold uppercase tracking-[0.26em] text-gold-2 sm:text-xs">
                  Scoring &amp; Judging
                </h3>
                <span className="h-px flex-1 bg-gradient-to-r from-[#5bc9d6]/40 to-transparent" aria-hidden="true" />
              </div>
              <div className="flex flex-wrap gap-2">
                {judgingCriteria.map((crit, idx) => (
                  <span
                    key={idx}
                    className="border border-[#5bc9d6]/35 bg-ink/60 px-3 py-1.5 text-[11px] font-semibold text-[#bfe9e4] transition-all duration-300 hover:border-[#5bc9d6]/70 hover:shadow-[0_0_14px_-4px_rgba(91,201,214,0.6)] sm:text-xs"
                  >
                    {crit}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* ── Actions ───────────────────────────────────── */}
          <div className="mt-7 space-y-3 border-t border-[#5bc9d6]/25 pt-5">
            {(isGroupSegment || registrationOpen) && (
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {isGroupSegment &&
                  (preRegUrl ? (
                    <PreRegisterButton
                      className="w-full sm:flex-1"
                      href={preRegUrl}
                      external
                      ariaLabel={`Pre-Register for ${segment.title}`}
                    >
                      PRE-REGISTER TEAM
                    </PreRegisterButton>
                  ) : (
                    <PreRegisterButton
                      className="w-full sm:flex-1"
                      pending
                      title="Pre-registration link coming soon"
                      ariaLabel={`Pre-Register for ${segment.title} (link coming soon)`}
                      onClick={() => setShowPendingNotice(true)}
                    >
                      PRE-REGISTER TEAM
                    </PreRegisterButton>
                  ))}

                {registrationOpen && (
                  <Button
                    variant={isGroupSegment ? 'glass' : 'primary'}
                    className="w-full sm:flex-1"
                    href={FEST_METADATA.tickifyLink}
                    external
                  >
                    REGISTER VIA TICKIFY
                  </Button>
                )}
              </div>
            )}

            {!registrationOpen && (
              <div className="flex items-center justify-center gap-2 border border-gold/30 bg-ink/65 px-3.5 py-2.5 text-center">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-2 shadow-[0_0_6px_rgba(244,218,156,0.85)] animate-pulse"
                  aria-hidden="true"
                />
                <span className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-2 sm:text-[11px]">
                  Registration Will Open Soon &middot; Portal Opening Soon
                </span>
              </div>
            )}

            {isGroupSegment && showPendingNotice && !preRegUrl && (
              <p
                role="status"
                className="rounded-lg border border-[#d4a459]/35 bg-[#160a0c]/85 px-3 py-2 text-center font-cinzel text-[10px] tracking-[0.08em] text-[#ebd4b0] animate-fadeIn"
              >
                Pre-registration link for <strong className="text-[#f8ebd0]">{segment.title}</strong> will open soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
    {showAdjudicators && <AdjudicatorPanel members={content.adjudicators} onClose={() => setShowAdjudicators(false)} />}
    </>
  );
};
