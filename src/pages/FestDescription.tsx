import React, { useState } from 'react';
import { useContent } from '../content/ContentContext';
import { isTimeTba, timeLabel, TIME_TBA_TITLE } from '../utils/segments';
import type { FestDaySchedule } from '../types';
import { Reveal } from '../components/Reveal';
import CitadelArenas from '../components/CitadelArenas';
import Button from '../components/ui/Button';
import EyebrowRule from '../components/ui/EyebrowRule';
import ResponsiveImg from '../components/ui/ResponsiveImg';
import { 
  MapPin, 
  ShieldCheck, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Crown,
  Atom,
  BookOpen,
  Brain,
  Camera,
  Compass,
  Feather,
  Gavel,
  ScrollText,
  Sparkles,
  Swords,
  Trophy,
  Ticket,
} from 'lucide-react';


/* ---- Images used by this page. To use your own photos, just replace the
        files in public/images (or change these two paths). ---- */
const HERO_IMAGE = '/images/hero-castle.webp';
const LORE_IMAGE = '/images/red-keep.webp';


/* Brushed-silver heading look */
const SILVER =
  'text-gold-2 [text-shadow:0_1px_0_rgba(231,227,216,0.12),0_2px_6px_rgba(0,0,0,0.75),0_0_28px_rgba(31,138,145,0.25)]';


/* Thin silver rule with a teal diamond in the centre */
const OrnamentRule: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-16 bg-gradient-to-r from-transparent to-iron sm:w-28" />
    <span className="h-1.5 w-1.5 rotate-45 border border-ember/80 bg-ink-3 shadow-[0_0_8px_rgba(31,138,145,0.6)]" />
    <span className="h-px w-16 bg-gradient-to-l from-transparent to-iron sm:w-28" />
  </div>
);


/* Small-caps label with a crown in front */
const Eyebrow: React.FC<{ children: React.ReactNode; align?: 'center' | 'start' }> = ({
  children,
  align = 'center'
}) => (
  <p
    className={`flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.34em] text-bone-dim ${
      align === 'center' ? 'justify-center' : 'justify-start'
    }`}
  >
    <Crown className="h-3.5 w-3.5 text-ember" />
    {children}
  </p>
);


/* Monogram shown when a guest has no portrait uploaded yet. */
const initialsOf = (name: string): string => {
  const clean = name.replace(/^(Prof\.|Dr\.|Md\.)\s+/i, '');
  const letters = clean
    .split(' ')
    .filter((word) => word.length > 1)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return letters || '?';
};


/* Pick a schedule icon from the event title / type */
const getEventIcon = (title: string, type: string): React.ElementType => {
  const t = title.toLowerCase();
  if (type === 'ceremony') return t.includes('closing') || t.includes('prize') || t.includes('coronation') ? Trophy : Crown;
  if (t.includes('debate')) return BookOpen;
  if (t.includes('auction')) return Gavel;
  if (t.includes('physics')) return Atom;
  if (t.includes('english')) return Feather;
  if (t.includes('quiz')) return Brain;
  if (t.includes('photo')) return Camera;
  if (t.includes('hunt')) return Compass;
  return Sparkles;
};


const LORE_STATS = [
  { value: '1869', label: 'Citadel Founded', stone: 'lore-stone--founding' },
  { value: '4 Houses', label: 'Club Alliance', stone: 'lore-stone--houses' },
  { value: '2 Days', label: 'Winter Glory', stone: 'lore-stone--days' }
];


const FestDescription: React.FC = () => {
  const { content } = useContent();
  const FEST_SCHEDULE = content.schedule;
  const SPECIAL_GUESTS = content.specialGuests ?? [];
  const FEST_METADATA = content.meta;
  const registrationOpen = Boolean(FEST_METADATA.registrationOpen);
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);


  const EMPTY_DAY: FestDaySchedule = { day: selectedDay, date: '', title: '', gotTitle: '', description: '', events: [] };
  const activeDaySchedule = FEST_SCHEDULE.find(d => d.day === selectedDay) ?? FEST_SCHEDULE[0] ?? EMPTY_DAY;


  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };


  const scrollToLore = () => {
    document.getElementById('fest-lore')?.scrollIntoView({ behavior: 'smooth' });
  };


  return (
    <div className="text-bone">


      {/* ========================================================
          HERO — THE CHRONICLE OF THE REALM
      ======================================================== */}
      <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ResponsiveImg
            src={HERO_IMAGE}
            alt="The Red Citadel of Chittagong College under a winter storm"
            sizes="100vw"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/45 to-ink" />
          <div className="absolute inset-0 bg-[radial-gradient(85%_70%_at_50%_45%,transparent_35%,rgba(2,10,11,0.85)_100%)]" />
        </div>


        {/* torch glows */}
        <div className="animate-ember pointer-events-none absolute bottom-24 left-[12%] h-40 w-40 rounded-full bg-ember/10 blur-3xl" />
        <div className="animate-ember pointer-events-none absolute bottom-32 right-[12%] h-40 w-40 rounded-full bg-ember/10 blur-3xl" style={{ animationDelay: '1.6s' }} />


        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-28 pb-24 text-center">
          {/* Eyebrow — the chronicler's rule: hairlines + ember diamonds, no icon */}
          <EyebrowRule className="animate-fade-up">The Chronicler's Parchment</EyebrowRule>


          <h1
            className={`font-cinzel animate-fade-up mt-8 text-4xl font-bold leading-[1.08] tracking-wide sm:text-6xl lg:text-[4.6rem] ${SILVER}`}
            style={{ animationDelay: '120ms' }}
          >
            The Chronicle{' '}
            <span className="font-garamond text-[0.52em] font-normal italic tracking-normal text-bone/90">
              of the
            </span>{' '}
            Realm
          </h1>


          <p
            className="animate-fade-up mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-bone/90 sm:text-[15px]"
            style={{ animationDelay: '240ms' }}
          >
            Founded in 1869, Chittagong College stands as one of the most venerable educational citadels in Bengal. Carnaval da Chittagong College is the grand winter convergence where our four legendary student clubs join forces to crown the realm’s brightest champions.
          </p>
        </div>


        {/* scroll cue */}
        <button
          type="button"
          onClick={scrollToLore}
          aria-label="Scroll to the lore"
          className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-ember/80 transition-colors hover:text-ember"
        >
          <span className="flex h-9 w-9 rotate-45 items-center justify-center border border-ember/50 bg-ink-2/70 backdrop-blur-sm">
            <ChevronDown className="h-4 w-4 -rotate-45 animate-bob" />
          </span>
        </button>
      </section>


      {/* ---------- all other sections ---------- */}
      <div className="mx-auto max-w-7xl space-y-40 px-4 py-24 sm:px-6 lg:px-8">


        {/* ========================================================
            THE LORE OF THE RED CITADEL
        ======================================================== */}
  <section id="fest-lore" className="grid items-center gap-14 lg:grid-cols-2">

        {/* Text column */}
        <Reveal direction="left">
          <div className="lore-parchment">
            <h2 className={`font-cinzel mt-0 text-base font-bold leading-tight tracking-wide sm:text-lg ${SILVER}`}>
              Where Ancient Wisdom Meets Fierce Ambition
            </h2>
            <p className="mt-2.5 text-[12px] leading-[1.6] text-bone/90 sm:text-[13px]">
              Perched atop the hills of Chawkbazar, Chittagong College has nurtured prime ministers, scholars, scientists, and artists. When winter embraces the campus towers, the four guardian clubs—Physics & Astronomy, English Literature, Debating, and Photography—raise their banners.
            </p>
            <p className="font-garamond mt-2 text-[12.5px] italic leading-[1.6] text-bone-dim sm:text-[13.5px]">
              For two days the campus becomes an arena of science, language, debate, and the lens — and you are part of this living saga.
            </p>
            {/* Stats */}
            <div className="mx-auto mt-3 grid max-w-xs grid-cols-3 gap-1.5 sm:max-w-sm sm:gap-2.5">
              {LORE_STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 120}>
                  <div className="h-full px-1 py-2 text-center sm:px-1.5">
                    <p className="lore-stone__value font-cinzel text-[13px] font-bold leading-none sm:text-[15px]">{s.value}</p>
                    <p className="lore-stone__label mt-1 text-[6.5px] font-semibold uppercase leading-[1.2] tracking-[0.2em] sm:text-[7.5px]">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
        {/* Image column */}
          <Reveal direction="right" className="relative">
            <div className="corner-frame relative overflow-hidden border border-iron/40">
              <span className="corner tl z-10" />
              <span className="corner tr z-10" />
              <span className="corner bl z-10" />
              <span className="corner br z-10" />
              <ResponsiveImg
                src={LORE_IMAGE}
                alt="The historic red keep of Chawkbazar campus grounds"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                loading="lazy"
                decoding="async"
                className="h-[300px] w-full object-cover transition-transform duration-[1.8s] ease-out hover:scale-105 sm:h-[380px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20" />
            </div>
            {/* caption card */}
            <div className="frost-card absolute -bottom-6 left-6 right-6 flex items-center gap-3 px-5 py-4 sm:left-auto sm:right-8 sm:max-w-xs">
              <MapPin className="h-4 w-4 shrink-0 text-ember" />
              <div>
                <p className="font-cinzel text-[13px] font-bold tracking-wide text-gold-2">
                  The Historic Red Keep
                </p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-bone-dim">
                  Chawkbazar Campus Grounds
                </p>
              </div>
            </div>
          </Reveal>
        </section>


        {/* ========================================================
            INTERACTIVE FEST SCHEDULE / TIMELINE
        ======================================================== */}
        <section>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>The Citadel Order of Events</Eyebrow>
            <h2 className={`font-cinzel mt-5 text-4xl font-bold tracking-wide sm:text-5xl ${SILVER}`}>
              The Festival Itinerary
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-bone-dim sm:text-base">
              Select a festival day to reveal tournament rounds, ceremonies, and stage acts.
              Exact times are still to be announced.
            </p>
            <OrnamentRule className="mt-8" />
          </Reveal>


          {/* Day selector */}
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {FEST_SCHEDULE.map((day) => {
              const isSelected = selectedDay === day.day;
              return (
                <button
                  key={day.day}
                  onClick={() => {
                    setSelectedDay(day.day);
                  }}
                  className={`btn-shine rounded-full px-7 py-3 text-[11px] font-bold uppercase tracking-[0.24em] transition-all duration-300 ${
                    isSelected
                      ? 'border border-[#e7e3d8]/60 bg-gradient-to-b from-[#e7e3d8] to-[#9e9f9f] text-ink shadow-[0_14px_28px_-16px_rgba(0,0,0,0.95)]'
                      : 'border border-iron/60 bg-transparent text-bone-dim hover:border-[#c9d2d2]/70 hover:text-[#e7e3d8]'
                  }`}
                >
                  Day {day.day}: {day.gotTitle.split(':')[0]}
                </button>
              );
            })}
          </Reveal>


          {/* Active day panel */}
          <div key={activeDaySchedule.day} className="animate-fade-up mx-auto mt-10 max-w-5xl">
            <div className="stone-panel mx-auto max-w-5xl space-y-4 px-4 py-2.5 sm:px-6 sm:py-3">




              {/* Day heading */}
              <div className="flex items-start gap-3 border-b border-iron/30 pb-3.5">
                <div className="animate-float hidden shrink-0 text-[#5bc9d6] sm:block">
                  <Compass className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-cinzel text-base font-bold tracking-wide text-[#5bc9d6] sm:text-lg">
                    {activeDaySchedule.gotTitle}
                  </h3>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-bone-dim sm:text-[11px]">
                    {activeDaySchedule.date} &middot; Times TBA
                  </p>
                  <p className="font-garamond mt-1 max-w-2xl text-[12px] italic leading-snug text-bone/85 sm:text-[13px]">
                    {activeDaySchedule.description}
                  </p>
                </div>
              </div>
              {/* Timeline rows */}
              <ol className="mt-2">
                {activeDaySchedule.events.map((evt, idx) => {
                  const Icon = getEventIcon(evt.title, evt.type);
                  return (
                    <li
                      key={`${activeDaySchedule.day}-${idx}`}
                      className="group grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1 border-b border-iron/20 py-2.5 transition-colors duration-300 last:border-0 sm:grid-cols-[70px_auto_1fr_auto] sm:gap-x-4 sm:px-3"
                    >
                      {/* Time chip — “TBA” while the hour is unannounced */}
                      <span
                        className={`inline-flex items-center text-[11px] font-bold tracking-[0.14em] transition-colors duration-300 group-hover:text-gold-2 ${
                          isTimeTba(evt.time) ? 'text-bone-dim italic' : 'text-[#5bc9d6]'
                        }`}
                        title={TIME_TBA_TITLE}
                      >
                        {timeLabel(evt.time)}
                      </span>


                      {/* Icon */}
                      <span className="hidden items-center justify-center text-[#5bc9d6] transition-colors duration-300 group-hover:text-gold-2 sm:flex">
                        <Icon className="h-5 w-5" />
                      </span>


                      {/* Title + house */}
                      <div className="col-span-2 sm:col-span-1">
                        <p className="text-[13px] font-semibold text-white transition-colors duration-300 group-hover:text-gold-2 sm:text-sm">
                          {evt.title}
                        </p>
                        {evt.house && (
                          <p className="mt-0.5 text-[10px] tracking-wide text-bone-dim">
                            Presented by <span className="text-[#5bc9d6]">{evt.house}</span>
                          </p>
                        )}
                      </div>




                      {/* Venue + type */}
                      <div className="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1 sm:col-span-1 sm:justify-end">
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-bone-dim">
                          <MapPin className="h-3.5 w-3.5 text-[#5bc9d6]" />
                          {evt.venue}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                            evt.type === 'ceremony'
                              ? 'text-[#5bc9d6]'
                              : 'text-bone-dim'
                          }`}
                        >
                          {evt.type}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>


        {/* ========================================================
            CAMPUS CITADEL INTERACTIVE MAP
        ======================================================== */}
        <CitadelArenas />


        {/* ========================================================
            THE CITADEL CODEX & SAFETY RULES — carved stone decrees
        ======================================================== */}
        <section>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>The Law of the Land</Eyebrow>
            <h2 className={`font-cinzel mt-5 text-2xl font-bold tracking-wide sm:text-3xl ${SILVER}`}>
              The Citadel Codex
            </h2>
            <p className="mt-3 font-cinzel text-[11px] uppercase tracking-[0.3em] text-bone-dim sm:text-xs">
              Rules of Honor — enforced by the Commander of the City Watch
            </p>
            <OrnamentRule className="mt-6" />
          </Reveal>

          <Reveal direction="zoom" duration={1100} className="mt-10">
            <div className="relative rounded-xl border border-[#2f5557]/60 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(23,104,110,0.10),transparent_65%)] px-4 py-6 shadow-[inset_0_0_36px_rgba(2,10,11,0.35)] sm:px-6 sm:py-7">
              {/* corner brackets */}
              <span className="pointer-events-none absolute top-2 left-2 h-5 w-5 border-t-2 border-l-2 border-gold-2/60" aria-hidden="true" />
              <span className="pointer-events-none absolute top-2 right-2 h-5 w-5 border-t-2 border-r-2 border-gold-2/60" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 border-b-2 border-l-2 border-gold-2/60" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b-2 border-r-2 border-gold-2/60" aria-hidden="true" />

              {/* shield medallion crest */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2" aria-hidden="true">
                <span className="flex h-10 w-10 rotate-45 items-center justify-center border border-[#5bc9d6]/60 bg-ink-2 shadow-[0_0_24px_rgba(91,201,214,0.45)]">
                  <ShieldCheck className="h-4 w-4 -rotate-45 text-[#8ce8f2]" />
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3 sm:gap-6">
                {[
                  {
                    numeral: 'I',
                    icon: <ScrollText className="h-4 w-4" />,
                    title: 'Valid Identification',
                    body: registrationOpen
                      ? 'All students and warriors must carry their institution ID card along with their digital or printed Tickify QR Pass for access.'
                      : 'All students and warriors must carry their institution ID card along with their official digital or printed festival pass for access.'
                  },
                  {
                    numeral: 'II',
                    icon: <Swords className="h-4 w-4" />,
                    title: 'Sanctity of the Arena',
                    body: 'No sharp objects, fire hazards, or prohibited items are permitted inside campus grounds. All equipment brought for segments must clear gate inspection.'
                  },
                  {
                    numeral: 'III',
                    icon: <Gavel className="h-4 w-4" />,
                    title: 'Knightly Conduct',
                    body: 'Respect all house delegates, faculty grand maesters, and volunteer marshals. Unruly conduct results in immediate banishment.'
                  }
                ].map((decree, i) => (
                  <Reveal key={decree.numeral} delay={i * 110} className="h-full">
                    <div className="codex-decree relative h-full p-4 sm:p-5">
                      {/* hanging numeral seal */}
                      <div className="flex items-center justify-between">
                        <span className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#5bc9d6]/45 bg-ink-2/90">
                          <span className="font-cinzel text-[13px] font-bold -rotate-45 text-[#8ce8f2]">{decree.numeral}</span>
                        </span>
                        <span className="text-[#5bc9d6]">{decree.icon}</span>
                      </div>
                      <h3 className="mt-3 font-cinzel text-[13px] font-bold tracking-wide text-white sm:text-sm">
                        {decree.title}
                      </h3>
                      <span className="mt-1.5 block h-px w-10 bg-gradient-to-r from-[#5bc9d6]/70 to-transparent" aria-hidden="true" />
                      <p className="mt-2 text-[11px] leading-relaxed text-bone-dim sm:text-xs">
                        {decree.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* enforcement strip */}
              <div className="mt-4 flex items-center justify-center gap-3 border-t border-[#5bc9d6]/20 pt-4 text-center">
                <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-[#5bc9d6]/40 sm:block" aria-hidden="true" />
                <p className="font-cinzel text-[9px] uppercase tracking-[0.26em] text-[#9fd8d2] sm:text-[10px]">
                  Breaking the Codex earns swift banishment beyond the walls
                </p>
                <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-[#5bc9d6]/40 sm:block" aria-hidden="true" />
              </div>
            </div>
          </Reveal>
        </section>


        {/* ========================================================
            TICKIFY PORTAL BANNER (only shown when registration is open)
        ======================================================== */}
        {registrationOpen && (
          <section className="relative py-24 md:py-28 px-4 max-w-7xl mx-auto">
            <Reveal direction="zoom">
            <div className="tickify-frame relative overflow-hidden text-center max-w-4xl mx-auto px-6 py-8 md:px-10 md:py-9">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ink-2 border border-[#5bc9d6]/45 text-[11px] font-cinzel uppercase tracking-widest mb-3">
                <Ticket className="w-3.5 h-3.5 text-[#5bc9d6]" />
                Official Ticketing Partner: Tickify
              </div>
              <h2 className="font-cinzel text-lg sm:text-2xl md:text-[1.7rem] font-extrabold text-white tracking-wide mb-2">
                SECURE YOUR WRIT OF ADMISSION ON TICKIFY
              </h2>
              <p className="font-sans text-xs md:text-sm text-bone-dim max-w-lg mx-auto mb-5">
                Secure your official festival passes and segment registrations directly through Tickify.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  href={FEST_METADATA.tickifyLink}
                  external
                  className="w-full sm:w-auto"
                >
                  BOOK TICKETS ON TICKIFY
                </Button>
              </div>
            </div>
            </Reveal>
          </section>
        )}


        {/* ========================================================
            SPECIAL GUESTS — honoured visitors of the realm
            (portrait on one side, name · title · university on the
            other; sides alternate per guest. Edited from
            /admin → Special Guests.)
        ======================================================== */}
        {SPECIAL_GUESTS.length > 0 && (
          <section id="special-guests">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Eyebrow>Honoured Guests of the Realm</Eyebrow>
              <h2 className={`font-cinzel mt-5 text-4xl font-bold tracking-wide sm:text-5xl ${SILVER}`}>
                Special Guests
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-bone-dim sm:text-base">
                Distinguished voices who honour the winter fest with their presence.
              </p>
              <OrnamentRule className="mt-8" />
            </Reveal>


            <div className="mt-14 space-y-16 sm:space-y-20">
              {SPECIAL_GUESTS.map((guest, index) => {
                const portraitFirst = index % 2 === 0;
                return (
                  <Reveal key={guest.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                    {/* ---------- portrait ---------- */}
                    <div className={portraitFirst ? '' : 'lg:order-2'}>
                      <div className="guest-portrait-wrap relative mx-auto w-full max-w-[560px]">
                        <span className="guest-portrait-backplate" aria-hidden="true" />
                        <div className="guest-portrait-mat corner-frame relative overflow-hidden">
                          <span className="corner tl z-10" />
                          <span className="corner tr z-10" />
                          <span className="corner bl z-10" />
                          <span className="corner br z-10" />
                          {guest.image ? (
                            /* Keep the complete uploaded portrait visible; the new
                               treatment is a layered frame around it, not a crop. */
                            <ResponsiveImg
                              src={guest.image}
                              alt={guest.name || 'Special guest'}
                              sizes="(max-width: 1024px) 100vw, 50vw"
                              loading="lazy"
                              decoding="async"
                              className="guest-portrait-image block h-auto w-full"
                            />
                          ) : (
                            <div className="flex h-[300px] w-full items-center justify-center bg-[radial-gradient(80%_70%_at_50%_35%,rgba(23,104,110,0.28),rgba(2,10,11,0.95))] sm:h-[400px]">
                              <span className="font-cinzel-dec text-6xl leading-none text-gold-2/85 [text-shadow:0_2px_18px_rgba(0,0,0,0.8)] sm:text-7xl">
                                {initialsOf(guest.name)}
                              </span>
                            </div>
                          )}
                          <span className="guest-portrait-caption" aria-hidden="true">
                            <span /> Honoured Guest <span />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* ---------- name · title · university ---------- */}
                    <div className={portraitFirst ? '' : 'lg:order-1'}>
                      <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.34em] text-bone-dim">
                        <Crown className="h-3.5 w-3.5 text-ember" />
                        Special Guest {String(index + 1).padStart(2, '0')}
                      </p>
                      <h3 className={`font-cinzel mt-4 text-2xl font-bold tracking-wide sm:text-3xl ${SILVER}`}>
                        {guest.name || 'To Be Announced'}
                      </h3>
                      <div className="mt-4 flex items-center gap-2.5" aria-hidden="true">
                        <span className="h-px w-14 bg-gradient-to-r from-[#5bc9d6]/75 to-transparent" />
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#5bc9d6]/85 shadow-[0_0_8px_rgba(31,138,145,0.7)]" />
                      </div>
                      {guest.title?.trim() && (
                        <p className="mt-4 font-cinzel text-[11px] font-bold uppercase tracking-[0.26em] text-[#9fd8d2] sm:text-xs">
                          {guest.title}
                        </p>
                      )}
                      {guest.institution?.trim() && (
                        <p className="mt-2 font-garamond text-base italic leading-snug text-bone/90 sm:text-lg">
                          {guest.institution}
                        </p>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </section>
        )}


      </div>


    </div>
  );
};

export default FestDescription;
