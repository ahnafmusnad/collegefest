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

  const scrollToSlide = useCallback((slide: number, smooth = true) => {
    const track = trackRef.current;
    if (!track || !count) return;
    const bounded = Math.max(0, Math.min(count * 3 - 1, slide));
    activeSlide.current = bounded;
    setIndex(bounded % count);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: bounded * track.clientWidth, behavior: smooth && !reducedMotion ? 'smooth' : 'auto' });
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
      const nearest = Math.max(0, Math.min(count * 3 - 1, Math.round(track.scrollLeft / track.clientWidth)));
      activeSlide.current = nearest;
      setIndex(nearest % count);
      clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(() => {
        if (drag.current.down) return;
        const settled = Math.max(0, Math.min(count * 3 - 1, Math.round(track.scrollLeft / track.clientWidth)));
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
  }, [count, scrollToSlide]);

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
    scrollToSlide(Math.round(track.scrollLeft / track.clientWidth));
  };

  return createPortal(
    <div className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-black/90 p-3 backdrop-blur-md sm:p-6" onClick={onClose}>
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="adjudicator-title" className="rules-scroll relative mx-auto my-2 w-full max-w-xl p-5 text-bone sm:my-6 sm:p-8" onClick={e => e.stopPropagation()}>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close adjudicator panel" className="absolute right-4 top-4 z-10 border border-[#5bc9d6]/50 bg-ink-2 p-2 text-bone hover:text-white"><X size={19} /></button>
        <div className="pr-10 text-center">
          <p className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#8ce8f2]">National Debate Fest</p>
          <h2 id="adjudicator-title" className="mt-2 font-cinzel text-xl font-bold text-gold-2 sm:text-2xl">Core Adjudicator Panel</h2>
          <p className="mt-2 font-garamond text-sm italic text-bone-dim">The minds behind the motions</p>
        </div>
        {count ? <>
          <div
            ref={trackRef}
            className={`mt-5 flex snap-x snap-mandatory overflow-x-auto no-scrollbar select-none overscroll-x-contain ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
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
              <article key={`${copy}-${member.id}`} aria-hidden={copy !== 1 || i !== index} aria-label={`${i + 1} of ${count}: ${member.name || 'Adjudicator to be announced'}`} aria-roledescription="slide" className="w-full shrink-0 snap-center overflow-hidden border border-[#5bc9d6]/35 bg-[#071819] shadow-[0_14px_35px_rgba(0,0,0,0.4)]">
                <div className="relative h-56 overflow-hidden border-b border-[#5bc9d6]/30 bg-gradient-to-br from-[#173b3e] via-[#0c2224] to-[#071113] sm:h-64">
                  {member.image ? <img src={member.image} alt={`Portrait of ${member.name || 'adjudicator'}`} draggable={false} className="h-full w-full object-cover object-top" /> : <div className="flex h-full flex-col items-center justify-center gap-3 text-[#8ce8f2]/45"><UserRound size={64} strokeWidth={0.8} /><span className="font-cinzel text-[10px] uppercase tracking-[0.25em]">Portrait coming soon</span></div>}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071819] to-transparent" />
                  <span className="absolute bottom-3 right-4 font-cinzel text-[10px] tracking-[0.2em] text-[#b9dbd8]">{String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-cinzel text-xl font-bold text-gold-2">{member.name || 'Adjudicator to be announced'}</h3>
                  <p className="mt-1 font-garamond text-base italic text-[#9fd8d2]">{member.institution || 'Details coming soon'}</p>
                  {member.achievements.filter(Boolean).length > 0 && <div className="mt-5 border-t border-[#5bc9d6]/20 pt-4"><p className="flex items-center gap-2 font-cinzel text-[10px] font-bold uppercase tracking-[0.24em] text-[#8ce8f2]"><Gem size={13} /> Achievements</p><ul className="mt-3 space-y-2">{member.achievements.filter(Boolean).map((item, j) => <li key={j} className="flex gap-2 text-sm leading-relaxed text-bone-dim"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-2" />{item}</li>)}</ul></div>}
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
