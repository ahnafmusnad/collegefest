/**
 * SITE CONTENT MODEL
 * ------------------
 * Single source of truth for every editable piece of content on the site.
 * The object below is assembled from the original typed data files —
 * those remain the "factory defaults" that the public site ships with and
 * the admin panel falls back to when Supabase is not configured or empty.
 *
 * At runtime, <ContentProvider/> deep-merges the *published* document from
 * the `site_content` table over these defaults, so old published snapshots
 * never lose newly introduced fields.
 */
import {
  ClubHouse,
  Segment,
  SponsorTier,
  OrganizerMember,
  FestDaySchedule,
  CampusLocation,
  PageType,
} from '../types';
import {
  FEST_METADATA,
  SOCIAL_LINKS,
  FOUR_HOUSES,
  FEST_SEGMENTS,
  SPONSOR_TIERS,
  SMALL_COUNCIL,
  PROTECTOR_OF_THE_REALM,
  FEST_SCHEDULE,
  CAMPUS_LOCATIONS,
  SORTING_QUESTIONS,
  FAQS,
} from '../data/festData';
import { HOUSE_DETAILS, type HouseDetails } from '../data/houseDetails';
import { REALM_NODES, type RealmNode } from '../data/realmMap';
import {
  SITE_SEO_DEFAULTS,
  PAGE_SEO_CONFIG,
  type PageSeoMeta,
} from '../utils/seo';
import { isTimeTba, resolveSegmentGroup } from '../utils/segments';

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface SortingQuestion {
  question: string;
  options: { text: string; houseId: string }[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface MetaContent {
  name: string;
  tagline: string;
  edition: string;
  dates: string;
  venue: string;
  /** Whether official Tickify registration is open. When false, all Tickify
   *  buttons, banners and references are hidden and replaced with "Opening Soon"
   *  notices while Group Segment Pre-Registration stays active. */
  registrationOpen: boolean;
  tickifyLink: string;
  totalPrizePool: string;
  expectedFootfall: string;
  participatingInstitutions: string;
  /** ISO-ish datetime, e.g. "2026-12-26T07:30:00" */
  countdownTarget: string;
}

export interface SeoDefaults {
  siteName: string;
  shortName: string;
  siteUrl: string;
  defaultImage: string;
  defaultImageAlt: string;
  locale: string;
  alternateLocale: string;
  winterThemeColor: string;
  goldThemeColor: string;
}

export interface SeoContent {
  defaults: SeoDefaults;
  pages: Record<PageType, PageSeoMeta>;
}

export interface PageHeroContent {
  image: string;
  imageAlt?: string;
  eyebrow: string;
  title: string;
  description: string;
}

/** Per-page header banners (Clubs, Segments, Sponsorships, Organizers, Q&A). */
export type PageHeroesContent = Partial<Record<PageType, PageHeroContent>>;

/**
 * THE Q&A BOARD — settings for the public "Ask the Council" page.
 * Questions and answers themselves live in the `qna_questions` Supabase
 * table (see supabase/qna.sql) so visitors can write to them without
 * touching the published content document.
 */
export interface QnaSettings {
  /** Master switch: off hides the Q&A page from the navbar/menu/footer. */
  enabled: boolean;
  /** Shown when the master switch is off (or the board is paused). */
  closedTitle: string;
  closedMessage: string;
  /** The ask form card. */
  formTitle: string;
  formIntro: string;
  /** Note under the form — how long answers take. */
  responseNote: string;
  /** Heading/intro above the published answers. */
  boardTitle: string;
  boardIntro: string;
  /** Shown when no question has been published yet. */
  emptyState: string;
}

export type SnowMode = 'gentle' | 'blizzard' | 'off';

/** Empty string = "use the stylesheet default" (winter teal/silver). */
export interface ThemeColors {
  ink: string;
  ink2: string;
  ink3: string;
  iron: string;
  crimson: string;
  crimson2: string;
  gold: string;
  gold2: string;
  bone: string;
}

export interface ThemeSettings {
  /** Initial snowfall intensity for new visitors. */
  defaultSnow: SnowMode;
  /** Accent palette overrides for the default (winter) theme. */
  colors: ThemeColors;
}

export interface AnnouncementSettings {
  show: boolean;
  text: string;
  link?: string;
  linkLabel?: string;
  /**
   * When true the ribbon's link opens an on-site notice popup (styled like the
   * segment decree) instead of navigating away. The popup reads `title`,
   * `body`, `details` and `link`.
   */
  popup?: boolean;
  /** Heading of the popup. Falls back to the ribbon text. */
  title?: string;
  /** Body copy of the popup. Falls back to the ribbon text. */
  body?: string;
  /** Optional "one per line" bullet details shown inside the popup. */
  details?: string[];
}

export interface Adjudicator {
  id: string;
  name: string;
  institution: string;
  image: string;
  achievements: string[];
}

const DEFAULT_ADJUDICATORS: Adjudicator[] = [
  {
    id: 'adjudicator-15',
    name: 'Ishrak Ahmed Khan',
    institution: 'Debater, Group of Debaters (GoD)',
    image: '/images/adjudicators/ishrak-ahmed-khan.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-1',
    name: 'ZH Masud',
    institution: 'Former Debater, North South University',
    image: '/images/adjudicators/zh-masud.webp',
    achievements: [
      'Double Octo Finalist in Malaysia UADC 2023, 9th Best EFL Speaker',
      'Runner Up HGDC Open 2026',
      'Open Finalist, AUW Marchentity Open',
      'Champion বিতর্ক বাংলাদেশ ২.০',
      'Open Runner Up HGDC Open 2026',
    ],
  },
  {
    id: 'adjudicator-2',
    name: 'Shafayet Maruf',
    institution: 'Former President, FSET Debate Club, USTC',
    image: '/images/adjudicators/shafayet-maruf.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-3',
    name: 'Saima Ahmed Chowdhury',
    institution: 'Vice-President (English), NSTU Debating Society — Advisor, Feni Debate Forum',
    image: '/images/adjudicators/saima-ahmed-chowdhury.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-4',
    name: 'Koushick Kabbya',
    institution: 'President, CUETDS',
    image: '/images/adjudicators/koushick-kabbya.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-5',
    name: 'Arafat Hossain',
    institution: 'Former Vice-President, CUDS',
    image: '/images/adjudicators/arafat-hossain.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-6',
    name: 'Simanta Majumdar Utsho',
    institution: 'Debate Secretary, Chittagong University Debating Society (CUDS)',
    image: '/images/adjudicators/simanta-majumdar-utsho.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-7',
    name: 'Adil Raihan',
    institution: 'Former Vice President (Admin), CUETDS — Deputy General Secretary, BDF',
    image: '/images/adjudicators/adil-raihan.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-8',
    name: 'Asadullahill Galib',
    institution: 'Vice President, CUETDS',
    image: '/images/adjudicators/asadullahill-galib.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-9',
    name: 'Mumtahina Imrose',
    institution: 'Debater, CUDS',
    image: '/images/adjudicators/mumtahina-imrose.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-10',
    name: 'Mahajabin Islam Mahiea',
    institution: 'Former President, CMCDC',
    image: '/images/adjudicators/mahajabin-islam-mahiea.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-11',
    name: 'Purna Biswas',
    institution: 'Debater, BUPDC — Ex General Secretary, CCPCDS',
    image: '/images/adjudicators/purna-biswas.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-12',
    name: 'Affan Ibne Anwar',
    institution: 'Debater, JUDO — Former President, MCPDC',
    image: '/images/adjudicators/affan-ibne-anwar.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-13',
    name: 'Erfan Apurbo',
    institution: 'Joint Secretary, CUDS',
    image: '/images/adjudicators/erfan-apurbo.webp',
    achievements: [],
  },
  {
    id: 'adjudicator-14',
    name: 'Protik Talukder',
    institution: 'Executive, Macquarie University Debating Society',
    image: '/images/adjudicators/protik-talukder.webp',
    achievements: [
      'Open Champion, DCBD Open 2026',
      'Open Champion & DoF, Eloquence Open 2025',
      'Open Finalist, Save Labonno Fundriser Open 2025',
      'Open Runner-Up and HS DoT, RDS Ramadan Open 2024',
      'Open Finalist & HS DoT, NKDSDC Open 2024',
    ],
  },
];

/** A honoured visitor shown in the Special Guests section of the Chronicle page. */
export interface SpecialGuest {
  id: string;
  name: string;
  /** Role or designation shown under the name, e.g. "Keynote Speaker". */
  title: string;
  /** University or organisation the guest represents. */
  institution: string;
  /** Portrait path; empty renders the guest's initials as a monogram. */
  image: string;
}

/** Placeholder pair shown until the committee fills in the real guests. */
const DEFAULT_SPECIAL_GUESTS: SpecialGuest[] = [
  {
    id: 'guest-1',
    name: 'A.S.M Anas Ferdous',
    title: 'Co-Founder, Hulkenstein',
    institution: 'Chairman & Co-Founder, Admya Group',
    image: '/images/guests/anas-ferdous.webp',
  },
  {
    id: 'guest-2',
    name: 'Momen Tazwoar Momit',
    title: 'Chief Executive Officer',
    institution: 'Protigya',
    image: '/images/guests/momen-tazwoar-momit.webp',
  },
];

export interface RegistrationFee {
  label: string;
  amount: string;
}

/** Bundle offers shown inside the Solo Segments banner. */
const DEFAULT_SOLO_PACKAGES: RegistrationFee[] = [
  { label: 'Any 2 Individual Segments', amount: '400 TK' },
  { label: 'Any 3 Individual Segments', amount: '450 TK' },
  { label: 'All Individual Segments', amount: '500 TK' },
];

export interface SiteContent {
  /** Combo offers rendered in the Solo Segments section. */
  soloPackages: RegistrationFee[];
  onlineRosterMigrationDone?: boolean;
  fiveMinuteProfessorRulesMigrationDone?: boolean;
  colourHuntRulesMigrationDone?: boolean;
  adjudicators: Adjudicator[];
  adjudicatorsEnabled: boolean;
  /** Honoured visitors shown at the end of the Chronicle (Fest) page. */
  specialGuests: SpecialGuest[];
  /** Council IDs whose two portrait slots have already been backfilled. */
  migratedPortraitIds?: string[];
  rajarshiPortraitMigrationDone?: boolean; // Legacy single-portrait marker.
  /** One-time migration marker, retained in published snapshots. */
  cubeAndColourMigrationDone?: boolean;
  chessMigrationDone?: boolean;
  /** Marks the one-time move of the Chess Tournament into Online Segments. */
  chessOnlineMigrationDone?: boolean;
  /** Marks the one-time fill of the announced online writing & speaking rules. */
  onlineWritingRulesMigrationDone?: boolean;
  /** Marks the one-time fill of the announced Album Cover rules. */
  albumCoverRulesMigrationDone?: boolean;
  /** Marks the one-time naming of the club host behind every online trial. */
  onlineHostMigrationDone?: boolean;
  /** Marks the one-time move of the festival from 25–26 to 26–27 December. */
  festDatesMigrationDone?: boolean;
  /** Marks the one-time rebuild of the fest schedule to the announced day plan. */
  scheduleRebuildMigrationDone?: boolean;
  /** Marks the one-time fill of the announced hours across both festival days. */
  scheduleTimesAnnouncedMigrationDone?: boolean;
  /** Marks the one-time update of the Chess Tournament's online/on-site format. */
  chessFormatV2MigrationDone?: boolean;
  /** Marks the one-time fill of the announced Movie Poster Design rules. */
  moviePosterRulesMigrationDone?: boolean;
  /** Marks the one-time fill of the announced Defend the Character rules. */
  defendCharacterRulesMigrationDone?: boolean;
  aiPosterRulesMigrationDone?: boolean;
  /** Marks the one-time upgrade of the English Olympiad's "Everything you need to know" guide. */
  englishOlympiadGuideMigrationDone?: boolean;
  /** Marks the one-time backfill of the Platinum sponsor logos and links. */
  sponsorBrandsMigrationDone?: boolean;
  /** Marks the one-time ordering of NCC Bank before Pubali Bank. */
  platinumSponsorOrderMigrationDone?: boolean;
  /** Marks the one-time backfill of Jamuna Oil in the Gold tier. */
  jamunaGoldSponsorMigrationDone?: boolean;
  /** Marks the one-time backfill of the expanded core adjudicator roster. */
  adjudicatorRosterMigrationDone?: boolean;
  /** Marks the one-time backfill of Protik Talukder into the adjudicator roster. */
  adjudicatorRosterV2MigrationDone?: boolean;
  /** Marks the one-time addition of Ishrak Ahmed Khan at the head of the adjudicator roster. */
  adjudicatorRosterV3MigrationDone?: boolean;
  meta: MetaContent;
  socials: SocialLink[];
  houses: ClubHouse[];
  houseDetails: Record<string, HouseDetails>;
  segments: Segment[];
  sponsorTiers: SponsorTier[];
  smallCouncil: OrganizerMember[];
  protector: OrganizerMember;
  schedule: FestDaySchedule[];
  campusLocations: CampusLocation[];
  sortingQuestions: SortingQuestion[];
  faqs: FaqItem[];
  realmNodes: RealmNode[];
  pageHeroes: PageHeroesContent;
  seo: SeoContent;
  theme: ThemeSettings;
  mehfilAnnouncementEnabled: boolean;
  announcement: AnnouncementSettings;
  qna: QnaSettings;
}

export const EMPTY_THEME_COLORS: ThemeColors = {
  ink: '',
  ink2: '',
  ink3: '',
  iron: '',
  crimson: '',
  crimson2: '',
  gold: '',
  gold2: '',
  bone: '',
};

const DEFAULT_PAGE_HEROES: PageHeroesContent = {
  clubs: {
    image: '/images/four-houses-heraldry.webp',
    eyebrow: 'The Citadel Quadrumvirate',
    title: 'The Four Great Houses',
    description:
      'Four legendary clubs anchor Chittagong College’s student body. Each house bears its own sigil, sacred motto, heroic ancestry, and fierce competitive fire.',
  },
  segments: {
    image: '/images/tour.webp',
    eyebrow: 'The Citadel Trials of Skill',
    title: 'Tourneys & Competitions',
    description:
      'Eighteen trials, three banners of contest. Choose your ground — group, solo or online — read the royal decrees.',
  },
  sponsorships: {
    image: '/images/college-winter-citadel.webp',
    eyebrow: 'The Treasuries of the Iron Bank',
    title: 'Royal Sponsorships & Partners',
    description:
      'Align your house and enterprise with a national academic festival at one of Bengal’s most venerable citadels. Command unprecedented brand visibility among 1,000+ bright young minds from 25+ institutions, with a digital reach over 1,000,000+.',
  },
  organizers: {
    image: '/images/small-council-chamber.webp',
    eyebrow: 'The Citadel High Chamber',
    title: 'The Small Council & Organizers',
    description:
      'Meet the architects, marshals, and visionaries steering Carnaval da Chittagong College. Bound by honor and tireless dedication, they ensure the Citadel stands proud.',
  },
  qna: {
    image: '/images/qna-hall.webp',
    eyebrow: 'The Raven’s Court',
    title: 'Ask the Small Council',
    description:
      'Confused about registration, rules, venues or the schedule? Send your question to the core organisers — every answer is published here for the whole realm.',
  },
};

const DEFAULT_QNA_SETTINGS: QnaSettings = {
  enabled: true,
  closedTitle: 'The Raven’s Court is closed',
  closedMessage:
    'The organisers have closed the Q&A board for now. Please check the FAQs at the bottom of the home page, or reach us at carnavaldactgclg@gmail.com.',
  formTitle: 'Send a Raven',
  formIntro: 'Ask a question about anything.',
  responseNote: 'Answers are usually published within 24–48 hours.',
  boardTitle: 'Answers from the Council',
  boardIntro: 'Every question the committee has answered in public. Search below.',
  emptyState:
    'No answers have been published yet. Be the first to send a raven — the Council will answer it here.',
};

/** Fresh, deep-cloned factory defaults (safe to mutate). */
export function buildDefaultContent(): SiteContent {
  const defaults: SiteContent = {
    soloPackages: structuredClone(DEFAULT_SOLO_PACKAGES),
    onlineRosterMigrationDone: true,
    adjudicators: structuredClone(DEFAULT_ADJUDICATORS),
    adjudicatorsEnabled: true,
    specialGuests: structuredClone(DEFAULT_SPECIAL_GUESTS),
    cubeAndColourMigrationDone: true,
    chessMigrationDone: true,
    chessOnlineMigrationDone: true,
    onlineWritingRulesMigrationDone: true,
    albumCoverRulesMigrationDone: true,
    onlineHostMigrationDone: true,
    festDatesMigrationDone: true,
    scheduleRebuildMigrationDone: true,
    scheduleTimesAnnouncedMigrationDone: true,
    chessFormatV2MigrationDone: true,
    moviePosterRulesMigrationDone: true,
    defendCharacterRulesMigrationDone: true,
    aiPosterRulesMigrationDone: true,
    englishOlympiadGuideMigrationDone: true,
    sponsorBrandsMigrationDone: true,
    platinumSponsorOrderMigrationDone: true,
    jamunaGoldSponsorMigrationDone: true,
    adjudicatorRosterMigrationDone: true,
    adjudicatorRosterV2MigrationDone: true,
    adjudicatorRosterV3MigrationDone: true,
    meta: { ...FEST_METADATA },
    socials: SOCIAL_LINKS.map((s) => ({ name: s.name, url: s.url, icon: s.icon })),
    houses: structuredClone(FOUR_HOUSES),
    houseDetails: structuredClone(HOUSE_DETAILS),
    segments: structuredClone(FEST_SEGMENTS),
    sponsorTiers: structuredClone(SPONSOR_TIERS),
    smallCouncil: structuredClone(SMALL_COUNCIL),
    protector: structuredClone(PROTECTOR_OF_THE_REALM),
    schedule: structuredClone(FEST_SCHEDULE),
    campusLocations: structuredClone(CAMPUS_LOCATIONS),
    sortingQuestions: structuredClone(SORTING_QUESTIONS) as SortingQuestion[],
    faqs: structuredClone(FAQS) as FaqItem[],
    realmNodes: structuredClone(REALM_NODES),
    pageHeroes: structuredClone(DEFAULT_PAGE_HEROES),
    seo: {
      defaults: { ...SITE_SEO_DEFAULTS },
      pages: structuredClone(PAGE_SEO_CONFIG),
    },
    theme: {
      defaultSnow: 'gentle',
      colors: { ...EMPTY_THEME_COLORS },
    },
    mehfilAnnouncementEnabled: true,
    announcement: { show: false, text: '', link: '', linkLabel: '', popup: false, title: '', body: '', details: [] },
    qna: structuredClone(DEFAULT_QNA_SETTINGS),
  };
  return structuredClone(defaults);
}

/** Trials retired when the online segments were rewritten. Finding either one
 *  in a published snapshot means the document predates that rewrite. */
const RETIRED_SEGMENT_IDS = new Set([
  'seg-story-writing',
  'seg-beyond-the-matrics',
  'seg-treasure-hunt',
  'seg-scientific-article-writing',
]);

/** The club presenting each online trial, announced Dec 2026. Applied once to
 *  any trial whose snapshot has no host recorded, so the committee's own
 *  later host edits are never overwritten. */
/** The committee's day plan for the 26–27 December festival. Trials listed
 *  here run on a single day; everything else spans the whole window. */
const DAY_PLAN_BY_ID: Record<string, string> = {
  'seg-debate-fest': 'December 26–27, 2026',
  'seg-physics-olympiad': 'December 26, 2026',
  'seg-english-olympiad': 'December 26, 2026',
  'seg-macro-photography': 'December 26, 2026',
  'seg-rubiks-cube': 'December 26, 2026',
  'seg-physics-auction': 'December 27, 2026',
  'seg-team-quiz': 'December 27, 2026',
};

const ONLINE_HOST_BY_ID: Record<string, string> = {
  'seg-chess': 'ccpac',
  'seg-five-minute-professor': 'ccpac',
  'seg-colour-hunt': 'ccps',
  'seg-album-cover': 'ccps',
  'seg-movie-poster-design': 'ccps',
  'seg-ai-poster-design': 'ccpac',
  'seg-defend-the-character': 'ccds',
  'seg-science-fiction-writing': 'muses',
  'seg-where-words-bloom': 'muses',
  'seg-canvas-of-tales': 'muses',
  'seg-rewrite-the-history': 'muses',
  'seg-flip-the-script': 'muses',
};

/** Factory order of segment IDs — the canonical running order. */
const FACTORY_SEGMENT_ORDER = FEST_SEGMENTS.map((s) => s.id);
const FACTORY_SEGMENTS_BY_ID = new Map(FEST_SEGMENTS.map((s) => [s.id, s]));
const FACTORY_PRE_REGISTER_LINKS = new Map(
  FEST_SEGMENTS.filter((s) => Boolean(s.preRegisterLink?.trim())).map((s) => [
    s.id,
    s.preRegisterLink!.trim(),
  ])
);

/**
 * Fingerprints of the old placeholder copy for the 6 flagship segments before
 * their official rules/syllabi/fees were announced. If a previously published
 * Supabase snapshot still holds that old placeholder text, normalizeContent
 * upgrades that segment cleanly while preserving any admin-set preRegisterLink.
 */
const LEGACY_SEGMENT_CHECKS: Record<string, (s: Segment) => boolean> = {
  'seg-debate-fest': (s) =>
    !s.format && s.date === 'December 26, 2026' && s.entryFee === 'Tickify Pass',
  'seg-physics-auction': (s) =>
    s.gotTitle === 'The Auction of Wonders' || s.title === 'Team Physics Auction',
  'seg-team-quiz': (s) =>
    s.title === 'Team Quiz' || s.gotTitle === 'The Council of Quick Minds',
  'seg-physics-olympiad': (s) =>
    s.gotTitle === 'The Trial of Cosmic Reason' || s.teamSize === 'Solo / Duo',
  'seg-english-olympiad': (s) =>
    s.gotTitle === 'The Muses’ Written Trial' || s.entryFee === 'Tickify Pass',
  'seg-macro-photography': (s) =>
    s.gotTitle === 'The Art of the Lens' || s.title === 'Macro Photography Contest',
};

/** Official per-segment registration fees announced by the committee. */
const OFFICIAL_ENTRY_FEES: Record<string, string> = {
  'seg-debate-fest': '1260 TK',
  'seg-physics-auction': '900 TK',
  'seg-team-quiz': '900 TK',
  'seg-physics-olympiad': '300 TK',
  'seg-english-olympiad': '300 TK',
  'seg-macro-photography': '300 TK',
  'seg-rubiks-cube': '300 TK',
};

/** Fee values that mean "not announced yet" (or the old ৳ spelling) — only
 *  these are upgraded, so a fee the committee set by hand always survives. */
const PLACEHOLDER_ENTRY_FEES = new Set(['', 'tba', 'tbd', 'will be announced soon', '300৳']);

const segmentOrderIndex = (id: string): number => {
  const index = FACTORY_SEGMENT_ORDER.indexOf(id);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};

/** Keep counts in editable copy aligned after any number of publishes. */
const syncSegmentCountInText = (text: string, count: number): string => {
  if (!text) return text;
  // Use digits so counts of any size can be updated again on the next publish.
  return text.replace(
    /\b(?:\d+|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?)(\s+(?:national\s+|competition\s+|competitive\s+)?(?:segments?|trials?|tourneys?))\b/gi,
    (_match, suffix: string) => `${count}${suffix}`
  );
};

// Match the original club placeholder and the stable council ID. A committee
// member may have reordered, renamed or removed people since the last publish.
const PORTRAIT_SLOTS = [
  { houseId: 'ccpac', slot: 'president', councilId: 'council-10' },
  { houseId: 'muses', slot: 'president', councilId: 'council-12' },
  { houseId: 'muses', slot: 'member-1', councilId: 'council-13' },
  { houseId: 'muses', slot: 'member-2', councilId: 'council-5' },
  { houseId: 'ccds', slot: 'member-1', councilId: 'council-8' },
  { houseId: 'ccpac', slot: 'member-3', councilId: 'council-14' },
];

function backfillHousePortraits(doc: SiteContent) {
  const migrated = new Set(doc.migratedPortraitIds ?? []);
  if (doc.rajarshiPortraitMigrationDone) migrated.add('council-10');
  delete doc.rajarshiPortraitMigrationDone;

  for (const { houseId, slot, councilId } of PORTRAIT_SLOTS) {
    const original = SMALL_COUNCIL.find(m => m.id === councilId);
    if (!original?.image) continue;
    const house = doc.houseDetails?.[houseId];
    const keeper = slot === 'president'
      ? house?.president
      : house?.coreMembers?.find(m => m.name?.trim() === original.name);
    const organizer = doc.smallCouncil?.find(m => m.id === councilId);
    const placeholder = `/images/houses/${houseId}/${slot}.webp`;

    for (const profile of [keeper, organizer]) {
      if (profile?.name?.trim() !== original.name) continue;
      const src = profile.image?.trim();
      // Fill blanks once so later removals and custom portraits stick.
      if (src === placeholder || (!src && !migrated.has(councilId))) {
        profile.image = original.image;
      }
    }
    migrated.add(councilId);
  }
  doc.migratedPortraitIds = [...migrated];
}

/**
 * Makes any stored content snapshot safe to render — run on cached content,
 * freshly fetched published content and before publishing:
 *
 *   • every segment carries a valid, editable segment group (older snapshots
 *     predate that field);
 *   • any segment still holding old placeholder copy is upgraded to the
 *     official rules/syllabus while preserving custom preRegisterLink edits;
 *   • any segment with an official built-in pre-registration link gets it
 *     filled in if the stored snapshot left it blank;
 *   • a snapshot published before the online-segment rewrite has the retired
 *     trials swapped for the new ones, and its invented schedule times reset
 *     to "TBA" until the committee announces the real order;
 *   • stale hardcoded segment counts (e.g. 15/16/19) in SEO, hero copy, FAQs,
 *     realm map blurbs, and council quotes stay synced to the real segment count;
 *   • never invents anything on later loads, so committee edits (including
 *     deletions) always stick.
 */
export function normalizeContent(doc: SiteContent): SiteContent {
  const out = structuredClone(doc);
  // Older published documents stored sponsors as plain strings. Upgrade them
  // in place so the page and admin can use optional logo and official URL fields.
  out.sponsorTiers = (out.sponsorTiers ?? []).map((tier) => ({
    ...tier,
    brands: (Array.isArray(tier.brands) ? tier.brands : []).map((brand) =>
      typeof brand === 'string' ? { name: brand } : brand
    ).filter((brand) => Boolean(brand?.name?.trim())),
  }));
  // Existing published snapshots replace tier arrays wholesale, so backfill
  // the Platinum sponsor logos and links into older saved content once.
  if (!out.sponsorBrandsMigrationDone) {
    const platinum = out.sponsorTiers.find((tier) => tier.id === 'tier-platinum');
    const factoryPlatinum = SPONSOR_TIERS.find((tier) => tier.id === 'tier-platinum');
    if (platinum && factoryPlatinum) {
      platinum.brands ??= [];
      for (const factoryBrand of factoryPlatinum.brands ?? []) {
        const existing = platinum.brands.find(
          (brand) => brand.name.trim().toLowerCase() === factoryBrand.name.trim().toLowerCase()
        );
        if (existing) {
          existing.url = existing.url?.trim() ? existing.url : factoryBrand.url;
          existing.logo = existing.logo?.trim() ? existing.logo : factoryBrand.logo;
        } else {
          platinum.brands.push(structuredClone(factoryBrand));
        }
      }
    }
    out.sponsorBrandsMigrationDone = true;
  }
  if (!out.platinumSponsorOrderMigrationDone) {
    const platinum = out.sponsorTiers.find((tier) => tier.id === 'tier-platinum');
    const factoryPlatinum = SPONSOR_TIERS.find((tier) => tier.id === 'tier-platinum');
    if (platinum && factoryPlatinum) {
      const preferredNames = (factoryPlatinum.brands ?? []).map((brand) => brand.name.toLowerCase());
      platinum.brands = [...(platinum.brands ?? [])].sort((a, b) => {
        const aRank = preferredNames.indexOf(a.name.trim().toLowerCase());
        const bRank = preferredNames.indexOf(b.name.trim().toLowerCase());
        return (aRank < 0 ? Number.MAX_SAFE_INTEGER : aRank) -
          (bRank < 0 ? Number.MAX_SAFE_INTEGER : bRank);
      });
    }
    out.platinumSponsorOrderMigrationDone = true;
  }
  if (!out.jamunaGoldSponsorMigrationDone) {
    const gold = out.sponsorTiers.find((tier) => tier.id === 'tier-gold');
    const factoryGold = SPONSOR_TIERS.find((tier) => tier.id === 'tier-gold');
    if (gold && factoryGold) {
      gold.brands ??= [];
      for (const factoryBrand of factoryGold.brands ?? []) {
        const existing = gold.brands.find(
          (brand) => brand.name.trim().toLowerCase() === factoryBrand.name.trim().toLowerCase()
        );
        if (existing) {
          existing.url = existing.url?.trim() ? existing.url : factoryBrand.url;
          existing.logo = existing.logo?.trim() ? existing.logo : factoryBrand.logo;
          existing.showName ??= factoryBrand.showName;
          existing.logoBackground ??= factoryBrand.logoBackground;
          existing.logoSize ??= factoryBrand.logoSize;
          existing.cardStyle ??= factoryBrand.cardStyle;
        } else {
          gold.brands.push(structuredClone(factoryBrand));
        }
      }
    }
    out.jamunaGoldSponsorMigrationDone = true;
  }
  // The standalone Registration Fee table was retired — fees now live on each
  // segment (its details modal) and in the Solo Packages banner. Drop the
  // retired field from older published snapshots so it never lingers.
  delete (out as SiteContent & { registrationFees?: unknown }).registrationFees;
  if (!Array.isArray(out.soloPackages)) out.soloPackages = structuredClone(DEFAULT_SOLO_PACKAGES);
  if (!Array.isArray(out.adjudicators)) out.adjudicators = structuredClone(DEFAULT_ADJUDICATORS);
  // Remove the empty placeholder cards shipped in older versions, while
  // preserving every partially or fully filled profile and intentional deletions.
  out.adjudicators = out.adjudicators.filter((member) =>
    member.name?.trim() || member.institution?.trim() || member.image?.trim() ||
    member.achievements?.some((achievement) => achievement.trim())
  );
  // Existing published snapshots replace the adjudicator array wholesale, so
  // backfill the expanded core roster into older saved content once. Profiles
  // already present keep their published values (admin edits win); only
  // missing factory profiles are appended, in factory order. The marker then
  // persists with the next publish, so later deletions are respected.
  if (!out.adjudicatorRosterMigrationDone) {
    const knownIds = new Set(out.adjudicators.map((member) => member?.id));
    for (const factoryMember of DEFAULT_ADJUDICATORS) {
      if (!knownIds.has(factoryMember.id)) {
        out.adjudicators.push(structuredClone(factoryMember));
      }
    }
    out.adjudicatorRosterMigrationDone = true;
  }
  // Same one-time backfill for adjudicators added after the roster above was
  // published (currently Protik Talukder): snapshots that already carry the
  // first marker still lack the later profiles, so they are appended by ID
  // under this second marker, leaving admin edits and deletions untouched.
  if (!out.adjudicatorRosterV2MigrationDone) {
    const knownIds = new Set(out.adjudicators.map((member) => member?.id));
    for (const factoryMember of DEFAULT_ADJUDICATORS) {
      if (!knownIds.has(factoryMember.id)) {
        out.adjudicators.push(structuredClone(factoryMember));
      }
    }
    out.adjudicatorRosterV2MigrationDone = true;
  }
  // Ishrak Ahmed Khan was added at the head of the roster, so his one-time
  // backfill must also place him first: unshift him when missing, or move
  // him to the front when an earlier backfill appended him at the end. Any
  // other missing factory profiles are appended as usual. Once the marker
  // persists with a publish, admin reordering and deletions are respected.
  if (!out.adjudicatorRosterV3MigrationDone) {
    const headId = DEFAULT_ADJUDICATORS[0]?.id;
    const headIndex = out.adjudicators.findIndex((member) => member?.id === headId);
    if (headIndex === -1) {
      const headFactory = DEFAULT_ADJUDICATORS.find((member) => member.id === headId);
      if (headFactory) out.adjudicators.unshift(structuredClone(headFactory));
    } else if (headIndex > 0) {
      const [head] = out.adjudicators.splice(headIndex, 1);
      out.adjudicators.unshift(head);
    }
    const knownIds = new Set(out.adjudicators.map((member) => member?.id));
    for (const factoryMember of DEFAULT_ADJUDICATORS) {
      if (!knownIds.has(factoryMember.id)) {
        out.adjudicators.push(structuredClone(factoryMember));
      }
    }
    out.adjudicatorRosterV3MigrationDone = true;
  }
  out.adjudicators = out.adjudicators.map(member => member.id === 'adjudicator-1' && member.name.trim() === 'ZH Masud' && !member.image?.trim() ? { ...member, image: '/images/adjudicators/zh-masud.webp' } : member);
  if (typeof out.adjudicatorsEnabled !== 'boolean') out.adjudicatorsEnabled = true;
  // Special Guests were introduced after launch — older snapshots receive the
  // placeholder pair once, fully blank entries are dropped, and a committee
  // that removed every guest keeps the section hidden.
  if (!Array.isArray(out.specialGuests)) out.specialGuests = structuredClone(DEFAULT_SPECIAL_GUESTS);
  out.specialGuests = out.specialGuests.filter(
    (guest) => guest && typeof guest === 'object' &&
      (guest.name?.trim() || guest.title?.trim() || guest.institution?.trim() || guest.image?.trim())
  );
  out.meta.registrationOpen = Boolean(out.meta.registrationOpen);
  if (/^(?:BDT\s*)?(?:150,?000|1,50,000|150\s*K)\s*\+?\s*(?:BDT)?$/i.test(out.meta.totalPrizePool?.trim())) {
    out.meta.totalPrizePool = FEST_METADATA.totalPrizePool;
  }

  // Q&A settings introduced after the first launch — fill any gap so the
  // page, navbar and admin console always have something valid to render.
  out.qna = { ...DEFAULT_QNA_SETTINGS, ...(out.qna ?? {}) };
  out.qna.enabled = Boolean(out.qna.enabled);
  // Copy upgrades: snapshots published before the form was simplified keep
  // the old explanatory paragraph unless we migrate it here.
  const LEGACY_QNA_INTROS = [
    'No account needed — write your question below. The core organising committee reads every raven and publishes the answer on this page.',
    'Write your question below. The core organising committee reads every raven and publishes the answer on this page.',
  ];
  if (LEGACY_QNA_INTROS.includes(out.qna.formIntro)) {
    out.qna.formIntro = DEFAULT_QNA_SETTINGS.formIntro;
  }
  if (/Leave an email only if you would also like a direct reply/i.test(out.qna.responseNote)) {
    out.qna.responseNote = DEFAULT_QNA_SETTINGS.responseNote;
  }
  // Retired Q&A fields from earlier snapshots — the form no longer has
  // categories or an email/privacy note.
  const legacyQna = out.qna as typeof out.qna & { privacyNote?: string; categories?: string[] };
  delete legacyQna.privacyNote;
  delete legacyQna.categories;
  // The Q&A banner was swapped for the small-council hall still.
  if (out.pageHeroes?.qna?.image === '/images/small-council-chamber.webp') {
    out.pageHeroes.qna.image = '/images/qna-hall.webp';
  }
  if (!Array.isArray(out.realmNodes)) out.realmNodes = structuredClone(REALM_NODES);
  out.realmNodes = out.realmNodes.filter((node) => REALM_NODES.some((entry) => entry.page === node.page));
  for (const node of REALM_NODES) {
    if (!out.realmNodes.some((n) => n.page === node.page)) {
      out.realmNodes = [...out.realmNodes, structuredClone(node)];
    }
  }

  const HOUSE_ID_MIGRATIONS: Record<string, string> = {
    'house-arcanum': 'ccpac',
    'house-melodia': 'muses',
    'house-veritas': 'ccds',
    'house-valorous': 'ccps',
  };

  const FACTORY_HOUSES_BY_ID = new Map(FOUR_HOUSES.map((h) => [h.id, h]));

  if (Array.isArray(out.houses)) {
    out.houses = out.houses.map((h) => {
      const nextId = HOUSE_ID_MIGRATIONS[h.id] ?? h.id;
      const factoryHouse = FACTORY_HOUSES_BY_ID.get(nextId);
      const mergedLinks = {
        facebook: h.links?.facebook?.trim() || factoryHouse?.links?.facebook || '',
        instagram: h.links?.instagram?.trim() || factoryHouse?.links?.instagram || '',
        website: h.links?.website?.trim() || factoryHouse?.links?.website || '',
      };
      return {
        ...h,
        id: nextId,
        links: mergedLinks,
      };
    });
  }

  if (Array.isArray(out.segments)) {
    out.segments = out.segments.map((s) => {
      const nextHouseId = HOUSE_ID_MIGRATIONS[s.houseId] ?? s.houseId;
      return { ...s, houseId: nextHouseId };
    });
  }

  if (out.houseDetails) {
    Object.entries(HOUSE_ID_MIGRATIONS).forEach(([oldId, newId]) => {
      if (out.houseDetails[oldId] && !out.houseDetails[newId]) {
        out.houseDetails[newId] = out.houseDetails[oldId];
      }
    });
  }

  backfillHousePortraits(out);

  const needsSegmentRewrite = out.segments.some((s) => RETIRED_SEGMENT_IDS.has(s.id));

  out.segments = out.segments
    .filter((s) => !RETIRED_SEGMENT_IDS.has(s.id))
    .map((s) => {
      const existingLink =
        typeof s.preRegisterLink === 'string' && s.preRegisterLink.trim().length > 0
          ? s.preRegisterLink
          : '';
      const defaultLink = FACTORY_PRE_REGISTER_LINKS.get(s.id) ?? '';
      const isLegacy = LEGACY_SEGMENT_CHECKS[s.id]?.(s) ?? false;
      const factorySeg = isLegacy ? FACTORY_SEGMENTS_BY_ID.get(s.id) : undefined;
      const base = factorySeg ? structuredClone(factorySeg) : s;
      const group = resolveSegmentGroup(base);
      const venue =
        group === 'online' && base.venue?.trim() === 'Chittagong College'
          ? 'Online Submission'
          : base.venue;
      // Fill in the announced registration fee wherever the snapshot still
      // holds a placeholder ("Will be announced soon", "TBA", "300৳", blank).
      const officialFee = OFFICIAL_ENTRY_FEES[base.id];
      const entryFee =
        officialFee && PLACEHOLDER_ENTRY_FEES.has((base.entryFee ?? '').trim().toLowerCase())
          ? officialFee
          : base.entryFee;

      return {
        ...base,
        segmentGroup: group,
        venue,
        entryFee,
        preRegisterLink: existingLink || defaultLink,
      };
    });

  if (needsSegmentRewrite) {
    const existing = new Set(out.segments.map((s) => s.id));
    out.segments.push(
      ...FEST_SEGMENTS.filter((s) => s.segmentGroup === 'online' && !existing.has(s.id)).map((s) => structuredClone(s))
    );
    out.segments.sort((a, b) => segmentOrderIndex(a.id) - segmentOrderIndex(b.id));

    out.schedule = out.schedule.map((day) => ({
      ...day,
      events: day.events.map((evt) => ({ ...evt, time: 'TBA' })),
    }));
  }

  // Upgrade older published arrays once. The marker is saved on publish so
  // later admin deletions and group changes are never undone.
  if (!out.cubeAndColourMigrationDone) {
    out.segments = out.segments.map((segment) => {
      if (segment.id !== 'seg-colour-hunt') return segment;
      const oldDescription = 'A chromatic scavenger chase — participants hunt and photograph every colour of the spectrum hidden across the grounds. The most complete palette claims glory.';
      const factoryColour = FACTORY_SEGMENTS_BY_ID.get('seg-colour-hunt')!;
      const isOldCopy = segment.description === oldDescription;
      return {
        ...segment,
        segmentGroup: 'online',
        venue: segment.venue === 'Chittagong College' ? 'Online Submission' : segment.venue,
        ...(isOldCopy ? { description: factoryColour.description } : {}),
        ...(JSON.stringify(segment.rules) === JSON.stringify([
          'A list of target colours is released at the start of the window.',
          'Each colour must be photographed on-spot within the campus.',
          'Points per unique colour; speed breaks ties.',
        ]) ? { rules: factoryColour.rules } : {}),
        ...(JSON.stringify(segment.judgingCriteria) === JSON.stringify(['Colour Completeness (60%)', 'Speed (40%)'])
          ? { judgingCriteria: factoryColour.judgingCriteria } : {}),
      };
    });
    if (!out.segments.some((segment) => segment.id === 'seg-rubiks-cube')) {
      const cube = FACTORY_SEGMENTS_BY_ID.get('seg-rubiks-cube');
      if (cube) out.segments.push(structuredClone(cube));
    }
    out.cubeAndColourMigrationDone = true;
  }

  // Add chess once to existing published snapshots without reviving it after
  // an administrator later deletes it or overwriting an existing chess entry.
  if (!out.chessMigrationDone) {
    const hasChess = out.segments.some(segment => segment.id === 'seg-chess' || /\bchess\b/i.test(segment.title));
    if (!hasChess) {
      const chess = FACTORY_SEGMENTS_BY_ID.get('seg-chess');
      if (chess) out.segments.push(structuredClone(chess));
    }
    out.chessMigrationDone = true;
  }

  // Replace the old online roster once. Keep the Chess Tournament and all
  // on-ground segments; later admin edits are preserved by the marker.
  if (!out.onlineRosterMigrationDone) {
    const factoryOnline = FEST_SEGMENTS.filter(segment => segment.segmentGroup === 'online');
    const onlineIds = new Set(factoryOnline.map(segment => segment.id));
    // Chess now ships online, but an older snapshot may still hold it as a
    // solo trial with committee edits — keep it for the chess move below.
    const ground = out.segments.filter(segment => resolveSegmentGroup(segment) !== 'online' && (!onlineIds.has(segment.id) || segment.id === 'seg-chess'));
    const updatedGround = ground.map(segment =>
      ['seg-physics-olympiad', 'seg-english-olympiad', 'seg-macro-photography', 'seg-rubiks-cube'].includes(segment.id)
        ? { ...segment, entryFee: '300 TK' }
        : segment
    );
    const keptIds = new Set(updatedGround.map(segment => segment.id));
    out.segments = [...updatedGround, ...factoryOnline.filter(segment => !keptIds.has(segment.id)).map(segment => structuredClone(segment))];
    out.onlineRosterMigrationDone = true;
  }

  // Move the Chess Tournament under the Online Segments banner once, taking
  // the place of the old "Chess" placeholder. Committee edits to the
  // tournament survive the move; afterwards, later group changes and
  // deletions are never undone.
  if (!out.chessOnlineMigrationDone) {
    out.segments = out.segments.filter(segment => segment.id !== 'seg-online-chess');
    const chessIndex = out.segments.findIndex(segment => segment.id === 'seg-chess');
    let chess: Segment | undefined;
    if (chessIndex >= 0) {
      const existing = out.segments.splice(chessIndex, 1)[0];
      const fillTba = (value: string | undefined, fallback: string): string =>
        !value?.trim() || /^tba$|^tbd$/i.test(value.trim()) ? fallback : value;
      chess = {
        ...existing,
        segmentGroup: 'online',
        venue: fillTba(existing.venue, 'Online'),
        date: fillTba(existing.date, 'December 26, 2026'),
        time: fillTba(existing.time, 'TBD'),
        entryFee: fillTba(existing.entryFee, '50 TK'),
        tags: (existing.tags ?? []).map(tag => (/^solo$/i.test(tag.trim()) ? 'Online' : tag)),
      };
    } else if (!out.segments.some(segment => /\bchess\b/i.test(segment.title))) {
      const factoryChess = FACTORY_SEGMENTS_BY_ID.get('seg-chess');
      if (factoryChess) chess = structuredClone(factoryChess);
    }
    if (chess) {
      // Same running order as the factory roster: right after Colour Hunt.
      const anchorIndex = out.segments.findIndex(segment => segment.id === 'seg-colour-hunt');
      out.segments.splice(anchorIndex >= 0 ? anchorIndex + 1 : out.segments.length, 0, chess);
    }
    out.chessOnlineMigrationDone = true;
  }

  // Upgrade only the untouched placeholder fields; preserve later edits and deletions.
  if (!out.fiveMinuteProfessorRulesMigrationDone) {
    const factory = FEST_SEGMENTS.find(s => s.id === 'seg-five-minute-professor');
    if (factory) out.segments = out.segments.map(segment => {
      if (segment.id !== factory.id) return segment;
      return {
        ...segment,
        houseId: segment.houseId?.trim() ? segment.houseId : factory.houseId,
        description: !segment.description?.trim() || segment.description.trim() === 'Details to be announced.' ? factory.description : segment.description,
        venue: !segment.venue?.trim() || segment.venue.trim() === 'Online Submission' ? factory.venue : segment.venue,
        duration: segment.duration?.trim() ? segment.duration : factory.duration,
        rules: segment.rules?.length ? segment.rules : [...factory.rules],
      };
    });
    out.fiveMinuteProfessorRulesMigrationDone = true;
  }

  // Fill Colour Hunt's previously unannounced fields once, without undoing edits.
  if (!out.colourHuntRulesMigrationDone) {
    const factory = FEST_SEGMENTS.find(s => s.id === 'seg-colour-hunt');
    if (factory) out.segments = out.segments.map(segment => {
      if (segment.id !== factory.id) return segment;
      return {
        ...segment,
        houseId: segment.houseId?.trim() ? segment.houseId : factory.houseId,
        description: !segment.description?.trim() || segment.description.trim() === 'Details to be announced.' ? factory.description : segment.description,
        rules: segment.rules?.length ? segment.rules : [...factory.rules],
        detailSections: segment.detailSections?.length ? segment.detailSections : structuredClone(factory.detailSections),
        judgingCriteria: segment.judgingCriteria?.length ? segment.judgingCriteria : [...factory.judgingCriteria],
      };
    });
    out.colourHuntRulesMigrationDone = true;
  }

  // Fill the announced rules for the online writing & speaking trials once.
  // Only untouched placeholders are upgraded, so committee edits always win.
  if (!out.onlineWritingRulesMigrationDone) {
    const isPlaceholder = (text?: string) =>
      !text?.trim() || text.trim() === 'Details to be announced.' || /^tba?d?$/i.test(text.trim());
    out.segments = out.segments.map(segment => {
      const factory = FACTORY_SEGMENTS_BY_ID.get(segment.id);
      if (!factory) return segment;
      if (
        ![
          'seg-science-fiction-writing',
          'seg-where-words-bloom',
          'seg-canvas-of-tales',
          'seg-rewrite-the-history',
          'seg-flip-the-script',
        ].includes(segment.id)
      ) {
        return segment;
      }
      return {
        ...segment,
        description: isPlaceholder(segment.description) ? factory.description : segment.description,
        rules: segment.rules?.length ? segment.rules : [...factory.rules],
        judgingCriteria: segment.judgingCriteria?.length
          ? segment.judgingCriteria
          : [...factory.judgingCriteria],
        detailSections: segment.detailSections?.length
          ? segment.detailSections
          : structuredClone(factory.detailSections),
        duration: segment.duration?.trim() ? segment.duration : factory.duration,
      };
    });
    out.onlineWritingRulesMigrationDone = true;
  }

  // A snapshot published before a segment existed simply does not contain it,
  // so the per-segment backfills above would silently skip it. Append any
  // missing online trials from the factory roster so newly announced
  // rulebooks reach older snapshots too. Deletions are still respected for
  // segments that exist in the snapshot (they are only checked for absence).
  if (!out.onlineWritingRulesMigrationDone || !out.albumCoverRulesMigrationDone) {
    const presentIds = new Set(out.segments.map(segment => segment.id));
    const missingOnline = FEST_SEGMENTS.filter(
      segment => segment.segmentGroup === 'online' && !presentIds.has(segment.id)
    );
    if (missingOnline.length > 0) {
      out.segments.push(...missingOnline.map(segment => structuredClone(segment)));
      out.segments.sort((a, b) => segmentOrderIndex(a.id) - segmentOrderIndex(b.id));
    }
  }

  // Fill the announced Album Cover rules once. Untouched placeholders are
  // upgraded; any committee edit already in the snapshot always wins.
  if (!out.albumCoverRulesMigrationDone) {
    const factory = FACTORY_SEGMENTS_BY_ID.get('seg-album-cover');
    if (factory) {
      out.segments = out.segments.map(segment => {
        if (segment.id !== factory.id) return segment;
        const isPlaceholder = (text?: string) =>
          !text?.trim() || text.trim() === 'Details to be announced.' || /^tba?d?$/i.test(text.trim());
        return {
          ...segment,
          description: isPlaceholder(segment.description) ? factory.description : segment.description,
          rules: segment.rules?.length ? segment.rules : [...factory.rules],
          judgingCriteria: segment.judgingCriteria?.length
            ? segment.judgingCriteria
            : [...factory.judgingCriteria],
        };
      });
    }
    out.albumCoverRulesMigrationDone = true;
  }

  // Name the real club behind every online trial once. A snapshot published
  // before the hosts were announced carries blank houseIds, which used to
  // render as "Organizing Committee"; fill only those, so a committee host
  // edit already in the snapshot always wins. Trials missing from an older
  // snapshot entirely are added too.
  if (!out.onlineHostMigrationDone) {
    const hasSegment = (id: string) => out.segments.some((segment) => segment.id === id);
    const missing = FEST_SEGMENTS.filter(
      (segment) => Boolean(ONLINE_HOST_BY_ID[segment.id]) && !hasSegment(segment.id)
    );
    if (missing.length > 0) {
      out.segments.push(...missing.map((segment) => structuredClone(segment)));
      out.segments.sort((a, b) => segmentOrderIndex(a.id) - segmentOrderIndex(b.id));
    }
    out.segments = out.segments.map((segment) => {
      const host = ONLINE_HOST_BY_ID[segment.id];
      const hasHost = Boolean(segment.houseId?.trim());
      return host && !hasHost ? { ...segment, houseId: host } : segment;
    });
    out.onlineHostMigrationDone = true;
  }

  // Move the festival to 26–27 December once. Any snapshot published while the
  // old dates were live still carries 25/26 December in the festival metadata,
  // every segment, and both schedule days, so rewrite those old values — a
  // date the committee has already changed by hand is left alone.
  if (!out.festDatesMigrationDone) {
    // One pass over the text: every distinct old date token is shifted once, so
    // a range moves as a unit and nothing is moved twice.
    const OLD_DATE = /December 25–26|December 25-26|\b25–26\b|\b25-26\b|December 25|December 26|Dec 25|\b25 December\b|\b26 December\b/g;
    const SHIFT: Record<string, string> = {
      'December 25–26': 'December 26–27',
      'December 25-26': 'December 26-27',
      '25–26': '26–27',
      '25-26': '26-27',
      'December 25': 'December 26',
      'December 26': 'December 27',
      'Dec 25': 'Dec 26',
      '25 December': '26 December',
      '26 December': '27 December',
    };
    // The weekdays move with the dates: 25 Dec 2026 was a Friday.
    const OLD_WEEKDAY = /\bFriday\b|\bSaturday\b/g;
    const WEEKDAY_SHIFT: Record<string, string> = { Friday: 'Saturday', Saturday: 'Sunday' };
    const shift = (value: string | undefined): string | undefined =>
      value
        ? value
            .replace(OLD_DATE, (match) => SHIFT[match])
            .replace(OLD_WEEKDAY, (match) => WEEKDAY_SHIFT[match])
        : value;
    out.meta.dates = shift(out.meta.dates) ?? out.meta.dates;
    if (out.meta.countdownTarget?.startsWith('2026-12-25')) {
      out.meta.countdownTarget = out.meta.countdownTarget.replace('2026-12-25', '2026-12-26');
    }
    out.segments = out.segments.map((segment) => {
      // A trial the committee has placed on a single day runs on that day.
      const planned = DAY_PLAN_BY_ID[segment.id];
      const date = planned ?? shift(segment.date);
      return date && date !== segment.date ? { ...segment, date } : segment;
    });
    out.schedule = out.schedule.map((day) => ({
      ...day,
      date: shift(day.date) ?? day.date,
    }));
    out.festDatesMigrationDone = true;
  }

  // Rebuild the schedule once to the announced day plan. A snapshot published
  // while the old programme was live still lists retired trials (Treasure
  // Hunt among them) on the fest page's days. Replace it with the factory
  // days, keeping the committee's own event list for any day it has edited.
  if (!out.scheduleRebuildMigrationDone) {
    out.schedule = FEST_SCHEDULE.map((factoryDay) => {
      const saved = out.schedule.find((day) => day.day === factoryDay.day);
      const savedEvents = saved?.events ?? [];
      // An edited day keeps its events; an untouched one is taken from factory.
      const isUntouched = savedEvents.every((event) =>
        factoryDay.events.some(
          (factoryEvent) =>
            factoryEvent.title === event.title ||
            /\((?:1\.5 Hours|Day 1|Final Rounds|On-Spot Session)\)|—/.test(event.title)
        )
      );
      if (saved && savedEvents.length > 0 && !isUntouched) {
        return { ...factoryDay, ...saved, events: savedEvents };
      }
      return structuredClone(factoryDay);
    });
    out.scheduleRebuildMigrationDone = true;
  }

  // Fill the announced running order — hours, the guest talk, the Qawwali
  // night, the cultural fest and the finals — into snapshots that were saved
  // while every slot still read "TBA". A day the committee has already given
  // real hours is left exactly as it is, and any extra day they added is
  // preserved. Segment hours are filled only where the stored value is still
  // a placeholder, so committee-entered times always win.
  if (!out.scheduleTimesAnnouncedMigrationDone) {
    // The countdown used to end at the old 9:00 AM placeholder. Move it to the
    // announced opening only if the committee has not set a target of its own.
    if (out.meta.countdownTarget === '2026-12-26T09:00:00') {
      out.meta.countdownTarget = FEST_METADATA.countdownTarget;
    }

    const announcedDays = FEST_SCHEDULE.map((factoryDay) => {
      const saved = out.schedule.find((day) => day.day === factoryDay.day);
      const hasAnnouncedTime = saved?.events?.some((event) => !isTimeTba(event.time)) ?? false;
      return saved && hasAnnouncedTime ? saved : structuredClone(factoryDay);
    });
    const extraDays = out.schedule.filter(
      (day) => !FEST_SCHEDULE.some((factoryDay) => factoryDay.day === day.day)
    );
    out.schedule = [...announcedDays, ...extraDays];

    out.segments = out.segments.map((segment) => {
      const factory = FACTORY_SEGMENTS_BY_ID.get(segment.id);
      if (!factory || isTimeTba(factory.time) || !isTimeTba(segment.time)) return segment;
      const runningOrder = factory.detailSections?.find((section) =>
        /running order/i.test(section.title)
      );
      const alreadyHasRunningOrder =
        segment.detailSections?.some((section) => /running order/i.test(section.title)) ?? false;
      return {
        ...segment,
        date: factory.date,
        time: factory.time,
        detailSections:
          runningOrder && !alreadyHasRunningOrder
            ? [...(segment.detailSections ?? []), structuredClone(runningOrder)]
            : segment.detailSections,
      };
    });
    out.scheduleTimesAnnouncedMigrationDone = true;
  }

  // Replace the retired 64-player knockout format with the announced
  // online/on-site format once. Any chess entry still carrying the old
  // bracket copy is rewritten; later committee edits are left alone.
  if (!out.chessFormatV2MigrationDone) {
    const factory = FACTORY_SEGMENTS_BY_ID.get('seg-chess');
    const OLD_FORMAT = /64 participants|60 matches|knockout|Semi-Final 1|Player 1 vs Player 3|crowned Chess Tournament Champion/i;
    if (factory) {
      out.segments = out.segments.map((segment) => {
        if (segment.id !== factory.id && !/\bchess\b/i.test(segment.title)) return segment;
        const sections = segment.detailSections ?? [];
        const rules = segment.rules ?? [];
        const stale =
          sections.length === 0 ||
          OLD_FORMAT.test(JSON.stringify(sections)) ||
          OLD_FORMAT.test(JSON.stringify(rules));
        if (!stale) return segment;
        return {
          ...segment,
          detailSections: structuredClone(factory.detailSections),
          rules: rules.filter((rule) => !OLD_FORMAT.test(rule)),
        };
      });
    }
    out.chessFormatV2MigrationDone = true;
  }

  // Fill the announced Movie Poster Design rules once. Only untouched
  // placeholders are upgraded, so committee edits always win.
  if (!out.moviePosterRulesMigrationDone) {
    const factory = FACTORY_SEGMENTS_BY_ID.get('seg-movie-poster-design');
    const isPlaceholder = (text?: string) =>
      !text?.trim() || text.trim() === 'Details to be announced.' || /^tba?d?$/i.test(text.trim());
    if (factory) {
      out.segments = out.segments.map((segment) => {
        if (segment.id !== factory.id) return segment;
        const tags = segment.tags ?? [];
        return {
          ...segment,
          description: isPlaceholder(segment.description) ? factory.description : segment.description,
          rules: segment.rules?.length ? segment.rules : [...factory.rules],
          tags: tags.length <= 1 && tags.every((tag) => /^online$/i.test(tag)) ? [...factory.tags] : tags,
        };
      });
    }
    out.moviePosterRulesMigrationDone = true;
  }

  // Fill the announced Defend the Character rulebook once. Only untouched
  // placeholders are upgraded, so committee edits always win.
  if (!out.defendCharacterRulesMigrationDone) {
    const factory = FACTORY_SEGMENTS_BY_ID.get('seg-defend-the-character');
    const isPlaceholder = (text?: string) =>
      !text?.trim() || text.trim() === 'Details to be announced.' || /^tba?d?$/i.test(text.trim());
    if (factory) {
      out.segments = out.segments.map((segment) => {
        if (segment.id !== factory.id) return segment;
        const tags = segment.tags ?? [];
        return {
          ...segment,
          description: isPlaceholder(segment.description) ? factory.description : segment.description,
          rules: segment.rules?.length ? segment.rules : [...factory.rules],
          detailSections: segment.detailSections?.length
            ? segment.detailSections
            : structuredClone(factory.detailSections),
          judgingCriteria: segment.judgingCriteria?.length
            ? segment.judgingCriteria
            : [...factory.judgingCriteria],
          tags: tags.length <= 1 && tags.every((tag) => /^online$/i.test(tag)) ? [...factory.tags] : tags,
        };
      });
    }
    out.defendCharacterRulesMigrationDone = true;
  }

  if (!out.aiPosterRulesMigrationDone) {
    const factory = FACTORY_SEGMENTS_BY_ID.get('seg-ai-poster-design');
    if (factory) {
      const isPlaceholder = (text?: string) =>
        !text?.trim() || /^(?:Details to be announced\.|TBA|TBD)$/i.test(text.trim());
      out.segments = out.segments.map((segment) => {
        if (segment.id !== factory.id) return segment;
        return {
          ...segment,
          gotTitle: isPlaceholder(segment.gotTitle) ? factory.gotTitle : segment.gotTitle,
          description: isPlaceholder(segment.description) ? factory.description : segment.description,
          rules: segment.rules?.length ? segment.rules : [...factory.rules],
          judgingCriteria: segment.judgingCriteria?.length ? segment.judgingCriteria : [...factory.judgingCriteria],
        };
      });
    }
    out.aiPosterRulesMigrationDone = true;
  }

  // The English Olympiad's guide ("Everything you need to know") now ships a
  // one-line explanation per topic plus the closing encouragement. Snapshots
  // published before it keep the bare topic list — upgrade each field once,
  // and only where the committee has not already edited it.
  if (!out.englishOlympiadGuideMigrationDone) {
    const factory = FACTORY_SEGMENTS_BY_ID.get('seg-english-olympiad');
    const OLD_GOTTITLE = 'A Clash of Words: The Battle for the Crown of English';
    const OLD_DESCRIPTION =
      'Representing House Targaryen, The Muses brings you the English Olympiad, a segment built to test the depth of your command over the language. From vocabulary and etymology to literary analysis and creative writing, it challenges participants across every dimension of English.';
    const OLD_DETAIL_SECTIONS = [
      { title: 'Syllabus — Segment A', items: ['Vocabulary', 'Etymology (Popular Greek and Latin words)', 'Mechanics (Mistake Identification)'] },
      { title: 'Syllabus — Segment B', items: ['Verbal Logic', 'Rhetorics', 'Re-arrangements'] },
      { title: 'Syllabus — Segment C', items: ['Critical Reading', 'Literary Analysis (19th and 20th Century)'] },
      { title: 'Syllabus — Segment D', items: ['Analytical / Creative Essay'] },
    ];
    const sameAs = (value: unknown, old: unknown) =>
      JSON.stringify(value ?? null) === JSON.stringify(old ?? null);
    if (factory) {
      out.segments = out.segments.map((segment) => {
        if (segment.id !== factory.id) return segment;
        return {
          ...segment,
          gotTitle:
            segment.gotTitle == null || segment.gotTitle === OLD_GOTTITLE
              ? factory.gotTitle
              : segment.gotTitle,
          description:
            segment.description == null || segment.description === OLD_DESCRIPTION
              ? factory.description
              : segment.description,
          detailSections:
            segment.detailSections == null || sameAs(segment.detailSections, OLD_DETAIL_SECTIONS)
              ? structuredClone(factory.detailSections)
              : segment.detailSections,
          rules:
            segment.rules == null || sameAs(segment.rules, [])
              ? [...factory.rules]
              : segment.rules,
        };
      });
    }
    out.englishOlympiadGuideMigrationDone = true;
  }

  // The Main Gate stopped hosting the retired Treasure Hunt; drop it from any
  // published campus-map listing while keeping the committee's other entries.
  out.campusLocations = (out.campusLocations ?? []).map((location) => {
    const kept = (location.eventsHosted ?? []).filter(
      (hosted) => !/treasure hunt/i.test(hosted)
    );
    return kept.length === (location.eventsHosted ?? []).length
      ? location
      : { ...location, eventsHosted: kept };
  });

  // Keep segment counts & factual copy aligned even on older Supabase snapshots
  const liveSegmentCount = out.segments.length;
  if (out.pageHeroes?.segments?.description) {
    out.pageHeroes.segments.description = syncSegmentCountInText(
      out.pageHeroes.segments.description,
      liveSegmentCount
    );
  }
  if (out.seo?.pages?.segments) {
    out.seo.pages.segments.title = syncSegmentCountInText(
      out.seo.pages.segments.title,
      liveSegmentCount
    );
    // Old factory SEO listed individual segments, which becomes incorrect when
    // an admin deletes one. Preserve custom descriptions, but retire that list.
    if (/^Browse all \d+ competition segments at Carnaval da Chittagong College:/i.test(out.seo.pages.segments.description)) {
      out.seo.pages.segments.description = 'Browse all competition segments and rulebooks at Carnaval da Chittagong College.';
    } else {
      out.seo.pages.segments.description = syncSegmentCountInText(out.seo.pages.segments.description, liveSegmentCount);
    }
    if (out.seo.pages.segments.keywords === PAGE_SEO_CONFIG.segments.keywords) {
      out.seo.pages.segments.keywords = 'CDCC Segments, Carnaval da Chittagong College competitions, rulebooks';
    }
  }
  if (out.seo?.pages?.home?.description) {
    out.seo.pages.home.description = syncSegmentCountInText(
      out.seo.pages.home.description,
      liveSegmentCount
    );
  }
  if (out.seo?.pages?.description?.description) {
    out.seo.pages.description.description = out.seo.pages.description.description.replace(
      /,\s*festival lore,\s*and FAQs/i,
      ', and festival lore'
    );
  }
  if (out.seo?.pages?.sponsorships?.description) {
    out.seo.pages.sponsorships.description = out.seo.pages.sponsorships.description.replace(
      /Title,\s*Platinum,\s*and Gold sponsorship tiers/i,
      'Title, Power, Platinum, Gold, and Co-Sponsor tiers'
    );
  }
  if (Array.isArray(out.realmNodes)) {
    out.realmNodes = out.realmNodes.map((node) =>
      node.page === 'segments'
        ? { ...node, blurb: syncSegmentCountInText(node.blurb, liveSegmentCount) }
        : node
    );
  }
  if (Array.isArray(out.faqs)) {
    out.faqs = out.faqs.map((faq) => ({
      ...faq,
      // Replace the old factory list (which may have a previously synced count)
      // with evergreen copy; custom FAQ answers remain editable.
      a: syncSegmentCountInText(
        /^The Carnaval hosts .+ segments across group, solo and online formats: National Debate Fest, Physics Auction, English Team Quiz/i.test(faq.a)
          ? 'Explore the Segments page for the current group, solo and online competitions.'
          : faq.a,
        liveSegmentCount
      ).replace(
        /the 'Official Ticketing Partner' link in the navigation/i,
        "'Register Now' in the navigation bar"
      ),
    }));
  }
  if (Array.isArray(out.smallCouncil)) {
    out.smallCouncil = out.smallCouncil.map((m) =>
      m.quote ? { ...m, quote: syncSegmentCountInText(m.quote, liveSegmentCount) } : m
    );
  }
  if (Array.isArray(out.houses)) {
    out.houses = out.houses.map((h) =>
      h.motto === 'Lannisters Always Pay Their debt'
        ? { ...h, motto: 'A Lannister Always Pays His Debts' }
        : h
    );
  }

  return out;
}

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Recursive merge: plain objects merge key-by-key; arrays, primitives and
 * nullish values from `override` replace the base wholesale. Used to layer
 * the published Supabase snapshot over the factory defaults.
 */
export function mergeDeep<T>(base: T, override: unknown): T {
  if (override === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return (override as T) ?? base;
  }
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    if (key in out) {
      out[key] = mergeDeep(out[key], override[key]);
    } else {
      out[key] = override[key];
    }
  }
  return out as T;
}

/** Maps theme color keys → CSS custom properties used by Tailwind v4. */
export const THEME_COLOR_CSS_VARS: Record<keyof ThemeColors, string> = {
  ink: '--color-ink',
  ink2: '--color-ink-2',
  ink3: '--color-ink-3',
  iron: '--color-iron',
  crimson: '--color-crimson',
  crimson2: '--color-crimson-2',
  gold: '--color-gold',
  gold2: '--color-gold-2',
  bone: '--color-bone',
};
