import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink } from 'lucide-react';
import Button from './ui/Button';
import { SocialGlyph } from './ui/Glyphs';

export const DEVELOPER_LINKS = {
  portfolio: 'https://muzie-dev.vercel.app',
  instagram: 'https://www.instagram.com/_.ahnaf_abrar._/',
  facebook: 'https://www.facebook.com/profile.php?id=61595154770049',
} as const;

interface DeveloperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * ARCHITECT OF THE CITADEL MODAL — Small-Council-style collector portrait card
 * opened from the interactive footer credit.
 */
export const DeveloperModal: React.FC<DeveloperModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/85 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="architect-modal-title"
      onClick={onClose}
    >
      {/* Floating diamond close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close developer card"
        className="sigil-close fixed top-5 right-5 z-50 flex h-10 w-10 rotate-45 items-center justify-center border border-[#5bc9d6]/55 bg-ink/90 text-bone hover:text-white cursor-pointer"
      >
        <X className="h-4 w-4 -rotate-45" />
      </button>

      <div className="flex min-h-full items-center justify-center px-4 py-10">
        <div
          className="relative flex w-full max-w-sm flex-col items-center text-center text-bone"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Ambient citadel halo behind the card */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#17686e]/25 blur-[95px]"
            aria-hidden="true"
          />

          {/* Top connector proclamation (mirroring Small Council reel) */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="border border-gold-2/50 bg-ink/80 px-3.5 py-1.5 font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.26em] text-gold-2 shadow-[0_0_24px_-6px_rgba(231,227,216,0.22)]">
              Forger of the Realm
            </span>
            <span className="h-6 w-px bg-gold-2/70" aria-hidden="true" />
          </div>

          {/* Small-Council-style Gothic Portrait Card */}
          <div
            className="relative z-10 h-[390px] w-[260px] shrink-0 overflow-hidden shadow-[0_0_70px_-10px_rgba(23,104,110,0.75)] sm:h-[438px] sm:w-[292px]"
            style={{
              background: '#020a0b url(/images/council-card-frame.webp) center / 100% 100% no-repeat',
            }}
          >
            {/* Large circular portrait centered inside the engraved frame ring */}
            <img
              src="/images/developer-ahnaf.webp"
              alt="Ahnaf Abrar Musnad"
              className="absolute top-[45.2%] left-1/2 aspect-square w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-2/60 object-cover object-[50%_18%] shadow-[0_0_28px_-6px_rgba(0,0,0,0.85)]"
            />

            {/* Subtle top sheen matching Small Council cards */}
            <span
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_-10%,rgba(231,227,216,0.09),transparent_60%)]"
              aria-hidden="true"
            />

            {/* Bottom title chip inside frame safe area */}
            <span className="absolute right-[13%] bottom-[15.5%] left-[13%] border border-gold-2/45 bg-ink/85 px-2.5 py-1.5 text-center font-cinzel text-[9px] font-semibold uppercase tracking-[0.18em] text-bone backdrop-blur-sm sm:text-[9.5px]">
              Architect of the Citadel
            </span>
          </div>

          {/* Name, Institution & Links below the card */}
          <div className="relative z-10 mt-6 w-full space-y-4">
            <div>
              <h2
                id="architect-modal-title"
                className="font-cinzel text-xl font-bold tracking-[0.08em] text-gold-2 sm:text-2xl"
              >
                Ahnaf Abrar Musnad
              </h2>
              <p className="mt-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8ce8f2] sm:text-[11px]">
                Chittagong College
              </p>
            </div>

            {/* Diamond hairline divider */}
            <div className="flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-2/50" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#5bc9d6]" />
              <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-2/50" />
            </div>

            {/* Portfolio CTA */}
            <div className="pt-0.5">
              <Button href={DEVELOPER_LINKS.portfolio} external size="sm">
                PORTFOLIO
              </Button>
            </div>

            {/* Social links */}
            <div className="flex items-center justify-center gap-2.5">
              <a
                href={DEVELOPER_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-iron/70 bg-ink-2/80 px-3.5 py-1.5 font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.16em] text-bone-dim transition-all duration-300 hover:border-[#5bc9d6]/70 hover:text-white"
              >
                <SocialGlyph icon="Instagram" className="h-3.5 w-3.5 text-[#5bc9d6]" />
                Instagram
                <ExternalLink className="h-2.5 w-2.5 opacity-60" />
              </a>
              <a
                href={DEVELOPER_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-iron/70 bg-ink-2/80 px-3.5 py-1.5 font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.16em] text-bone-dim transition-all duration-300 hover:border-[#5bc9d6]/70 hover:text-white"
              >
                <SocialGlyph icon="Facebook" className="h-3.5 w-3.5 text-[#5bc9d6]" />
                Facebook
                <ExternalLink className="h-2.5 w-2.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default DeveloperModal;
