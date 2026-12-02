import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { useContent } from '../content/ContentContext';
import Button from './ui/Button';
import { RealmMapNav } from './RealmMapNav';
import { CloudSnow, MessageCircleQuestion, Swords } from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  snowMode: 'gentle' | 'blizzard' | 'off';
  onToggleSnow: () => void;
  /** True when the announcement ribbon is showing — pushes the bar down under it. */
  announcementOffset?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  snowMode,
  onToggleSnow,
  announcementOffset = false,
}) => {
  const { content } = useContent();
  const FEST_METADATA = content.meta;
  const registrationOpen = Boolean(FEST_METADATA.registrationOpen);
  const qnaEnabled = Boolean(content.qna?.enabled);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // NOTE: body scroll locking is handled inside <RealmMapNav /> itself.
  // Do not add a body overflow effect here.

  const handleNavClick = (page: PageType) => {
    onNavigate(page);
    setMapOpen(false);
  };

  return (
    <>
      <header
        className={`fixed ${announcementOffset ? 'top-8' : 'top-0'} left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-ink/90 backdrop-blur-md border-b border-crimson/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-3'
            : 'bg-gradient-to-b from-ink/90 to-transparent py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo & Sigil */}
            <a
              href="/"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                  e.preventDefault();
                  handleNavClick('home');
                }
              }}
              aria-label="Carnaval da Chittagong College — Home"
              className="flex items-center gap-1.5 sm:gap-3 text-left shrink-0 focus:outline-none"
            >
              <img src="/images/college-crest.webp" alt="Chittagong College crest" className="h-9 md:h-10 w-auto" />
              <span className="brand-sigil font-cinzel-dec text-sm sm:text-base md:text-lg tracking-wide">CARNAVAL</span>
            </a>

            {/* Right Action Icons */}
            <div className="flex items-center gap-2 md:gap-3 shrink-0 mr-2 sm:mr-4">
              {/* Q&A — always visible while the board is open */}
              {qnaEnabled && (
                <a
                  href="/qna"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      handleNavClick('qna');
                    }
                  }}
                  aria-label="Questions & Answers — ask the organisers"
                  title="Questions & Answers"
                  className={`inline-flex items-center gap-2 border px-2.5 py-2.5 font-cinzel text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors sm:px-3 ${
                    currentPage === 'qna'
                      ? 'border-gold/70 bg-crimson/40 text-white'
                      : 'border-gold/45 bg-ink-2/60 text-gold-2 hover:border-gold/80 hover:text-white'
                  }`}
                >
                  <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Q&amp;A</span>
                </a>
              )}

              {/* Snowfall Intensity Toggle */}
              <button
                onClick={onToggleSnow}
                title={`Snow: ${snowMode}`}
                aria-label={`Snow: ${snowMode}`}
                className={`hidden sm:flex items-center justify-center w-9 h-9 text-bone-dim hover:text-white transition-colors ${snowMode === 'off' ? 'opacity-40' : ''}`}
              >
                <CloudSnow className="w-4 h-4" />
              </button>

              {/* REGISTER (TICKIFY) CTA — or Opening Soon status badge when portal is closed */}
              {registrationOpen ? (
                <div className="hidden md:block shrink-0">
                  <Button href={FEST_METADATA.tickifyLink} external size="sm">Register Now</Button>
                </div>
              ) : (
                <div
                  className="hidden md:inline-flex items-center gap-2 shrink-0 border border-gold/35 bg-ink-2/75 px-3 py-1.5 backdrop-blur-sm"
                  title="Registration & portal will open soon"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-gold-2 shadow-[0_0_6px_rgba(244,218,156,0.85)] animate-pulse"
                    aria-hidden="true"
                  />
                  <span className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-2">
                    Registration Opens Soon
                  </span>
                </div>
              )}

              {/* THE BURGER MENU — opens the royal navigation (the list first, the chart within). */}
              <button
                onClick={() => setMapOpen(true)}
                className="ghost-btn round-btn group relative flex items-center gap-2.5 border border-gold/40 px-3 py-2.5 text-gold-2"
                aria-label="Open the menu"
                aria-haspopup="dialog"
                aria-expanded={mapOpen}
                title="Open the menu"
              >
                <span className="font-cinzel text-[11px] font-semibold uppercase tracking-[0.16em]">Menu</span>
                <Swords className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* THE ROYAL MAP: fullscreen chart navigation on every breakpoint */}
      <RealmMapNav
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        currentPage={currentPage}
        onNavigate={handleNavClick}
      />
    </>
  );
};
