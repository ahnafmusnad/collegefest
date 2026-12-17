import { SHOW_PRE_REGISTRATION_BUTTONS } from '../content/preRegistration';
import React from 'react';
import { PageType, ClubHouse, Segment } from '../types';
import { useContent } from '../content/ContentContext';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';
import ResponsiveImg from '../components/ui/ResponsiveImg';
import HouseScroll from '../components/HouseScroll';
import LiveCountdown from '../components/LiveCountdown';
import StatsPanel from '../components/StatsPanel';
import AboutFestPanel from '../components/AboutFestPanel';
import SwordDivider from '../components/ui/SwordDivider';
import GemDivider from '../components/ui/GemDivider';
import ProclamationPlaque from '../components/ui/ProclamationPlaque';
import Button from '../components/ui/Button';
import PreRegisterButton from '../components/ui/PreRegisterButton';
import FitText from '../components/ui/FitText';
import SortingTrialBanner from '../components/SortingTrialBanner';
import { 
  Compass,
  Crown, 
  Ticket, 
  HelpCircle,
  MessageCircleQuestion,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';

const MEHFIL_REGISTRATION_URL = 'https://forms.gle/3aQvNecjzktjPZu18';

interface HomeProps {
  onNavigate: (page: PageType) => void;
  onNavigateToGroupSegments: () => void;
  onOpenSortingQuiz: () => void;
  onOpenRulesModal: (segment: Segment) => void;
  /** Opens the house archive modal (rendered at the App root, above the navbar). */
  onOpenLore: (house: ClubHouse) => void;
  userPledgedHouse: ClubHouse | null;
}

export const Home: React.FC<HomeProps> = ({
  onNavigate,
  onNavigateToGroupSegments,
  onOpenSortingQuiz,
  onOpenRulesModal,
  onOpenLore,
  userPledgedHouse
}) => {
  const { content } = useContent();
  const FEST_METADATA = content.meta;
  const registrationOpen = Boolean(FEST_METADATA.registrationOpen);
  const FOUR_HOUSES = content.houses;
  const FEST_SEGMENTS = content.segments;
  const FAQS = registrationOpen
    ? content.faqs
    : content.faqs.map((item) => {
        if (!/tickify/i.test(item.a)) return item;
        if (/register/i.test(item.q)) {
          return {
            ...item,
            a: 'Official festival registration and the ticketing portal will open soon. In the meantime, teams competing in Group Segments can pre-register directly from the Segments page.',
          };
        }
        return {
          ...item,
          a: item.a
            .replace(
              /Registration is open to all eligible students through Tickify\./i,
              'Official registration will open soon for all eligible students.'
            )
            .replace(/through Tickify/gi, 'once the registration portal opens')
            .replace(/on Tickify/gi, 'once the registration portal opens'),
        };
      });
  /* The four headlining contests shown on the throne-room floor,
     in herald order matching the great banner. */
  const FEATURED_SEGMENTS = [
    'seg-debate-fest',
    'seg-physics-auction',
    'seg-physics-olympiad',
    'seg-macro-photography'
  ]
    .map((id) => FEST_SEGMENTS.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  /* PERF FIX: the countdown timer and its 1-second setInterval used to live
     right here, inside this 469-line component. Every tick re-rendered the
     whole homepage. It now lives in <LiveCountdown />, a tiny leaf component
     that re-renders on its own - see where <LiveCountdown /> is used below. */

  const HOUSE_TILT = ['-rotate-[0.6deg]', 'rotate-[0.5deg]', '-rotate-[0.4deg]', 'rotate-[0.7deg]'];
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="relative text-bone">
      
      {/* ========================================================
          HERO SECTION WITH VISIBLE IRON THRONE BACKGROUND
          "the home page should have a bg of a game of thrones's iron throne, that would be epic...
           the bg of the home page should not be too dark, it should at least be visiable"
      ======================================================== */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
        
        {/* Layer 1: Background Iron Throne Image */}
        <div className="absolute inset-0 hero-throne-bg transition-all duration-700" />

        {/* Layer 2: Atmospheric Lighting & Gradients (visible throne with frosty vignette) */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/20 to-ink/60" />
        <div className="absolute inset-0 bg-ink/28" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,_rgba(158,42,43,0.10)_0%,_transparent_65%)] pointer-events-none" />

        {/* Layer 3: Hero Content */}
        <div className="relative z-10 w-full min-w-0 max-w-5xl mx-auto text-center space-y-6">
          
          {/* Fest Proclamation Plaque */}
          <ProclamationPlaque />

          {/* Main Fest Heading
              "CARNAVAL" and "DA CHITTAGONG COLLEGE" are auto-fitted so each
              line spans EXACTLY the length of the sword divider beneath it,
              on every device — the sword is the ruler of the title. */}
          <div className="hero-ruler w-full min-w-0 max-w-3xl mx-auto px-4 space-y-3">
            <h1 aria-label="Carnaval da Chittagong College" className="font-got font-normal text-white tracking-[0.06em] drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
              <FitText as="span" max={168} min={20}>CARNAVAL</FitText>
            </h1>
            <SwordDivider className="!max-w-none !px-0 mt-1 mb-1" />
            {/* The right-to-left colour sweep, RESTORED. The old
                single-layer bg-clip-text + animated background-position
                went invisible in Instagram's in-app WebKit browser, so
                the sweep now lives on a ::before copy (data-text) laid
                over SOLID silver base text — if a browser drops the
                animated layer the words still render, never vanish.
                The breathing glow still animates on the wrapper. */}
            <p className="font-got font-normal text-white tracking-[0.06em] drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">
              <FitText as="span" max={56} min={9}>
                <span>DA </span>
                <span className="frost-glow">
                  <span className="sweep-text whitespace-pre" data-text="CHITTAGONG">CHITTAGONG</span>
                </span>
                <span> </span>
                <span className="frost-glow">
                  <span className="sweep-text sweep-text-soft whitespace-pre" data-text="COLLEGE">COLLEGE</span>
                </span>
              </FitText>
            </p>
            <p className="font-cinzel text-sm sm:text-lg md:text-xl text-gold-2 font-medium tracking-widest max-w-2xl mx-auto drop-shadow-md pt-2">
              &ldquo;When You Play The Game Of Thrones, You Win Or You Die.&rdquo;
            </p>
          </div>

          {/* User Pledged House Badge if available */}
          {userPledgedHouse && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-ink-2/90 border border-[#5bc9d6]/50 text-[#bfe9e4] text-xs font-cinzel tracking-widest">
              <span className="w-6 h-6 rounded-md bg-white p-0.5 shrink-0 overflow-hidden flex items-center justify-center">
                <ResponsiveImg
                  src={userPledgedHouse.logo}
                  alt=""
                  sizes="40px"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </span>
              <span>You Have Sworn Allegiance to <strong>{userPledgedHouse.houseName}</strong></span>
            </div>
          )}

          {/* Hero CTAs */}
          <div className="flex flex-col items-stretch gap-3 w-full max-w-[340px] mx-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3.5">
            {/* Direct Tickify Registration (only when registration portal is open) */}
            {registrationOpen && (
              <Button
                href={FEST_METADATA.tickifyLink}
                external
              >
                REGISTER VIA TICKIFY
              </Button>
            )}

            {/* Explore Segments */}
            <Button
              variant={registrationOpen ? 'glass' : 'primary'}
              onClick={() => {
                onNavigate('segments');
              }}
            >
              Explore Segments
            </Button>

            {/* Pre-Register for Group Segments — distinct Crimson & Burnished Gold royal seal */}
            {SHOW_PRE_REGISTRATION_BUTTONS && <PreRegisterButton
              onClick={() => {
                onNavigateToGroupSegments();
              }}
            >
              Pre-Register for Group Segments
            </PreRegisterButton>}
          </div>

          {/* Portal Opening Soon notice (shown while official registration is closed) */}
          {!registrationOpen && (
            <div className="flex justify-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 border border-gold/35 bg-ink-2/80 px-4 py-2 backdrop-blur-md shadow-[0_6px_24px_-6px_rgba(0,0,0,0.75)]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gold-2 shadow-[0_0_8px_rgba(244,218,156,0.9)] animate-pulse"
                  aria-hidden="true"
                />
                <span className="font-cinzel text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-2">
                  Registration Will Open Soon
                </span>
                <span className="hidden sm:inline text-gold/50" aria-hidden="true">◆</span>
                <span className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#bfe9e4]/90">
                  Portal Will Open Soon
                </span>
              </div>
            </div>
          )}

          {/* ========================================================
              LIVE COUNTDOWN TO THE FESTIVAL
          ======================================================== */}
          <LiveCountdown />

        </div>
      </section>

      {/* ========================================================
          FAST STATS & CITADEL HERALDRY STRIP
      ======================================================== */}
      <section className="relative z-10 px-3 py-16 sm:px-6 md:py-24 lg:py-28">
        <StatsPanel />
      </section>

      {/* ========================================================
          ABOUT THE FEST SECTION
      ======================================================== */}
      <section className="relative py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ink-2/80 border border-[#5bc9d6]/40 text-[#8ce8f2] text-xs font-cinzel tracking-widest uppercase">
            <Crown className="w-3.5 h-3.5 text-[#5bc9d6]" />
            The Saga Begins
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold silver-text tracking-wide">
            About the Fest
          </h2>
          <GemDivider className="py-1" />
        </div>

        <Reveal direction="flip" duration={1100}>
          <div className="scroll-panel mx-auto max-w-4xl px-2 py-2 sm:px-4 sm:py-2.5">
            <AboutFestPanel />
          </div>
        </Reveal>
      </section>

      {/* ========================================================
          THE FOUR GREAT HOUSES SECTION (CORE FESTIVAL IDENTITY)
      ======================================================== */}
      <section className="relative py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ink-2/80 border border-[#5bc9d6]/40 text-[#8ce8f2] text-xs font-cinzel tracking-widest uppercase">
            <Crown className="w-3.5 h-3.5 text-[#5bc9d6]" />
            The Four Pillars of Chittagong College
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#dcefee] tracking-wide [text-shadow:0_2px_10px_rgba(0,0,0,0.7),0_0_30px_rgba(91,201,214,0.25)]">
            THE FOUR GREAT HOUSES
          </h2>
          <GemDivider className="py-1" />
          <p className="font-sans text-sm sm:text-base text-bone-dim">
            Every banner represents a legendary club forged within Chittagong College's historic grounds. Explore their lore, rally behind your champions, and vote for your House.
          </p>
        </div>

        {/* 4 Houses Grid — torn scripture scrolls */}
        <div className="houses-grid">
          {FOUR_HOUSES.map((house, i) => (
            <Reveal key={house.id} delay={i * 100} className="h-full w-full max-w-[320px]">
              <HouseScroll
                logo={house.logo}
                name={house.name}
                houseName={house.houseName}
                motto={house.motto}
                lore={house.lore}
                links={house.links}
                tilt={HOUSE_TILT[i]}
                onViewLore={() => onOpenLore(house)}
              />
            </Reveal>
          ))}
        </div>

        {/* View All Clubs CTA */}
        <div className="text-center mt-12">
          <Button
            variant="glass"
            onClick={() => {
              onNavigate('clubs');
            }}
          >
            ENTER THE SANCTUARY OF HOUSES & LORE
          </Button>
        </div>
      </section>

      {/* ========================================================
          SORTING HAT TRIAL BANNER
      ======================================================== */}
      <SortingTrialBanner onBegin={onOpenSortingQuiz} />

      {/* ========================================================
          FEATURED SEGMENTS & ARENAS — royal writ plaques
      ======================================================== */}
      <section className="relative py-28 md:py-32 px-4 max-w-[88rem] mx-auto overflow-hidden">
        {/* ambient teal glow behind the grid */}
        <div className="absolute inset-x-0 top-1/3 h-[32rem] bg-[radial-gradient(60%_60%_at_50%_50%,rgba(20,94,98,0.16),transparent_70%)] pointer-events-none" />


        {/* ---------- centered header ---------- */}
        <div className="relative text-center max-w-4xl mx-auto mb-16 space-y-4">
          {/* top ornament */}
          <div className="flex items-center justify-center gap-3 text-crimson-2" aria-hidden="true">
            <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-crimson-2/70" />
            <svg viewBox="0 0 12 12" className="h-2 w-2"><path d="M6 0L12 6L6 12L0 6Z" fill="currentColor" /></svg>
            <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-crimson-2/70" />
          </div>


          {/* eyebrow flanked by arrow rules */}
          <div className="flex items-center justify-center gap-4" aria-hidden="true">
            <svg viewBox="0 0 120 8" className="hidden sm:block h-2 w-24 lg:w-32 text-crimson-2/80">
              <path d="M120 4H6M6 4l6-3M6 4l6 3" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
            <p className="font-cinzel text-xs sm:text-sm font-semibold tracking-[0.42em] text-[#5bc9d6] uppercase">
              The Great Contests
            </p>
            <svg viewBox="0 0 120 8" className="hidden sm:block h-2 w-24 lg:w-32 text-crimson-2/80">
              <path d="M0 4h114M114 4l-6-3M114 4l-6 3" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
          </div>


          {/* drop-shadow lives on this wrapper, not on the clip-text
              element itself — WebKit breaks filter + clip:text */}
          <div className="drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]">
            <h2 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-wide silver-text uppercase">
              Featured Segments &amp; Arenas
            </h2>
          </div>


          <p className="font-cinzel text-sm sm:text-base tracking-[0.34em] text-bone-dim uppercase">
            Where Talent Meets Tradition
          </p>


          {/* bottom ornament */}
          <GemDivider className="pt-1" />


          {/* view-all button, floating right on large screens */}
          <div className="hidden lg:block absolute right-0 bottom-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onNavigate('segments')}
            >
              View All Segments
            </Button>
          </div>
        </div>


        {/* view-all button on small screens */}
        <div className="lg:hidden text-center -mt-6 mb-10">
          <Button
            variant="glass"
            size="sm"
            onClick={() => onNavigate('segments')}
          >
            View All Segments
          </Button>
        </div>


        {/* ---------- the writ plaques ---------- */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-14 xl:gap-9">
          {FEATURED_SEGMENTS.map((segment, i) => (
            <Reveal key={segment.id} delay={i * 110} className="h-full">
              <TiltCard
                maxTilt={4}
                scale={1.015}
                baseShadowClassName="none"
                onClick={() => onOpenRulesModal(segment)}
                className="seg-wrap group relative h-full cursor-pointer"
              >
                <div className="seg-card h-full">
                  <div className="seg-card-inner flex flex-col p-4 xl:p-3.5">
                    {/* faint astrolabe sigil */}
                    <svg className="seg-sigil" viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true">
                      <circle cx="50" cy="50" r="46" strokeWidth="1" />
                      <circle cx="50" cy="50" r="34" strokeWidth="0.75" />
                      <circle cx="50" cy="50" r="10" strokeWidth="0.75" />
                      <path d="M50 2v96M2 50h96M16 16l68 68M84 16L16 84" strokeWidth="0.6" />
                      <path d="M50 30L70 50L50 70L30 50Z" strokeWidth="0.75" />
                    </svg>


                    {/* category, right-aligned with pip rule */}
                    <div className="relative z-10 flex flex-col items-end gap-1 mb-3">
                      <span className="font-cinzel text-[9px] font-semibold tracking-[0.28em] uppercase text-bone-dim">
                        {segment.category}
                      </span>
                      <span className="seg-cat-rule w-16" />
                    </div>


                    {/* title + got title */}
                    <h3 className="relative z-10 font-cinzel text-base xl:text-lg font-bold uppercase leading-tight text-gold-2 tracking-wide">
                      {segment.title}
                    </h3>
                    <p className="relative z-10 mt-1.5 font-garamond italic text-[12.5px] [font-variant:small-caps] tracking-wide text-bone-dim">
                      &ldquo;{segment.gotTitle}&rdquo;
                    </p>


                    {/* description */}
                    <p className="relative z-10 mt-2.5 font-sans text-[11px] leading-snug text-bone-dim/90 line-clamp-4">
                      {segment.description}
                    </p>


                    {/* footer */}
                    <div className="relative z-10 mt-auto pt-3">
                      <div className="h-px w-full bg-gradient-to-r from-iron/70 via-iron/40 to-transparent mb-2.5" />
                      <div className="flex items-center gap-2 text-bone">
                        <svg viewBox="0 0 12 12" className="h-2 w-2 text-[#5bc9d6]" aria-hidden="true">
                          <path d="M6 0.8L11.2 6L6 11.2L0.8 6Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
                        </svg>
                        <span className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase">
                          {segment.date}
                        </span>
                      </div>
                      <span className="seg-link mt-1.5">
                        Rules &amp; Entry
                        <svg className="seg-arrow h-3 w-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                          <path d="M2 8h11M9 4l4 4-4 4" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
                <span className="seg-notch-gem" aria-hidden="true" />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ========================================================
          ROYAL FAQ ACCORDION — ravens of inquiry
      ======================================================== */}
      <section id="faq" className="relative scroll-mt-24 py-24 md:py-28 px-4 max-w-5xl mx-auto space-y-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 border border-[#5bc9d6]/40 bg-ink-2/80 px-4 py-1.5 font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#8ce8f2] sm:text-xs">
            <HelpCircle className="w-3.5 h-3.5" />
            Answers from the Citadel
          </div>
          <h2 className="font-cinzel mt-5 text-3xl font-bold tracking-wide sm:text-4xl text-gold-2 [text-shadow:0_1px_0_rgba(231,227,216,0.12),0_2px_6px_rgba(0,0,0,0.75),0_0_28px_rgba(31,138,145,0.25)]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 font-garamond text-sm italic text-bone-dim sm:text-[15px]">
            Send no raven before reading these — the maesters have answered the realm&rsquo;s most common calls.
          </p>
          <GemDivider className="mt-6" />
        </Reveal>

        <div className="mx-auto max-w-3xl space-y-5">
          {FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            const answerText = registrationOpen
              ? faq.a
              : /how do i register/i.test(faq.q)
                ? 'General festival registration has not opened yet — stay tuned for the official portal announcement. In the meantime, teams can pre-register for Group Segments directly from the Segments page.'
                : faq.a.replace(
                    /Registration is open to all eligible students through Tickify\.?/i,
                    'General registration will open soon, while Group Segment pre-registration is already available on the Segments page.'
                  );
            return (
              <Reveal key={index} delay={index * 80}>
                <div className={`faq-item relative ${isOpen ? 'faq-item--open' : ''}`}>
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-3.5 p-4 text-left sm:gap-4 sm:p-5"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border font-cinzel text-xs font-bold transition-colors duration-300 sm:h-10 sm:w-10 ${
                        isOpen
                          ? 'border-[#5bc9d6]/70 bg-[#17686e]/30 text-[#8ce8f2]'
                          : 'border-iron/70 bg-ink-2/80 text-bone-dim'
                      }`}
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span
                      className={`flex-1 font-cinzel text-[13px] font-bold leading-snug transition-colors duration-300 sm:text-[15px] ${
                        isOpen ? 'text-[#dcefee]' : 'text-bone hover:text-white'
                      }`}
                    >
                      {faq.q}
                    </span>

                    <span className="relative flex h-8 w-8 shrink-0 items-center justify-center" aria-hidden="true">
                      <span className={`faq-diamond absolute h-3 w-3 rotate-45 border ${isOpen ? 'border-transparent' : 'border-ash/70 bg-transparent'}`} />
                      {isOpen ? (
                        <ChevronUp className="relative h-4 w-4 text-ink" />
                      ) : (
                        <ChevronDown className="relative h-4 w-4 text-ash" />
                      )}
                    </span>
                  </button>

                  <div className="faq-body">
                    <div>
                      <div className="border-t border-[#5bc9d6]/20 px-4 pb-5 pt-4 sm:px-5 sm:pl-[4.75rem]">
                        <p className="text-xs leading-relaxed text-bone-dim sm:text-sm">
                          {answerText}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          THE RAVENRY — hand unanswered questions to the organisers
      ======================================================== */}
      {content.qna.enabled && (
        <section className="relative px-4 pb-24 max-w-5xl mx-auto">
          <Reveal direction="up">
            <div className="frost-card relative overflow-hidden p-7 sm:p-9">
              <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t border-gold/40" aria-hidden="true" />
              <span className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r border-t border-gold/40" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b border-l border-gold/40" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b border-r border-gold/40" aria-hidden="true" />

              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-ink-3 text-gold-2">
                  <MessageCircleQuestion className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.3em] text-gold-2">
                    Still have a question?
                  </p>
                  <h3 className="mt-1.5 font-cinzel text-xl font-bold text-white sm:text-2xl">
                    Ask the Small Council
                  </h3>
                  <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-bone-dim">
                    The FAQ does not cover everything. Send your question to the core organisers — every
                    answer is published on the public Q&amp;A board for everyone to read.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Button onClick={() => onNavigate('qna')}>Ask a Question</Button>
                  <Button variant="secondary" onClick={() => onNavigate('qna')}>
                    Read Answers
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      <div className="relative isolate overflow-hidden bg-ink">
        <ResponsiveImg
          src="/images/cho.png"
          alt=""
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[58%_center] sm:object-center"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/40 to-ink" aria-hidden="true" />

        <section id="mehfil-e-suroor" aria-labelledby="mehfil-title" className="scroll-mt-36 px-4 py-20 sm:py-28">
          <Reveal direction="up" className="relative mx-auto max-w-5xl text-center">
            <GemDivider />
            <p className="mt-4 font-cinzel text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-2">
              Cultural Program · Registration Open
            </p>
            <h2 id="mehfil-title" className="mt-2 font-cinzel text-2xl font-bold text-white sm:text-3xl">Mehfil-E-Suroor</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-bone-dim">
              Join us for an evening of Qawwali on <time dateTime="2026-12-26">26 December 2026</time> at the Chittagong College Auditorium.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 font-cinzel text-sm font-bold text-gold-2">
              <Ticket className="h-4 w-4" aria-hidden="true" /> Ticket Prices
            </div>
            <dl className="mx-auto mt-3 grid max-w-xl gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-lg border border-iron bg-ink/55 p-4">
                <dt className="text-bone-dim">Offline segment participants</dt>
                <dd className="mt-1 font-cinzel font-bold text-gold-2">Tk. 149</dd>
              </div>
              <div className="rounded-lg border border-iron bg-ink/55 p-4">
                <dt className="text-bone-dim">Non-participants</dt>
                <dd className="mt-1 font-cinzel font-bold text-gold-2">Tk. 299</dd>
              </div>
            </dl>
            <div className="mx-auto mt-3 max-w-xl rounded-lg border border-iron bg-ink/55 p-4 text-sm">
              <p className="font-cinzel font-bold text-gold-2">bKash Payment</p>
              <p className="mt-1 text-bone">Personal account (Send Money): <span className="font-mono font-bold text-gold-2">01960833833</span></p>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-bone-dim">
              Only 250 seats are available. Register by <time dateTime="2026-12-25" className="font-semibold text-gold-2">25 December 2026</time>.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button href={MEHFIL_REGISTRATION_URL} external mobileLabel="Register for Mehfil">Register for Mehfil-E-Suroor</Button>
              <Button href={FEST_METADATA.tickifyLink} external variant="secondary">Register for Carnaval</Button>
            </div>
          </Reveal>
        </section>

        <section id="bangla-song-appreciation" aria-labelledby="bangla-song-appreciation-title" className="scroll-mt-36 px-3 pb-20 pt-6 sm:px-6 sm:pb-28 sm:pt-10">
          <Reveal direction="up" className="partner-banner mx-auto max-w-3xl text-center">
            <Compass className="partner-banner__compass" strokeWidth={0.24} aria-hidden="true" />
            <p className="partner-banner__motto">Winter Is Coming</p>
            <div className="partner-scroll__content">
              <div className="partner-scroll__program">
                <div>
                  <p className="partner-scroll__caption">Cultural Fest</p>
                  <p className="partner-scroll__night">
                    <span>A Night of</span>{' '}
                    <span>Ice and Fire</span>
                  </p>
                  <p className="partner-scroll__caption">Music and Performance</p>
                </div>
                <span className="partner-scroll__cross">
                  <span aria-hidden="true">×</span>
                  <span className="sr-only">in collaboration with</span>
                </span>
                <p className="partner-scroll__mehfil">
                  <span>Mehfil</span>{' '}
                  <span>e-Suroor</span>
                </p>
              </div>
              <p className="partner-scroll__intro">Proudly presents its promotional partner</p>
              <h2 id="bangla-song-appreciation-title" className="partner-scroll__logo">
                <ResponsiveImg
                  src="/images/bangla-song-appreciation-logo.webp"
                  alt="Bangla Song Appreciation"
                  width={1200}
                  height={226}
                  className="block h-auto w-full"
                />
              </h2>
              <Button href={MEHFIL_REGISTRATION_URL} external variant="glass" size="sm" className="min-h-11 px-4!">
                Register Now
              </Button>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
};
