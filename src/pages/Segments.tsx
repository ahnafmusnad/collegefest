import React from 'react';
import { useContent } from '../content/ContentContext';
import { ClubHouse, Segment, SegmentGroupKey } from '../types';
import {
  resolveSegmentGroup,
  segmentHostLabel,
  SEGMENT_GROUP_META,
  isTimeTba,
  shortSegmentDate,
  summarizeSegmentDates,
  timeLabel,
  TIME_TBA_TITLE,
  UNASSIGNED_HOST_LABEL,
} from '../utils/segments';
import { Reveal } from '../components/Reveal';
import PageHero from '../components/ui/PageHero';
import {
  Trophy,
  Users,
  User,
  Globe,
  MapPin,
  CalendarDays,
  Clock,
  ShieldHalf,
  ScrollText,
  Gem,
  Gift,
} from 'lucide-react';

interface SegmentsProps {
  onOpenRulesModal: (segment: Segment) => void;
  /** Scroll smoothly to a specific trial banner (e.g. from a URL hash). */
  focusGroup?: { key: SegmentGroupKey; token: number } | null;
}

interface SegmentGroup {
  key: SegmentGroupKey;
  numeral: string;
  title: string;
  gotTitle: string;
  blurb: string;
  icon: React.ReactNode;
  formatLabel: string;
  venueSummary: string;
}

/* The three trial banners. Which segments fly under each banner is decided
   per segment in the Admin Console (segmentGroup), so this list only holds
   the decoration. */
const GROUP_FRAMES: Omit<SegmentGroup, 'title'>[] = [
  {
    key: 'group',
    numeral: 'I',
    gotTitle: 'Banners That March Together',
    blurb: 'Team trials on the Citadel grounds — bring your battalion.',
    icon: <Users className="h-4 w-4" />,
    formatLabel: 'Teams',
    venueSummary: 'Chittagong College',
  },
  {
    key: 'solo',
    numeral: 'II',
    gotTitle: 'One Name Upon The Crest',
    blurb: 'Single champions tested in person — science, language and the lens.',
    icon: <User className="h-4 w-4" />,
    formatLabel: 'Solo / Duo',
    venueSummary: 'Chittagong College',
  },
  {
    key: 'online',
    numeral: 'III',
    gotTitle: 'Ravens Across The Realm',
    blurb: 'Submit from anywhere — the realm judges by scroll and screen.',
    icon: <Globe className="h-4 w-4" />,
    formatLabel: 'Solo · Online Entry',
    venueSummary: 'Online Submission',
  },
];

type SegmentGroupWithSegments = SegmentGroup & { segments: Segment[] };

const buildSegmentGroups = (all: Segment[]): SegmentGroupWithSegments[] =>
  GROUP_FRAMES.map((frame) => ({
    ...frame,
    title: SEGMENT_GROUP_META[frame.key].label,
    segments: all.filter((s) => resolveSegmentGroup(s) === frame.key),
  })).filter((group) => group.segments.length > 0);

const GroupFrameCard: React.FC<{
  group: SegmentGroupWithSegments;
  /** A full-width banner lays its roster out in two columns on desktop. */
  wide?: boolean;
  /** Subtle focus glow when navigated directly to this banner. */
  highlighted?: boolean;
  onOpenRulesModal: (segment: Segment) => void;
}> = ({ group, wide = false, highlighted = false, onOpenRulesModal }) => {
  const { content } = useContent();
  const FEST_METADATA = content.meta;
  const FOUR_HOUSES = content.houses;
  const segments = group.segments;
  const isGroupBanner = group.key === 'group';

  const venueSummary =
    group.key === 'online'
      ? segments.find((s) => s.venue)?.venue || group.venueSummary
      : group.venueSummary;
  /* The days these trials actually run on — the schedule page is the source
     of truth, so a banner never borrows the whole festival window. */
  const dateSummary = summarizeSegmentDates(segments, FEST_METADATA.dates);
  const soloPackages =
    group.key === 'solo'
      ? content.soloPackages.filter((pkg) => pkg.label.trim() || pkg.amount.trim())
      : [];

  const rosterGridClass = wide
    ? 'md:grid-cols-2'
    : isGroupBanner
      ? 'grid-cols-1'
      : 'md:grid-cols-2 lg:grid-cols-1';

  return (
    <article
      className={`seg-frame seg-frame--${group.key}${highlighted ? ' seg-frame--focus' : ''}`}
    >
      <div className="seg-frame-body">
        {/* ── Header ─────────────────────────────────────────── */}
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 font-cinzel text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.35em] text-[#5bc9d6]">
            <span className="h-px w-8 bg-[#5bc9d6]/40" />
            Trial Group {group.numeral}
            <span className="h-px w-8 bg-[#5bc9d6]/40" />
          </div>

          <h3 className="font-got text-2xl sm:text-3xl md:text-4xl lg:text-[1.5rem] text-gold-2 drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)]">
            {group.title}
          </h3>

          <p className="font-cinzel text-[10px] sm:text-xs italic text-bone-dim">
            &ldquo;{group.gotTitle}&rdquo; &mdash; {group.blurb}
          </p>

          <div className="flex items-center justify-center gap-2 pt-0.5 font-cinzel text-[9px] uppercase tracking-[0.28em] text-bone-dim">
            <span className="text-[#5bc9d6]">{group.icon}</span>
            <span>{group.formatLabel}</span>
          </div>
        </header>

        {/* ── Roster ─────────────────────────────────────────── */}
        <div className={`mt-5 grid gap-3.5 xl:mt-4 ${rosterGridClass}`}>
          {segments.map((seg) => {
            if (!isGroupBanner) {
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => onOpenRulesModal(seg)}
                  className="group/row flex min-w-0 items-center gap-2 text-left px-3 py-2 rounded-lg border border-[#5bc9d6]/20 bg-ink/50 hover:bg-ink-2/85 hover:border-[#8ce8f2]/60 transition-all duration-300"
                >
                  <Gem className="h-2.5 w-2.5 shrink-0 text-[#5bc9d6]/80 group-hover/row:text-[#8ce8f2] group-hover/row:drop-shadow-[0_0_6px_rgba(140,232,242,0.8)] transition-all" />

                  <span className="min-w-0 flex-1">
                    <span className="block font-cinzel text-xs sm:text-[13px] font-bold text-bone group-hover/row:text-gold-2 transition-colors truncate">
                      {seg.title}
                    </span>
                    <span className="block font-cinzel text-[8px] sm:text-[9px] uppercase tracking-[0.14em] text-[#8ce8f2]/80 truncate">
                      Hosted by {segmentHostLabel(seg.houseId, FOUR_HOUSES) || UNASSIGNED_HOST_LABEL}
                    </span>
                  </span>

                  <span className="shrink-0 text-right">
                    <span
                      className="flex items-center justify-end gap-1 font-cinzel text-[9px] sm:text-[10px] font-bold text-gold-2 tabular-nums whitespace-nowrap"
                      title={isTimeTba(seg.time) ? TIME_TBA_TITLE : undefined}
                    >
                      <Clock className="h-3 w-3 text-[#5bc9d6]" />
                      {timeLabel(seg.time)}
                    </span>
                    <span className="mt-0.5 flex items-center justify-end gap-1 font-cinzel text-[8px] uppercase tracking-[0.12em] text-bone-dim">
                      <CalendarDays className="h-2.5 w-2.5 text-[#5bc9d6]/70" aria-hidden="true" />
                      {shortSegmentDate(seg.date)}
                    </span>
                  </span>

                  <ScrollText className="h-3.5 w-3.5 shrink-0 text-ash opacity-0 -translate-x-1 group-hover/row:opacity-100 group-hover/row:translate-x-0 group-hover/row:text-[#8ce8f2] transition-all duration-300" />
                </button>
              );
            }

            return (
              <div
                key={seg.id}
                className="group/row flex min-w-0 items-center gap-2 sm:gap-2.5 rounded-lg border border-[#d4a459]/22 bg-[#0a0708]/60 px-2.5 py-2 sm:px-3.5 sm:py-2.5 hover:bg-[#170b0d]/80 hover:border-[#e6c37a]/45 transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => onOpenRulesModal(seg)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left rounded focus:outline-none focus-visible:ring-1 focus-visible:ring-[#f4da9c]"
                >
                  <Gem className="h-2.5 w-2.5 shrink-0 text-[#d9a85b]/80 group-hover/row:text-[#f4da9c] group-hover/row:drop-shadow-[0_0_6px_rgba(244,218,156,0.75)] transition-all" />

                  <span className="min-w-0 flex-1">
                    <span className="block font-cinzel text-xs sm:text-[13px] font-bold leading-snug text-bone group-hover/row:text-[#f8ebd0] transition-colors sm:truncate">
                      {seg.title}
                    </span>
                    <span className="block font-cinzel text-[8px] sm:text-[9px] uppercase tracking-[0.14em] text-[#e7b3b3]/85 truncate">
                      Hosted by {segmentHostLabel(seg.houseId, FOUR_HOUSES) || UNASSIGNED_HOST_LABEL}
                    </span>
                  </span>

                  <span className="shrink-0 text-right">
                    <span
                      className="flex items-center justify-end gap-1 font-cinzel text-[9px] sm:text-[10px] font-bold text-gold-2 tabular-nums whitespace-nowrap"
                      title={isTimeTba(seg.time) ? TIME_TBA_TITLE : undefined}
                    >
                      <Clock className="h-3 w-3 text-[#d9a85b]" />
                      {timeLabel(seg.time)}
                    </span>
                    <span className="mt-0.5 flex items-center justify-end gap-1 font-cinzel text-[8px] uppercase tracking-[0.12em] text-bone-dim">
                      <CalendarDays className="h-2.5 w-2.5 text-[#d9a85b]/70" aria-hidden="true" />
                      {shortSegmentDate(seg.date)}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* ── Solo bundle offers: combine individual trials & save ─ */}
        {soloPackages.length > 0 && (
          <div className="mt-4 rounded-lg border border-gold/40 bg-[#120d07]/70 p-3.5 sm:p-4">
            <div className="flex items-center justify-center gap-2">
              <Gift className="h-3.5 w-3.5 text-gold-2" />
              <span className="font-cinzel text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-gold-2">
                Solo Packages
              </span>
            </div>
            <dl className="mt-3 space-y-2">
              {soloPackages.map((pkg, pkgIdx) => (
                <div
                  key={pkgIdx}
                  className="flex items-baseline justify-between gap-3 border border-[#d4a459]/25 bg-ink/55 px-3 py-2"
                >
                  <dt className="font-cinzel text-[10px] sm:text-[11px] font-semibold text-bone">
                    {pkg.label}
                  </dt>
                  <dd className="shrink-0 font-cinzel text-[11px] sm:text-xs font-bold text-gold-2 tabular-nums">
                    {pkg.amount}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2.5 text-center font-cinzel text-[8.5px] sm:text-[9px] uppercase tracking-[0.16em] text-bone-dim">
              Bundle individual trials &amp; save
            </p>
          </div>
        )}

        {/* ── Condensed decree: prize / venue / dates / format ─ */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 border-t border-[#5bc9d6]/20 pt-4">
          <div className="flex items-start gap-2">
            <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#5bc9d6]" />
            <div className="min-w-0">
              <span className="block font-cinzel text-[8px] uppercase tracking-[0.2em] text-ash">
                Venue
              </span>
              <span className="block text-[11px] sm:text-xs font-semibold text-bone leading-snug">
                {venueSummary}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <CalendarDays className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#5bc9d6]" />
            <div className="min-w-0">
              <span className="block font-cinzel text-[8px] uppercase tracking-[0.2em] text-ash">
                Dates
              </span>
              <span className="block text-[11px] sm:text-xs font-semibold text-bone leading-snug">
                {dateSummary}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <ShieldHalf className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#5bc9d6]" />
            <div className="min-w-0">
              <span className="block font-cinzel text-[8px] uppercase tracking-[0.2em] text-ash">
                Format
              </span>
              <span className="block text-[11px] sm:text-xs font-semibold text-bone leading-snug">
                {group.formatLabel}
              </span>
              <span className="block text-[9px] text-bone-dim">
                {segments.length} trials
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

const Segments: React.FC<SegmentsProps> = ({ onOpenRulesModal, focusGroup }) => {
  const { content } = useContent();
  const FEST_METADATA = content.meta;
  const hero = content.pageHeroes.segments;
  const heroDescription =
    hero?.description ??
    `${content.segments.length} trials, three banners of contest. Choose your ground — group, solo or online — and read the royal decrees.`;
  const segmentGroups = buildSegmentGroups(content.segments);
  /* The on-ground banners sit side by side; the online banner — which carries
     the most trials — runs full width beneath them with a two-column roster.
     A banner with no segments is dropped entirely. */
  const groundGroups = segmentGroups.filter((g) => g.key !== 'online');
  const onlineGroup = segmentGroups.find((g) => g.key === 'online');
  const groundColumns = groundGroups.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-2';
  const [highlightedGroup, setHighlightedGroup] = React.useState<SegmentGroupKey | null>(null);

  React.useEffect(() => {
    if (!focusGroup) return;
    let cancelled = false;
    let raf2 = 0;
    let clearTimer = 0;

    const scrollToTarget = () => {
      if (cancelled) return;
      const target = document.getElementById(`${focusGroup.key}-segments`);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setHighlightedGroup(focusGroup.key);
      clearTimer = window.setTimeout(() => {
        if (!cancelled) setHighlightedGroup(null);
      }, 2200);
    };

    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(scrollToTarget);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (clearTimer) window.clearTimeout(clearTimer);
    };
  }, [focusGroup]);

  return (
    <div className="pt-24 pb-20 px-4 text-bone max-w-6xl mx-auto space-y-24">
      {/* Page Hero */}
      <PageHero
        image={hero?.image ?? '/images/tour.webp'}
        eyebrow={hero?.eyebrow ?? 'The Citadel Trials of Skill'}
        title={hero?.title ?? 'Tourneys & Competitions'}
        description={heroDescription}
      >
        <div className="inline-flex items-center gap-3 rounded-2xl border border-gold/40 bg-ink-3/40 px-5 py-2.5 font-cinzel text-xs font-bold text-gold-2 backdrop-blur-md sm:text-sm">
          <Trophy className="h-4 w-4 text-gold" />
          <span>
            Total Festival Prize Vault: <strong>{FEST_METADATA.totalPrizePool}</strong>
          </span>
        </div>
      </PageHero>

      {/* Hint line */}
      <Reveal>
        <div className="flex items-center justify-center gap-2 text-xs font-cinzel text-bone-dim">
          <ScrollText className="w-3.5 h-3.5 text-[#5bc9d6]" />
          <span>Select any trial to inspect its full decrees &amp; judging rules</span>
        </div>
      </Reveal>

      {/* The framed trial banners. Which segments appear under each banner
          is set per segment in the Admin Console (Trial group). */}
      {groundGroups.length > 0 && (
        <div className={`grid grid-cols-1 gap-16 ${groundColumns} lg:items-start lg:gap-6`}>
          {groundGroups.map((group, idx) => (
            <div key={group.key} id={`${group.key}-segments`} className="scroll-mt-28">
              <Reveal delay={idx * 80}>
                <GroupFrameCard
                  group={group}
                  highlighted={highlightedGroup === group.key}
                  onOpenRulesModal={onOpenRulesModal}
                />
              </Reveal>
            </div>
          ))}
        </div>
      )}

      {onlineGroup && (
        <div id="online-segments" className="scroll-mt-28">
          <Reveal delay={80}>
            <GroupFrameCard
              group={onlineGroup}
              wide
              highlighted={highlightedGroup === 'online'}
              onOpenRulesModal={onOpenRulesModal}
            />
          </Reveal>
        </div>
      )}

    </div>
  );
};

export default Segments;
