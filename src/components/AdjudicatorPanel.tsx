import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ScrollText, X } from 'lucide-react';
import type { Adjudicator } from '../content/defaultContent';
import ResponsiveImg from './ui/ResponsiveImg';

interface Props {
  members: Adjudicator[];
  onClose: () => void;
}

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

interface DetailsProps {
  member: Adjudicator;
  onClose: () => void;
}

/** One adjudicator's institution, title and achievements in a carved popup. */
export function AdjudicatorDetails({ member, onClose }: DetailsProps) {
  const closeRef2 = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef2.current?.focus();
  }, []);
      return (
        <div
          className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-black/85 backdrop-blur-md animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="adjudicator-detail-title"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
        >
          <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
            <div
              className="rules-scroll relative m-auto w-full max-w-xl p-5 text-bone sm:p-8 md:p-9"
              onClick={(event) => event.stopPropagation()}
            >
              <span className="pointer-events-none absolute left-2 top-2 h-5 w-5 border-l-2 border-t-2 border-gold-2/70" aria-hidden="true" />
              <span className="pointer-events-none absolute right-2 top-2 h-5 w-5 border-r-2 border-t-2 border-gold-2/70" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 border-b-2 border-l-2 border-gold-2/70" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b-2 border-r-2 border-gold-2/70" aria-hidden="true" />

              <button
                ref={closeRef2}
                type="button"
                onClick={onClose}
                aria-label="Close adjudicator details"
                className="sigil-close absolute right-4 top-4 z-20 flex h-9 w-9 rotate-45 items-center justify-center border border-[#5bc9d6]/50 bg-ink-2/85 text-bone-dim hover:text-white sm:right-5 sm:top-5"
              >
                <X className="h-4 w-4 -rotate-45" />
              </button>

              <div className="pr-10">
                <p className="flex items-center gap-2 font-cinzel text-[9px] font-bold uppercase tracking-[0.3em] text-[#8ce8f2] sm:text-[10px]">
                  <ScrollText className="h-3.5 w-3.5 shrink-0 text-[#5bc9d6]" />
                  Core Adjudicator Panel
                </p>

                <div className="mt-4 flex items-center gap-4">
                  <div
                    className="relative h-[104px] w-[70px] shrink-0 overflow-hidden"
                    style={{
                      background: '#020a0b url(/images/council-card-frame.webp) center / 100% 100% no-repeat',
                    }}
                  >
                    {member.image ? (
                      <ResponsiveImg
                        src={member.image}
                        alt={member.name || 'Adjudicator'}
                        sizes="70px"
                        loading="lazy"
                        decoding="async"
                        className="absolute left-1/2 top-[45.2%] aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-2/50 object-cover"
                      />
                    ) : (
                      <span className="absolute left-0 right-0 top-[45.2%] -translate-y-1/2 text-center font-cinzel-dec text-2xl leading-none text-gold-2">
                        {initialsOf(member.name)}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3
                      id="adjudicator-detail-title"
                      className="font-cinzel text-xl font-bold tracking-wide text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.8)] sm:text-2xl"
                    >
                      {member.name || 'Adjudicator to be announced'}
                    </h3>
                    {member.institution?.trim() && (
                      <p className="mt-1.5 font-garamond text-sm italic leading-snug text-[#9fd8d2]">
                        {member.institution}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {(() => {
                const achievements = (member.achievements ?? []).filter((item) => item.trim());
                return achievements.length > 0 ? (
                  <section className="mt-6">
                    <div className="mb-3 flex items-center gap-2.5">
                      <ScrollText className="h-4 w-4 shrink-0 text-[#5bc9d6]" />
                      <h4 className="font-cinzel text-[11px] font-bold uppercase tracking-[0.26em] text-gold-2 sm:text-xs">
                        Achievements
                      </h4>
                    </div>
                    <ol className="space-y-2">
                      {achievements.map((item, index) => (
                        <li
                          key={`${index}-${item}`}
                          className="flex items-start gap-2.5 border border-[#5bc9d6]/20 bg-ink/50 px-3 py-2 text-[12px] leading-relaxed text-bone/90 sm:text-[13px]"
                        >
                          <span className="mt-0.5 shrink-0 font-cinzel text-[10px] tabular-nums text-[#8ce8f2]">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                ) : (
                  <p className="mt-6 border-l-2 border-[#5bc9d6]/40 pl-4 text-[13px] leading-relaxed text-bone/90">
                    Achievements will be published soon.
                  </p>
                );
              })()}

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="border border-[#5bc9d6]/50 bg-ink-2/80 px-4 py-2 font-cinzel text-[10px] font-bold uppercase tracking-[0.22em] text-[#8ce8f2] transition-colors hover:border-[#8ce8f2] hover:text-white"
                >
                  Back to panel
                </button>
              </div>
            </div>
          </div>
        </div>
  );
}

/**
 * CORE ADJUDICATOR PANEL — the Small Council reel, reused for the debate jury.
 *
 * Members are rendered three times so the reel never ends; when the visitor
 * stops outside the middle copy we silently jump one copy across. The centre
 * card is full size, its neighbours sit smaller and softly blurred. Clicking a
 * card opens that adjudicator's institution and achievements in a popup.
 */
export default function AdjudicatorPanel({ members, onClose }: Props) {
  const N = members.length;
  const items = [0, 1, 2].flatMap((copy) => members.map((member) => ({ member, copy })));

  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const idleTimer = useRef(0);
  const jumping = useRef(false);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });
  const activeRef = useRef(N);
  const intentRef = useRef({ index: -1, at: 0 });
  const smoothUntil = useRef(0);
  const [active, setActive] = useState(N);
  const [dragging, setDragging] = useState(false);
  const [detail, setDetail] = useState<Adjudicator | null>(null);

  const updateActive = useCallback((i: number) => {
    activeRef.current = i;
    setActive(i);
  }, []);

  const nearestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return activeRef.current;
    const centre = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    slideRefs.current.forEach((slide, i) => {
      if (!slide) return;
      const dist = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - centre);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  }, []);

  /* Pixel offset that centres a slide inside the visible track. */
  const offsetFor = useCallback((i: number) => {
    const track = trackRef.current;
    const slide = slideRefs.current[i];
    if (!track || !slide) return null;
    return slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
  }, []);

  /** Centre a slide, always landing on the middle copy of the reel. */
  const scrollToIndex = useCallback(
    (i: number, smooth = true) => {
      const track = trackRef.current;
      if (!track || N === 0) return;
      const clamped = Math.max(0, Math.min(3 * N - 1, i));
      const target = (clamped % N) + N;
      const left = offsetFor(target);
      if (left === null) return;
      if (smooth) {
        intentRef.current = { index: target, at: Date.now() };
        smoothUntil.current = Date.now() + 900;
        updateActive(target);
      }
      track.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
    },
    [N, offsetFor, updateActive]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track || N === 0) return;
    let raf = 0;

    const recenter = () => {
      if (drag.current.down || jumping.current) return;
      const intent = intentRef.current;
      const fresh = intent.index >= 0 && Date.now() - intent.at < 2000;
      let targetIdx: number;
      if (fresh) {
        targetIdx = (intent.index % N) + N;
      } else {
        const best = nearestIndex();
        if (best >= N && best < 2 * N) return; // already in the middle copy
        targetIdx = best < N ? best + N : best - N;
      }
      if (targetIdx < 0 || targetIdx >= 3 * N) return;
      const left = offsetFor(targetIdx);
      if (left === null) return;
      jumping.current = true;
      track.dataset.free = '1';
      track.scrollTo({ left, behavior: 'auto' });
      updateActive(targetIdx);
      intentRef.current = { index: -1, at: 0 };
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          delete track.dataset.free;
          jumping.current = false;
        })
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!jumping.current && Date.now() > smoothUntil.current) updateActive(nearestIndex());
      });
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(recenter, 150);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    const start = requestAnimationFrame(() => {
      scrollToIndex(N, false);
      updateActive(N);
    });
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(start);
      window.clearTimeout(idleTimer.current);
    };
  }, [N, nearestIndex, offsetFor, scrollToIndex, updateActive]);

  /* Scroll lock + focus while the panel is open. */
  useLayoutEffect(() => {
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const go = useCallback((delta: number) => scrollToIndex(activeRef.current + delta), [scrollToIndex]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (detail) setDetail(null);
        else onClose();
        return;
      }
      if (detail) return;
      if (event.key === 'ArrowLeft' && N > 1) {
        event.preventDefault();
        go(-1);
      }
      if (event.key === 'ArrowRight' && N > 1) {
        event.preventDefault();
        go(1);
      }
      if (event.key !== 'Tab') return;
      const controls = panelRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [detail, go, onClose, N]);

  /* Mouse drag-to-scroll (touch uses native pan + snap). */
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    drag.current.moved = false;
    if (event.pointerType !== 'mouse') return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = { down: true, startX: event.clientX, startScroll: track.scrollLeft, moved: false };
    track.dataset.free = '1';
    track.setPointerCapture(event.pointerId);
    setDragging(true);
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !drag.current.down) return;
    const dx = event.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    track.scrollLeft = drag.current.startScroll - dx;
  };
  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !drag.current.down) return;
    /* A cancelled or departed pointer is not a tap — never open a card on it. */
    const aborted = event.type === 'pointercancel' || event.type === 'pointerleave';
    const wasDrag = drag.current.moved || aborted;
    drag.current.down = false;
    setDragging(false);
    delete track.dataset.free;
    if (!wasDrag) {
      /* Pointer capture swallows the card's own click, so resolve it here. */
      const el = document.elementFromPoint(event.clientX, event.clientY);
      const slide = el ? el.closest<HTMLElement>('[data-adjudicator-index]') : null;
      const idx = slide ? Number(slide.dataset.adjudicatorIndex) : NaN;
      if (!Number.isNaN(idx)) {
        scrollToIndex(idx);
        setDetail(members[idx % N]);
        return;
      }
    }
    window.setTimeout(() => scrollToIndex(nearestIndex()), 10);
  };

  const openDetails = (index: number) => {
    scrollToIndex(index);
    setDetail(members[index % N]);
  };

  const realIndex = N ? active % N : 0;
  const current = members[realIndex];

  const body = (
    <>
      {/* ── The panel ─────────────────────────────────────────── */}
      <div
        className="adjudicator-panel-background fixed inset-0 z-[80] overflow-y-auto overscroll-contain p-3 sm:p-6"
        onClick={onClose}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="adjudicator-title"
          className="relative mx-auto my-2 w-full max-w-4xl p-4 text-bone sm:my-6 sm:p-8"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close adjudicator panel"
            className="absolute right-4 top-4 z-10 border border-[#5bc9d6]/50 bg-ink-2 p-2 text-bone hover:text-white"
          >
            <X size={19} />
          </button>

          <div className="pr-10 text-center">
            <p className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#8ce8f2]">National Debate Fest</p>
            <h2 id="adjudicator-title" className="mt-2 font-cinzel text-xl font-bold text-gold-2 sm:text-2xl">
              Core Adjudicator Panel
            </h2>
            <p className="mt-2 font-garamond text-sm italic text-bone-dim">The minds behind the motions</p>
          </div>

          {N > 0 ? (
            <>
              {/* ── The reel ────────────────────────────────────── */}
              <div className="relative mt-6 sm:mt-10">
                <div
                  ref={trackRef}
                  className={`adj-track adj-edge-fade relative overflow-x-auto no-scrollbar select-none ${
                    dragging ? 'cursor-grabbing' : 'cursor-grab'
                  }`}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={endDrag}
                  onPointerLeave={endDrag}
                  onPointerCancel={endDrag}
                >
                  <div className="flex w-max items-center gap-8 py-6 md:gap-12">
                    {items.map(({ member, copy }, i) => {
                      const isActive = i === active;
                      return (
                        <div
                          key={`${member.id}-${copy}`}
                          data-adjudicator-index={i}
                          ref={(el) => {
                            slideRefs.current[i] = el;
                          }}
                          className="adj-slide flex shrink-0 flex-col items-center"
                        >
                          {/* name above the card, like the Small Council reel */}
                          <div
                            className={`flex h-[52px] flex-col items-center justify-end transition-all duration-500 md:h-[64px] ${
                              isActive ? 'opacity-100' : 'opacity-45'
                            }`}
                          >
                            <span
                              className={`max-w-[150px] border px-2.5 py-1.5 text-center font-cinzel text-[9px] uppercase leading-relaxed tracking-[0.22em] transition-colors duration-500 md:max-w-[200px] ${
                                isActive
                                  ? 'border-gold-2/50 bg-ink/60 text-gold-2 shadow-[0_0_24px_-6px_rgba(231,227,216,0.22)]'
                                  : 'border-transparent text-ash'
                              }`}
                            >
                              {member.name || 'To be announced'}
                            </span>
                            <span
                              className={`w-px transition-all duration-500 ${
                                isActive ? 'h-8 bg-gold-2/70' : 'h-5 bg-iron/70'
                              }`}
                            />
                          </div>

                          {/* portrait card — full size in the centre, smaller and
                              softly blurred on either side */}
                          <button
                            type="button"
                            tabIndex={copy === 1 ? 0 : -1}
                            onClick={(event) => {
                              event.stopPropagation();
                              openDetails(i);
                            }}
                            aria-label={`${member.name || 'Adjudicator'} — view institution and achievements`}
                            aria-current={isActive ? 'true' : undefined}
                            className={`group relative h-[270px] w-[180px] shrink-0 origin-center overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-[348px] md:w-[232px] ${
                              isActive
                                ? 'z-10 scale-[1.03] shadow-[0_0_60px_-12px_rgba(23,104,110,0.65)] md:scale-110'
                                : 'scale-[0.9] opacity-50 blur-[2px] hover:opacity-75 md:scale-[0.92]'
                            }`}
                            style={{
                              background: '#020a0b url(/images/council-card-frame.webp) center / 100% 100% no-repeat',
                            }}
                          >
                            {member.image ? (
                              <ResponsiveImg
                                src={member.image}
                                alt={member.name || 'Adjudicator'}
                                sizes="(max-width: 640px) 120px, (max-width: 1024px) 154px, 180px"
                                loading="lazy"
                                decoding="async"
                                className={`absolute left-1/2 top-[45.2%] aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full border object-cover transition-colors duration-500 ${
                                  isActive ? 'border-gold-2/50' : 'border-iron/40'
                                }`}
                              />
                            ) : (
                              <span
                                className={`absolute left-0 right-0 top-[45.2%] flex -translate-y-1/2 items-center justify-center font-cinzel-dec text-6xl leading-none transition-all duration-500 md:text-7xl ${
                                  isActive ? 'text-gold-2' : 'text-iron'
                                }`}
                              >
                                {initialsOf(member.name)}
                              </span>
                            )}

                            {/* sheen */}
                            <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_-10%,rgba(231,227,216,0.08),transparent_60%)]" />

                            {/* tap affordance on the centred card */}
                            {isActive && (
                              <span className="absolute bottom-[16%] left-[14%] right-[14%] border border-gold-2/40 bg-ink/80 px-2 py-1.5 text-center font-cinzel text-[8px] uppercase leading-snug tracking-[0.14em] text-bone backdrop-blur-sm md:text-[9px]">
                                View details
                              </span>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* ── Selected name + controls ───────────────────── */}
              <div className="mt-6 px-2 sm:mt-8">
                <div className="mx-auto flex max-w-2xl items-center justify-center gap-5 md:gap-8">
                  {N > 1 && (
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      aria-label="Previous adjudicator"
                      className="flex h-11 w-11 shrink-0 items-center justify-center border border-iron/70 text-bone-dim transition-all duration-300 hover:border-gold-2/60 hover:text-gold-2 hover:shadow-[0_0_20px_-6px_rgba(23,104,110,0.7)]"
                    >
                      <ChevronLeft size={18} />
                    </button>
                  )}

                  <div key={current?.id} className="min-w-0 animate-fadeIn text-center">
                    <h3 className="font-cinzel text-xl font-semibold leading-snug text-gold-2 md:text-[26px]">
                      {current?.name || 'Adjudicator to be announced'}
                    </h3>
                    {current?.institution?.trim() && (
                      <p className="mt-2 font-cinzel text-[10px] uppercase tracking-[0.32em] text-[#8ce8f2] md:text-xs">
                        {current.institution}
                      </p>
                    )}
                  </div>

                  {N > 1 && (
                    <button
                      type="button"
                      onClick={() => go(1)}
                      aria-label="Next adjudicator"
                      className="flex h-11 w-11 shrink-0 items-center justify-center border border-iron/70 text-bone-dim transition-all duration-300 hover:border-gold-2/60 hover:text-gold-2 hover:shadow-[0_0_20px_-6px_rgba(23,104,110,0.7)]"
                    >
                      <ChevronRight size={18} />
                    </button>
                  )}
                </div>

                {N > 1 && (
                  <>
                    <div className="mx-auto mt-6 flex max-w-xs items-center gap-4">
                      <span className="font-cinzel text-[10px] tabular-nums tracking-[0.3em] text-bone-dim">
                        {String(realIndex + 1).padStart(2, '0')}
                      </span>
                      <div className="relative h-px flex-1 overflow-hidden bg-iron/50">
                        <span
                          className="absolute inset-y-0 left-0 bg-gold-2/80 transition-all duration-500 ease-out"
                          style={{ width: `${((realIndex + 1) / N) * 100}%` }}
                        />
                      </div>
                      <span className="font-cinzel text-[10px] tabular-nums tracking-[0.3em] text-ash">
                        {String(N).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-4 text-center font-cinzel text-[9px] uppercase tracking-[0.18em] text-ash">
                      Drag or use the arrows · click a card for details
                    </p>
                  </>
                )}

                {N === 1 && (
                  <div className="mt-5 text-center">
                    <button
                      type="button"
                      onClick={() => setDetail(members[0])}
                      className="inline-flex items-center gap-2 border border-gold-2/50 bg-ink/70 px-4 py-2 font-cinzel text-[10px] font-bold uppercase tracking-[0.2em] text-gold-2 transition-colors hover:border-gold-2 hover:text-white"
                    >
                      <ScrollText className="h-3.5 w-3.5" />
                      View details
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <p className="mt-6 text-center text-bone-dim">Panel details coming soon.</p>
          )}
        </div>
      </div>

      {detail && <AdjudicatorDetails member={detail} onClose={() => setDetail(null)} />}
    </>
  );

  return createPortal(body, document.body);
}
