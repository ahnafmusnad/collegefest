import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Gem, UserRound, X } from 'lucide-react';
import type { Adjudicator } from '../content/defaultContent';

interface Props { members: Adjudicator[]; onClose: () => void }

export default function AdjudicatorPanel({ members, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = members.length;
  const go = (delta: number) => setIndex(i => (i + delta + count) % count);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && count) { event.preventDefault(); setIndex(i => (i - 1 + count) % count); }
      if (event.key === 'ArrowRight' && count) { event.preventDefault(); setIndex(i => (i + 1) % count); }
      if (event.key !== 'Tab') return;
      const controls = panelRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
      if (!controls?.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus(); };
  }, [count]);

  const member = members[index];
  return createPortal(
    <div className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-black/90 p-3 backdrop-blur-md sm:p-6" onClick={onClose}>
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="adjudicator-title" className="rules-scroll relative mx-auto my-2 w-full max-w-xl p-5 text-bone sm:my-6 sm:p-8" onClick={e => e.stopPropagation()}>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close adjudicator panel" className="absolute right-4 top-4 z-10 border border-[#5bc9d6]/50 bg-ink-2 p-2 text-bone hover:text-white"><X size={19} /></button>
        <div className="pr-10 text-center">
          <p className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#8ce8f2]">National Debate Fest</p>
          <h2 id="adjudicator-title" className="mt-2 font-cinzel text-xl font-bold text-gold-2 sm:text-2xl">Core Adjudicator Panel</h2>
          <p className="mt-2 font-garamond text-sm italic text-bone-dim">The minds behind the motions</p>
        </div>
        {member ? <>
          <div className="mt-5 overflow-hidden border border-[#5bc9d6]/35 bg-[#071819] shadow-[0_14px_35px_rgba(0,0,0,0.4)]" onTouchStart={e => { touchX.current = e.touches[0].clientX; }} onTouchEnd={e => { if (touchX.current !== null) { const delta = e.changedTouches[0].clientX - touchX.current; if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1); touchX.current = null; } }}>
            <div className="relative h-56 overflow-hidden border-b border-[#5bc9d6]/30 bg-gradient-to-br from-[#173b3e] via-[#0c2224] to-[#071113] sm:h-64">
              {member.image ? <img src={member.image} alt={`Portrait of ${member.name || 'adjudicator'}`} className="h-full w-full object-cover object-top" /> : <div className="flex h-full flex-col items-center justify-center gap-3 text-[#8ce8f2]/45"><UserRound size={64} strokeWidth={0.8} /><span className="font-cinzel text-[10px] uppercase tracking-[0.25em]">Portrait coming soon</span></div>}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071819] to-transparent" />
              <span className="absolute bottom-3 right-4 font-cinzel text-[10px] tracking-[0.2em] text-[#b9dbd8]">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
            </div>
            <div className="p-5 sm:p-6" aria-live="polite">
              <h3 className="font-cinzel text-xl font-bold text-gold-2">{member.name || 'Adjudicator to be announced'}</h3>
              <p className="mt-1 font-garamond text-base italic text-[#9fd8d2]">{member.institution || 'Details coming soon'}</p>
              {member.achievements.filter(Boolean).length > 0 && <div className="mt-5 border-t border-[#5bc9d6]/20 pt-4"><p className="flex items-center gap-2 font-cinzel text-[10px] font-bold uppercase tracking-[0.24em] text-[#8ce8f2]"><Gem size={13} /> Achievements</p><ul className="mt-3 space-y-2">{member.achievements.filter(Boolean).map((item, i) => <li key={i} className="flex gap-2 text-sm leading-relaxed text-bone-dim"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-2" />{item}</li>)}</ul></div>}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous adjudicator" className="border border-[#5bc9d6]/40 p-2 text-[#a8e1dd] hover:bg-[#5bc9d6]/10"><ChevronLeft size={20} /></button>
            <div className="flex flex-wrap justify-center gap-2" aria-label="Choose adjudicator">{members.map((m, i) => <button key={m.id} type="button" aria-label={`Go to adjudicator ${i + 1}${m.name ? `, ${m.name}` : ''}`} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} className={`h-2.5 w-2.5 rounded-full transition-colors ${i === index ? 'bg-gold-2' : 'bg-[#5bc9d6]/35 hover:bg-[#5bc9d6]'}`} />)}</div>
            <button type="button" onClick={() => go(1)} aria-label="Next adjudicator" className="border border-[#5bc9d6]/40 p-2 text-[#a8e1dd] hover:bg-[#5bc9d6]/10"><ChevronRight size={20} /></button>
          </div>
          <p className="mt-3 text-center font-cinzel text-[9px] uppercase tracking-[0.18em] text-ash">Swipe or use arrows to explore</p>
        </> : <p className="mt-6 text-center text-bone-dim">Panel details coming soon.</p>}
      </div>
    </div>, document.body
  );
}
