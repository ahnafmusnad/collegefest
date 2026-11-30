import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Code2, Layers, Sparkles, Database, ExternalLink } from 'lucide-react';
import { useContent } from '../content/ContentContext';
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

const CraftTile: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({
  icon,
  label,
  value,
}) => (
  <div className="flex items-center gap-2.5 border border-[#5bc9d6]/20 bg-ink/60 px-3 py-2.5 backdrop-blur-sm">
    <span className="flex h-7 w-7 shrink-0 rotate-45 items-center justify-center border border-[#5bc9d6]/40 bg-ink-2/80">
      <span className="-rotate-45 text-[#5bc9d6]">{icon}</span>
    </span>
    <div className="min-w-0">
      <div className="font-cinzel text-[8.5px] uppercase tracking-[0.22em] text-ash">{label}</div>
      <div className="text-[12px] font-semibold leading-snug text-gold-2">{value}</div>
    </div>
  </div>
);

/**
 * ARCHITECT OF THE CITADEL MODAL — interactive watchmaker's mark showcasing
 * the developer behind Carnaval da Chittagong College.
 */
export const DeveloperModal: React.FC<DeveloperModalProps> = ({ isOpen, onClose }) => {
  const { content } = useContent();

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

  const segmentCount = content.segments.length;
  const houseCount = content.houses.length;

  return createPortal(
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/85 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="architect-modal-title"
      onClick={onClose}
    >
      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <div
          className="rules-scroll relative m-auto w-full max-w-lg p-6 text-bone sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Corner brackets matching Citadel decrees */}
          <span className="pointer-events-none absolute top-2 left-2 h-5 w-5 border-t-2 border-l-2 border-gold-2/70" aria-hidden="true" />
          <span className="pointer-events-none absolute top-2 right-2 h-5 w-5 border-t-2 border-r-2 border-gold-2/70" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 border-b-2 border-l-2 border-gold-2/70" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b-2 border-r-2 border-gold-2/70" aria-hidden="true" />

          {/* Diamond close sigil */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close developer card"
            className="sigil-close absolute top-4 right-4 z-20 flex h-9 w-9 rotate-45 items-center justify-center border border-[#5bc9d6]/45 bg-ink/85 text-bone hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4 -rotate-45" />
          </button>

          {/* Header & Monogram Seal */}
          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2.5 font-cinzel text-[9px] font-bold uppercase tracking-[0.34em] text-[#8ce8f2]">
              <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#5bc9d6]/70" aria-hidden="true" />
              Architect of the Citadel
              <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#5bc9d6]/70" aria-hidden="true" />
            </div>

            {/* Forged diamond monogram seal */}
            <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center">
              <div className="architect-crest relative flex h-14 w-14 rotate-45 items-center justify-center border border-[#5bc9d6]/65 bg-ink-2/90 shadow-[0_0_26px_-4px_rgba(91,201,214,0.5)]">
                <span className="pointer-events-none absolute inset-1 border border-gold-2/30" aria-hidden="true" />
                <span className="-rotate-45 font-cinzel-dec text-lg font-black tracking-wider text-gold-2">
                  AM
                </span>
              </div>
            </div>

            <h2
              id="architect-modal-title"
              className="mt-4 font-cinzel text-xl font-extrabold tracking-[0.08em] text-white sm:text-2xl"
            >
              AHNAF ABRAR MUSNAD
            </h2>
            <p className="mt-1 font-cinzel text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9fd8d2]">
              Lead Web Developer &amp; UI/UX Designer
            </p>

            {/* Diamond divider */}
            <div className="my-4 flex items-center justify-center gap-2.5" aria-hidden="true">
              <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#5bc9d6]/55" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#5bc9d6]" />
              <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#5bc9d6]/55" />
            </div>

            <p className="mx-auto max-w-md font-garamond text-[14.5px] italic leading-relaxed text-bone sm:text-[15.5px]">
              &ldquo;Crafted every scroll, arena, and live council tool of Carnaval da Chittagong
              College — uniting custom Citadel design with full-stack engineering.&rdquo;
            </p>
          </div>

          {/* Craft highlights 2x2 grid */}
          <div className="relative z-10 mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <CraftTile
              icon={<Code2 className="h-3.5 w-3.5" />}
              label="Architecture"
              value="React 19 · TypeScript · Tailwind"
            />
            <CraftTile
              icon={<Database className="h-3.5 w-3.5" />}
              label="Live Backend"
              value="Custom Admin CMS · Supabase"
            />
            <CraftTile
              icon={<Layers className="h-3.5 w-3.5" />}
              label="Realm Scale"
              value={`${segmentCount} Trials · ${houseCount} Houses · 6 Routes`}
            />
            <CraftTile
              icon={<Sparkles className="h-3.5 w-3.5" />}
              label="Experience"
              value="Dual Themes · Dynamic SEO"
            />
          </div>

          {/* Portfolio CTA & social channels */}
          <div className="relative z-10 mt-6 flex flex-col items-center gap-3.5 border-t border-[#5bc9d6]/20 pt-5">
            <Button
              href={DEVELOPER_LINKS.portfolio}
              external
              className="w-full sm:w-auto"
            >
              VISIT PORTFOLIO
            </Button>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={DEVELOPER_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-iron/70 bg-ink-2/75 px-3 py-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-bone-dim transition-all duration-300 hover:border-[#5bc9d6]/65 hover:text-white"
              >
                <SocialGlyph icon="Instagram" className="h-3.5 w-3.5 text-[#5bc9d6]" />
                Instagram
                <ExternalLink className="h-2.5 w-2.5 opacity-60" />
              </a>
              <a
                href={DEVELOPER_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-iron/70 bg-ink-2/75 px-3 py-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-bone-dim transition-all duration-300 hover:border-[#5bc9d6]/65 hover:text-white"
              >
                <SocialGlyph icon="Facebook" className="h-3.5 w-3.5 text-[#5bc9d6]" />
                Facebook
                <ExternalLink className="h-2.5 w-2.5 opacity-60" />
              </a>
            </div>

            <p className="text-center font-garamond text-xs italic text-ash">
              Available for custom websites, festival platforms &amp; UI engineering.
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default DeveloperModal;
