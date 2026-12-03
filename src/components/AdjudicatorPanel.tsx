import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Gem, UserRound, X } from 'lucide-react';
import type { Adjudicator } from '../content/defaultContent';

interface Props { members: Adjudicator[]; onClose: () => void }

export default function AdjudicatorPanel({ members, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeSlide = useRef(members.length);
  const drag = useRef({ down: false, startX: 0, startScroll: 0 });
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const count = members.length;

  const nearestSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearest = 0;
    let distance = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const rect = child.getBoundingClientRect();
      const delta = Math.abs(rect.left + rect.width / 2 - center);
      if (delta < distance) { nearest = i; distance = delta; }
    });
    return nearest;
  }, []);

  const scrollToSlide = useCallback((slide: number, smooth = true) => {
    const track = trackRef.current;
    if (!track || !count) return;
    const bounded = Math.max(0, Math.min(count * 3 - 1, slide));
    activeSlide.current = bounded;
    setIndex(bounded % count);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const card = track.children[bounded];
    if (!card) return;
    const trackRect = track.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const left = track.scrollLeft + cardRect.left + cardRect.width / 2 - (trackRect.left + track.clientWidth / 2);
    track.scrollTo({ left, behavior: smooth && !reducedMotion ? 'smooth' : 'auto' });
  }, [count]);

  // Start in the middle copy so either direction can wrap continuously.
  useLayoutEffect(() => {
    if (count) scrollToSlide(count, false);
  }, [count, scrollToSlide]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !count) return;
    const onScroll = () => {
      if (!track.clientWidth) return;
      const nearest = nearestSlide();
      activeSlide.current = nearest;
      setIndex(nearest % count);
      clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(() => {
        if (drag.current.down) return;
        const settled = nearestSlide();
        if (settled < count || settled >= count * 2) scrollToSlide(count + settled % count, false);
      }, 180);
    };
    const onResize = () => scrollToSlide(activeSlide.current, false);
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      clearTimeout(settleTimer.current);
    };
  }, [count, scrollToSlide, nearestSlide]);

  const go = useCallback((delta: number) => scrollToSlide(activeSlide.current + delta), [scrollToSlide]);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && count) { event.preventDefault(); go(-1); }
      if (event.key === 'ArrowRight' && count) { event.preventDefault(); go(1); }
      if (event.key !== 'Tab') return;
      const controls = panelRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
      if (!controls?.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus(); };
  }, [count, go]);

  const endDrag = () => {
    const track = trackRef.current;
    if (!track || !drag.current.down) return;
    drag.current.down = false;
    setDragging(false);
    track.style.scrollSnapType = '';
    scrollToSlide(nearestSlide());
  };

  return createPortal(
    <div className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-black/90 p-3 backdrop-blur-md sm:p-6" onClick={onClose}>
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="adjudicator-title" className="rules-scroll relative mx-auto my-2 w-full max-w-4xl p-4 text-bone sm:my-6 sm:p-8" onClick={e => e.stopPropagation()}>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close adjudicator panel" className="absolute right-4 top-4 z-10 border border-[#5bc9d6]/50 bg-ink-2 p-2 text-bone hover:text-white"><X size={19} /></button>
        <div className="pr-10 text-center">
          <p className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#8ce8f2]">National Debate Fest</p>
          <h2 id="adjudicator-title" className="mt-2 font-cinzel text-xl font-bold text-gold-2 sm:text-2xl">Core Adjudicator Panel</h2>
          <p className="mt-2 font-garamond text-sm italic text-bone-dim">The minds behind the motions</p>
        </div>
        {count ? <>
          <div
            ref={trackRef}
            className={`mt-5 flex items-stretch gap-4 snap-x snap-mandatory overflow-x-auto no-scrollbar select-none overscroll-x-contain ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            role="region" aria-label="Adjudicator cards" aria-roledescription="carousel"
            onPointerDown={e => {
              if (e.pointerType !== 'mouse' || e.button !== 0) return;
              const track = trackRef.current;
              if (!track) return;
              drag.current = { down: true, startX: e.clientX, startScroll: track.scrollLeft };
              track.style.scrollSnapType = 'none';
              track.setPointerCapture(e.pointerId);
              setDragging(true);
            }}
            onPointerMove={e => { if (drag.current.down && trackRef.current) trackRef.current.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX); }}
            onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}
          >
            {[0, 1, 2].flatMap(copy => members.map((member, i) => (
              <article key={`${copy}-${member.id}`} aria-hidden={copy !== 1 || i !== index} aria-label={`${i + 1} of ${count}: ${member.name || 'Adjudicator to be announced'}`} aria-roledescription="slide" className={`grid w-[88%] shrink-0 snap-center grid-cols-[42%_58%] overflow-hidden border border-[#5bc9d6]/35 bg-[#071819] shadow-[0_14px_35px_rgba(0,0,0,0.4)] transition-opacity duration-500 ${i === index ? 'opacity-100' : 'opacity-55'}`}>
                {/* The same framed portrait and circular photo as the Small Council. */}
                <div className="flex flex-col items-center justify-start border-r border-[#5bc9d6]/25 bg-ink/50 px-2 py-4 sm:px-4 sm:py-6">
                  <div className="relative w-full max-w-[232px] aspect-[2/3] shrink-0" style={{ background: '#020a0b url(/images/council-card-frame.webp) center / 100% 100% no-repeat' }}>
                    {member.image ? <img src={member.image} alt={`Portrait of ${member.name || 'adjudicator'}`} draggable={false} className="absolute left-1/2 top-[45.2%] aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-2/50 object-cover" /> : <span className="absolute left-1/2 top-[45.2%] flex aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-iron/40 text-[#8ce8f2]/45"><UserRound className="h-1/2 w-1/2" strokeWidth={0.8} /></span>}
                    <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_-10%,rgba(231,227,216,0.08),transparent_60%)]" />
                  </div>
                  <h3 className="mt-3 text-center font-cinzel text-xs font-bold leading-snug text-gold-2 sm:text-lg">{member.name || 'Adjudicator to be announced'}</h3>
                  {!member.image && <span className="mt-2 text-center font-cinzel text-[8px] uppercase tracking-[0.12em] text-ash sm:text-[9px]">Portrait coming soon</span>}
                </div>
                <div className="min-w-0 p-3 sm:p-6">
                  <p className="font-cinzel text-[9px] font-bold uppercase tracking-[0.18em] text-[#8ce8f2] sm:text-[10px]">Institution &amp; Title</p>
                  <p className="mt-2 font-garamond text-sm italic leading-snug text-[#c4e7e2] sm:text-lg">{member.institution || 'Details coming soon'}</p>
                  {member.achievements.filter(Boolean).length > 0 && <div className="mt-4 border-t border-[#5bc9d6]/20 pt-4"><p className="flex items-center gap-2 font-cinzel text-[9px] font-bold uppercase tracking-[0.18em] text-[#8ce8f2] sm:text-[10px]"><Gem size={13} /> Achievements</p><ul className="mt-3 space-y-2">{member.achievements.filter(Boolean).map((item, j) => <li key={j} className="flex gap-2 text-xs leading-relaxed text-bone-dim sm:text-sm"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-2" />{item}</li>)}</ul></div>}
                  <span className="mt-5 block font-cinzel text-[9px] tracking-[0.2em] text-ash">{String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
                </div>
              </article>
            )))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous adjudicator" className="border border-[#5bc9d6]/40 p-2 text-[#a8e1dd] hover:bg-[#5bc9d6]/10"><ChevronLeft size={20} /></button>
            <div className="flex flex-wrap justify-center gap-2" aria-label="Choose adjudicator">{members.map((m, i) => <button key={m.id} type="button" aria-label={`Go to adjudicator ${i + 1}${m.name ? `, ${m.name}` : ''}`} aria-current={i === index ? 'true' : undefined} onClick={() => scrollToSlide(count + i)} className={`h-2.5 w-2.5 rounded-full transition-colors ${i === index ? 'bg-gold-2' : 'bg-[#5bc9d6]/35 hover:bg-[#5bc9d6]'}`} />)}</div>
            <button type="button" onClick={() => go(1)} aria-label="Next adjudicator" className="border border-[#5bc9d6]/40 p-2 text-[#a8e1dd] hover:bg-[#5bc9d6]/10"><ChevronRight size={20} /></button>
          </div>
          <p className="mt-3 text-center font-cinzel text-[9px] uppercase tracking-[0.18em] text-ash">Drag, swipe or use arrows to explore</p>
          <span className="sr-only" aria-live="polite">{index + 1} of {count}: {members[index]?.name || 'Adjudicator to be announced'}</span>
        </> : <p className="mt-6 text-center text-bone-dim">Panel details coming soon.</p>}
      </div>
    </div>, document.body
  );
}
