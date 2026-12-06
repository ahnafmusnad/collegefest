import React, { useEffect, useRef } from 'react';
import { Megaphone, Sparkles, X } from 'lucide-react';
import type { AnnouncementSettings } from '../content/defaultContent';

interface AnnouncementModalProps {
  announcement: AnnouncementSettings;
  onClose: () => void;
}

/**
 * The full announcement, opened from the ribbon's link — the same carved-stone
 * popup the Segments page uses for a trial's decree, so a short line in the
 * ribbon can carry a longer notice without leaving the page.
 */
export const AnnouncementModal: React.FC<AnnouncementModalProps> = ({ announcement, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const title = announcement.title?.trim() || announcement.text.trim();
  const body = announcement.body?.trim() || announcement.text.trim();
  const details = (announcement.details ?? [])
    .map((detail) => detail.trim())
    .filter((detail) => detail.length > 0);

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-black/85 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="announcement-modal-title"
      onClick={onClose}
    >
      {/* min-h-full + m-auto = centred when short, scrollable-from-top when tall */}
      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <div
          className="rules-scroll relative m-auto w-full max-w-xl p-5 text-bone sm:p-8 md:p-9"
          onClick={(event) => event.stopPropagation()}
        >
          {/* corner brackets */}
          <span className="pointer-events-none absolute top-2 left-2 h-5 w-5 border-t-2 border-l-2 border-gold-2/70" aria-hidden="true" />
          <span className="pointer-events-none absolute top-2 right-2 h-5 w-5 border-t-2 border-r-2 border-gold-2/70" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 border-b-2 border-l-2 border-gold-2/70" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b-2 border-r-2 border-gold-2/70" aria-hidden="true" />

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close announcement"
            className="sigil-close absolute top-4 right-4 z-20 flex h-9 w-9 rotate-45 items-center justify-center border border-[#5bc9d6]/50 bg-ink-2/85 text-bone-dim hover:text-white sm:top-5 sm:right-5"
          >
            <X className="h-4 w-4 -rotate-45" />
          </button>

          <div className="pr-10">
            <div className="flex items-center gap-2 font-cinzel text-[9px] font-bold uppercase tracking-[0.3em] text-[#8ce8f2] sm:text-[10px]">
              <Megaphone className="h-3.5 w-3.5 shrink-0 text-[#5bc9d6]" />
              From the Council
            </div>

            <h2
              id="announcement-modal-title"
              className="mt-3 font-cinzel text-xl font-bold tracking-wide text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.8)] sm:text-2xl"
            >
              {title}
            </h2>
          </div>

          <p className="mt-4 border-l-2 border-[#5bc9d6]/40 pl-4 text-[13px] leading-relaxed text-bone/90 sm:text-sm">
            {body}
          </p>

          {details.length > 0 && (
            <section className="mt-6">
              <div className="mb-3 flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 shrink-0 text-[#5bc9d6]" />
                <h3 className="font-cinzel text-[11px] font-bold uppercase tracking-[0.26em] text-gold-2 sm:text-xs">
                  Key Details
                </h3>
              </div>
              <ul className="space-y-2">
                {details.map((detail, index) => (
                  <li
                    key={`${index}-${detail}`}
                    className="flex items-start gap-2.5 border border-[#5bc9d6]/20 bg-ink/50 px-3 py-2 text-[12px] leading-relaxed text-bone/90 sm:text-[13px]"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-[#5bc9d6]" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#5bc9d6]/50 bg-ink-2/80 px-4 py-2 font-cinzel text-[10px] font-bold uppercase tracking-[0.22em] text-[#8ce8f2] transition-colors hover:border-[#8ce8f2] hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementModal;
