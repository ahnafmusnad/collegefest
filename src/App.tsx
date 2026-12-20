import { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { PageType, ClubHouse, Segment, SegmentGroupKey } from './types';
import { useContent } from './content/ContentContext';
import { ArrowUpRight, Sparkles, X as CloseIcon } from 'lucide-react';
import { resolveAnnouncementLink, selectAnnouncement } from './utils/announcement';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ThemeLamp } from './components/ThemeLamp';
import { RavenAnswerToast } from './components/RavenAnswerToast';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import { LoadingScreen } from './components/LoadingScreen';
import { SortingQuizModal } from './components/SortingQuizModal';
import { SegmentRulesModal } from './components/SegmentRulesModal';
import { AnnouncementModal } from './components/AnnouncementModal';
import { ClubLoreModal } from './components/ClubLoreModal';
import { ScrollToTop } from './components/ScrollToTop';
import { AncientScriptureBackground } from './components/AncientScriptureBackground';
import { ErrorBoundary } from './components/ErrorBoundary';
import { applyPageSeo } from './utils/seo';
import { Analytics } from '@vercel/analytics/react';
// Pages — Home loads eagerly (landing page), others lazy-loaded for smaller initial bundle
import { Home } from './pages/Home';
const AdminApp = lazy(() => import('./admin/AdminApp'));
const FestDescription = lazy(() => import('./pages/FestDescription'));
const Clubs = lazy(() => import('./pages/Clubs'));
const Segments = lazy(() => import('./pages/Segments'));
const Sponsorships = lazy(() => import('./pages/Sponsorships'));
const Organizers = lazy(() => import('./pages/Organizers'));
const QnA = lazy(() => import('./pages/QnA'));

const PAGE_TYPES: PageType[] = [
  'home',
  'description',
  'clubs',
  'segments',
  'sponsorships',
  'organizers',
  'qna',
];

const pageToPath = (page: PageType): string => (page === 'home' ? '/' : `/${page}`);

const ADMIN_PATH = '/admin';
const isAdminRoute = (): boolean => {
  const p = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  return p === ADMIN_PATH || p.startsWith(`${ADMIN_PATH}/`);
};

const pageFromLocation = (): PageType => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase() ?? '';
  return PAGE_TYPES.includes(path as PageType) ? (path as PageType) : 'home';
};

const homeSectionFromHash = () => {
  const id = window.location.hash.slice(1);
  return id === 'faq' || id === 'mehfil-e-suroor' ? id : null;
};

const segmentGroupFromHash = (): SegmentGroupKey | null => {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (hash === 'group-segments') return 'group';
  if (hash === 'solo-segments') return 'solo';
  if (hash === 'online-segments') return 'online';
  return null;
};

const CANONICAL_HOUSE_MAP: Record<string, string> = {
  // CCPAC
  ccpac: 'ccpac',
  'house-arcanum': 'ccpac',
  arcanum: 'ccpac',
  physics: 'ccpac',
  'physics-astronomy': 'ccpac',

  // The Muses
  muses: 'muses',
  'the-muses': 'muses',
  ccellc: 'muses',
  'house-melodia': 'muses',
  melodia: 'muses',

  // CCDS
  ccds: 'ccds',
  'house-veritas': 'ccds',
  veritas: 'ccds',
  debate: 'ccds',
  'debating-society': 'ccds',

  // CCPS
  ccps: 'ccps',
  'house-valorous': 'ccps',
  valorous: 'ccps',
  photography: 'ccps',
  'photographic-society': 'ccps',
};

const houseIdFromHash = (validIds: string[]): string | null => {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase().trim();
  if (!hash) return null;
  const mapped = CANONICAL_HOUSE_MAP[hash];
  if (mapped && validIds.includes(mapped)) return mapped;
  return validIds.find((id) => id.toLowerCase() === hash) ?? null;
};

const initialPage = pageFromLocation();

export function App() {
  const { content } = useContent();
  const FOUR_HOUSES = content.houses;
  const [dismissedAnnouncements, setDismissedAnnouncements] = useState({ mehfil: false, custom: false });
  const [announcementOpen, setAnnouncementOpen] = useState(false);
  const activeAnnouncement = selectAnnouncement(content.announcement, content.mehfilAnnouncementEnabled, dismissedAnnouncements);
  const announcement = activeAnnouncement?.settings;
  const announcementText = announcement?.text.trim();
  const announcementLink = resolveAnnouncementLink(announcement?.link);
  const announcementLinkLabel = announcement?.linkLabel?.trim() || 'Learn more';
  const hasAnnouncementPopup = Boolean(announcement?.popup);
  const showAnnouncement = Boolean(activeAnnouncement);

  const [currentPage, setCurrentPage] = useState<PageType>(initialPage);
  const [targetPage, setTargetPage] = useState<PageType>(initialPage);
  // The website renders as-is everywhere — including inside in-app
  // WebViews (Instagram/Facebook/etc.). There is no blocking gate or
  // auto-redirect anymore; the CSS layers degrade gracefully instead
  // (see .sweep-text in index.css), and the pre-React shell in
  // index.html only appears if the entry bundle fails to load.
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [snowMode, setSnowMode] = useState<'gentle' | 'blizzard' | 'off'>(() => content.theme.defaultSnow);
  // Golden Lamp theme — false = winter (teal/silver), true = gold
  const [goldTheme, setGoldTheme] = useState<boolean>(false);
  
  // Modals state
  const [sortingQuizOpen, setSortingQuizOpen] = useState(false);
  const [rulesModalOpen, setRulesModalOpen] = useState(false);
  const [selectedSegmentForRules, setSelectedSegmentForRules] = useState<Segment | null>(null);

  // House Allegiance state
  const [userPledgedHouse, setUserPledgedHouse] = useState<ClubHouse | null>(null);

  // House the Clubs page should open its chronicle on (set from the
  // home page's "View Lore" archive, footer club links, or a URL hash).
  const [focusHouse, setFocusHouse] = useState<{ id: string; token: number } | null>(() => {
    if (initialPage !== 'clubs') return null;
    const hashHouse = houseIdFromHash(FOUR_HOUSES.map((h) => h.id));
    return hashHouse ? { id: hashHouse, token: 1 } : null;
  });

  // Segment group banner to scroll to on the Segments page (set from the
  // home page's "Pre-Register for Group Segments" button or a URL hash).
  // Answer the visitor tapped in the raven notification (consumed by QnA).
  const [qnaFocus, setQnaFocus] = useState<{ id: string; token: number } | null>(null);
  const [focusSegmentGroup, setFocusSegmentGroup] = useState<{
    key: SegmentGroupKey;
    token: number;
  } | null>(() => {
    if (initialPage !== 'segments') return null;
    const hashGroup = segmentGroupFromHash();
    return hashGroup ? { key: hashGroup, token: 1 } : null;
  });

  // Navigate straight to the Clubs page and open/scroll to a specific club's chronicle
  const handleOpenClubChronicle = useCallback((houseId: string) => {
    const canonicalId = CANONICAL_HOUSE_MAP[houseId.toLowerCase()] ?? houseId;
    const url = `${pageToPath('clubs')}#${canonicalId}`;
    setFocusSegmentGroup(null);
    if (currentPage === 'clubs') {
      window.history.replaceState(null, '', url);
    } else {
      window.history.pushState(null, '', url);
    }
    setTargetPage('clubs');
    setCurrentPage('clubs');
    setFocusHouse({ id: canonicalId, token: Date.now() });
  }, [currentPage]);
  // House archive modal state. IMPORTANT: the modal itself is rendered at
  // the App ROOT (below, next to the Sorting Quiz) — never inside <Home> —
  // because <main> is a z-10 stacking context and would trap the modal
  // beneath the fixed navbar (z-40), hiding its top and close button.
  const [loreHouse, setLoreHouse] = useState<ClubHouse | null>(null);

  // Load saved pledged house from localStorage on mount
  useEffect(() => {
    try {
      const savedHouseId = localStorage.getItem('cdcc_pledged_house');
      if (savedHouseId) {
        const canonicalId = CANONICAL_HOUSE_MAP[savedHouseId.toLowerCase()] ?? savedHouseId;
        const found = FOUR_HOUSES.find(h => h.id === canonicalId);
        if (found) setUserPledgedHouse(found);
      }
    } catch {
      // localStorage policy
    }
  }, [FOUR_HOUSES]);

  // Restore the saved theme from localStorage on first load
  useEffect(() => {
    try {
      if (localStorage.getItem('cdcc_theme') === 'gold') {
        setGoldTheme(true);
        document.documentElement.setAttribute('data-theme', 'gold');
      }
    } catch {
      // localStorage may be unavailable
    }
  }, []);

  // Synchronize page-level & modal-level SEO metadata, Open Graph, Twitter Cards, canonical URL & JSON-LD
  useEffect(() => {
    const focusedHouse =
      loreHouse ??
      (currentPage === 'clubs' && focusHouse
        ? FOUR_HOUSES.find((h) => h.id === focusHouse.id) ?? null
        : null);
    const activeSegment = rulesModalOpen ? selectedSegmentForRules : null;

    applyPageSeo({
      page: currentPage,
      activeHouse: focusedHouse,
      activeSegment,
      goldTheme,
      segmentCount: content.segments.length,
      seo: content.seo,
    });
  }, [
    currentPage,
    loreHouse,
    focusHouse,
    rulesModalOpen,
    selectedSegmentForRules,
    goldTheme,
    content.segments.length,
    content.seo,
  ]);

  const handlePledgeHouse = (house: ClubHouse) => {
    setUserPledgedHouse(house);
    try {
      localStorage.setItem('cdcc_pledged_house', house.id);
    } catch {}
  };

  useEffect(() => {
    const handleLocationChange = () => {
      const page = pageFromLocation();
      const hashGroup = page === 'segments' ? segmentGroupFromHash() : null;
      const hashHouse =
        page === 'clubs' ? houseIdFromHash(FOUR_HOUSES.map((h) => h.id)) : null;
      setTargetPage(page);
      setCurrentPage(page);
      setIsLoading(false);
      if (hashGroup) {
        setFocusHouse(null);
        setFocusSegmentGroup({ key: hashGroup, token: Date.now() });
      } else if (hashHouse) {
        setFocusSegmentGroup(null);
        setFocusHouse({ id: hashHouse, token: Date.now() });
      } else {
        setFocusSegmentGroup(null);
        setFocusHouse(null);
        if (page !== 'home' || !homeSectionFromHash()) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, [FOUR_HOUSES]);

  // Page Navigation — no loading screen between pages, only on initial load
  const handleNavigate = useCallback((page: PageType) => {
    setFocusSegmentGroup(null);
    setFocusHouse(null);
    if (page === currentPage) {
      window.history.replaceState(null, '', pageToPath(page));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState(null, '', pageToPath(page));
    setTargetPage(page);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Jump from the raven notification straight to the published answer.
  const handleViewRavenAnswer = useCallback((id: string) => {
    setQnaFocus({ id, token: Date.now() });
    handleNavigate('qna');
  }, [handleNavigate]);

  const handleQnaFocusConsumed = useCallback(() => setQnaFocus(null), []);

  // Navigate straight to the Segments page and scroll to the Group Segments section
  const handleNavigateToGroupSegments = useCallback(() => {
    const url = `${pageToPath('segments')}#group-segments`;
    setFocusHouse(null);
    if (currentPage === 'segments') {
      window.history.replaceState(null, '', url);
    } else {
      window.history.pushState(null, '', url);
    }
    setTargetPage('segments');
    setCurrentPage('segments');
    setFocusSegmentGroup({ key: 'group', token: Date.now() });
  }, [currentPage]);

  const handleLoadingFinish = useCallback(() => {
    setCurrentPage(targetPage);
    setIsLoading(false);
    const hashGroup = targetPage === 'segments' ? segmentGroupFromHash() : null;
    if (hashGroup) {
      setFocusSegmentGroup({ key: hashGroup, token: Date.now() });
      return;
    }
    const hashHouse =
      targetPage === 'clubs' ? houseIdFromHash(FOUR_HOUSES.map((h) => h.id)) : null;
    if (hashHouse) {
      setFocusHouse({ id: hashHouse, token: Date.now() });
      return;
    }
    if (targetPage !== 'home' || !homeSectionFromHash()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [targetPage, FOUR_HOUSES]);

  useEffect(() => {
    if (isLoading || currentPage !== 'home') return;
    const id = homeSectionFromHash();
    if (!id) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [currentPage, isLoading]);

  // Snow intensity toggle
  const handleToggleSnow = () => {
    const next = snowMode === 'gentle' ? 'blizzard' : snowMode === 'blizzard' ? 'off' : 'gentle';
    setSnowMode(next);
  };

  // Golden Lamp pull-cord handler — flips data-theme on <html>,
  // which re-forges every theme token in index.css into gold
  const handleToggleTheme = useCallback(() => {
    setGoldTheme(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.setAttribute('data-theme', 'gold');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('cdcc_theme', next ? 'gold' : 'winter');
      } catch {}
      return next;
    });
  }, []);

  // Open rules modal
  const handleOpenRules = (segment: Segment) => {
    setSelectedSegmentForRules(segment);
    setRulesModalOpen(true);
  };

  const getPageTitleName = (page: PageType): string => {
    switch (page) {
      case 'home': return 'The Iron Throne Room';
      case 'description': return 'The Citadel Chronicle';
      case 'clubs': return 'The Four Great Houses';
      case 'segments': return 'The Tournament Arenas';
      case 'sponsorships': return 'The Iron Bank Vault';
      case 'organizers': return 'The Small Council Chamber';
      case 'qna': return 'The Raven’s Court';
      default: return 'The Citadel';
    }
  };

  if (isAdminRoute()) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-ink text-bone flex items-center justify-center font-cinzel text-lg tracking-widest">Opening the Admin Console…</div>}>
        <AdminApp />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-ink text-bone selection:bg-crimson selection:text-ink flex flex-col relative font-sans">

      {/* Ancient Scripture Background */}
      <AncientScriptureBackground />

      {/* Dynamic Falling Snow Simulation */}
      <SnowfallCanvas intensity={snowMode} aboveLoader={isLoading} />

      {/* Golden Lamp — pull-rope theme switcher, right edge */}
      <ThemeLamp goldOn={goldTheme} onToggle={handleToggleTheme} />

      {/* A raven returns when an answer to a locally tracked question appears */}
      <RavenAnswerToast onView={handleViewRavenAnswer} ready={!isLoading} />

      {/* Cinematic Winter Loading Screen */}
      <LoadingScreen
        isLoading={isLoading}
        targetPageName={getPageTitleName(targetPage)}
        onFinish={handleLoadingFinish}
      />

      {/* Announcement Ribbon — editable from the Admin Console (Festival Basics) */}
      {activeAnnouncement && (
        <div className="announcement-ribbon fixed inset-x-0 top-0 z-50 h-12 px-3 sm:px-6">
          <div className="mx-auto flex h-full max-w-6xl items-center justify-center gap-2 pr-8 sm:gap-3 sm:pr-10">
            <span className="announcement-ribbon__sigil hidden shrink-0 items-center justify-center sm:flex" aria-hidden="true"><Sparkles className="h-3.5 w-3.5" /></span>
            <p className="min-w-0 line-clamp-2 text-left font-sans text-[11px] font-medium leading-tight text-[#e7eeea] sm:text-center sm:text-xs">{announcementText}</p>
            {hasAnnouncementPopup ? (
              <button
                type="button"
                onClick={() => setAnnouncementOpen(true)}
                aria-haspopup="dialog"
                className="announcement-ribbon__link inline-flex max-w-[38%] shrink-0 items-center gap-1 font-cinzel text-[9px] font-bold uppercase tracking-[0.12em] sm:text-[10px]"
              >
                <span className="truncate">{announcementLinkLabel}</span>
                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
              </button>
            ) : announcementLink && (
              <a href={announcementLink.href} {...(announcementLink.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="announcement-ribbon__link inline-flex max-w-[38%] shrink-0 items-center gap-1 font-cinzel text-[9px] font-bold uppercase tracking-[0.12em] sm:text-[10px]">
                <span className="truncate">{announcementLinkLabel}</span><ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
          <button type="button" onClick={() => setDismissedAnnouncements((prev) => ({ ...prev, [activeAnnouncement.id]: true }))} aria-label="Dismiss announcement" className="announcement-ribbon__close absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center sm:right-4">
            <CloseIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
      {showAnnouncement && <div className="h-12 shrink-0" aria-hidden="true" />}

      {/* The full notice, opened from the ribbon's link */}
      {announcementOpen && announcement?.popup && (
        <AnnouncementModal
          announcement={announcement}
          onClose={() => setAnnouncementOpen(false)}
        />
      )}

      {/* Main Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        snowMode={snowMode}
        onToggleSnow={handleToggleSnow}
        announcementOffset={showAnnouncement}
      />

      {/* Page Content Body — `overflow-x-clip` keeps the scroll-reveal
          transforms (3D flips, sideways sweeps) from widening the document
          and dragging the fixed header/loader out of the viewport. */}
      <main className="flex-1 relative z-10 overflow-x-clip">
        <ErrorBoundary
          fallback={
            <div className="min-h-[60vh] flex flex-col items-center justify-center pt-24 text-crimson font-cinzel text-xl text-center px-6">
              <p>Failed to load this realm.</p>
              <p className="mt-2 text-bone/60 text-sm">
                Check the browser console (F12 → Console) for details.
              </p>
            </div>
          }
        >
          <Suspense fallback={<div className="min-h-[60vh] flex flex-col items-center justify-center pt-24 text-bone/60 font-cinzel text-xl">Loading realm...</div>}>
          {currentPage === 'home' && (
            <Home
              onNavigate={handleNavigate}
              onNavigateToGroupSegments={handleNavigateToGroupSegments}
              onOpenSortingQuiz={() => setSortingQuizOpen(true)}
              onOpenRulesModal={handleOpenRules}
              onOpenLore={setLoreHouse}
              onOpenClubChronicle={handleOpenClubChronicle}
              userPledgedHouse={userPledgedHouse}
            />
          )}

          {currentPage === 'description' && (
            <FestDescription />
          )}

          {currentPage === 'clubs' && (
            <Clubs
              onNavigate={handleNavigate}
              onPledgeHouse={handlePledgeHouse}
              userPledgedHouse={userPledgedHouse}
              focusHouse={focusHouse}
            />
          )}

          {currentPage === 'segments' && (
            <Segments
              onOpenRulesModal={handleOpenRules}
              focusGroup={focusSegmentGroup}
            />
          )}

          {currentPage === 'sponsorships' && (
            <Sponsorships />
          )}

          {currentPage === 'organizers' && (
            <Organizers />
          )}

          {currentPage === 'qna' && (
            <QnA
              onNavigate={handleNavigate}
              focusAnswer={qnaFocus}
              onFocusConsumed={handleQnaFocusConsumed}
            />
          )}
        </Suspense>
        </ErrorBoundary>
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} onSelectClub={handleOpenClubChronicle} />

      {/* Back to top button */}
      <ScrollToTop />

      {/* ========================================================
          MODALS & DRAWERS
      ======================================================== */}
      {/* GoT House Sorting Quiz Modal */}
      <SortingQuizModal
        isOpen={sortingQuizOpen}
        onClose={() => setSortingQuizOpen(false)}
        onPledgeHouse={handlePledgeHouse}
      />
      {/* House Archive Modal — "View Lore" from the home page cards.
          Rendered at the root (like the quiz) so it covers the navbar. */}
      <ClubLoreModal
        house={loreHouse}
        onClose={() => setLoreHouse(null)}
        onEnterChronicle={handleOpenClubChronicle}
        onPledgeHouse={handlePledgeHouse}
      />

      {/* Segment Detailed Rules Modal */}
      <SegmentRulesModal
        segment={rulesModalOpen ? selectedSegmentForRules : null}
        onClose={() => {
          setRulesModalOpen(false);
          setSelectedSegmentForRules(null);
        }}
      />


      {/* No in-app-browser gate here by design: the site below renders
          as-is in WebViews too. Escape-to-browser links are only
          offered by ErrorBoundary if rendering actually crashes. */}

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
export default App;
