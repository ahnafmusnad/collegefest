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
import { resolveSegmentGroup } from '../utils/segments';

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
  tickifyLink: string;
  totalPrizePool: string;
  expectedFootfall: string;
  participatingInstitutions: string;
  /** ISO-ish datetime, e.g. "2026-12-25T09:00:00" */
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

/** Per-page header banners (Clubs, Segments, Sponsorships, Organizers). */
export type PageHeroesContent = Partial<Record<PageType, PageHeroContent>>;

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
}

export interface SiteContent {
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
  announcement: AnnouncementSettings;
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
      'Nineteen trials, three banners of contest. Choose your ground — group, solo or online — read the royal decrees, and register your name on Tickify.',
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
};

/** Fresh, deep-cloned factory defaults (safe to mutate). */
export function buildDefaultContent(): SiteContent {
  const defaults: SiteContent = {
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
    announcement: { show: false, text: '' },
  };
  return structuredClone(defaults);
}

/** Trials retired when the online segments were rewritten. Finding either one
 *  in a published snapshot means the document predates that rewrite. */
const RETIRED_SEGMENT_IDS = new Set(['seg-story-writing', 'seg-beyond-the-matrics']);

/** Factory order of segment IDs — the canonical running order. */
const FACTORY_SEGMENT_ORDER = FEST_SEGMENTS.map((s) => s.id);
const segmentOrderIndex = (id: string): number => {
  const index = FACTORY_SEGMENT_ORDER.indexOf(id);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};

/** The factory place records, keyed by id. */
const FACTORY_LOCATIONS = new Map(CAMPUS_LOCATIONS.map((loc) => [loc.id, loc]));

/** The blurbs shipped before places became place-only. A snapshot still
 *  carrying one of these has never been edited, so it gets the new wording. */
const RETIRED_LOCATION_COPY: Record<string, string> = {
  'loc-main-gate':
    'The grand entrance to the Chittagong College heritage campus, where banners fly and the realm’s warriors gather each morning.',
  'loc-admin-building':
    'The historic heart of the college, where the Principal’s office presides and dignitaries are received during ceremonies.',
  'loc-academic-building':
    'The venerable academic block where the Debate Fest, both Olympiads and the Team Quiz unfold in halls of rigorous intellect.',
  'loc-parade-ground':
    'The open grounds where the Citadel gathers — opening and closing ceremonies, the Team Physics Auction, and the coronation of champions.',
  'loc-parade-lane':
    'A scenic lane along the parade grounds, alive with colour and light — home to the Macro Photography Contest and Colour Hunt.',
};

/**
 * Makes any stored content snapshot safe to render — run on cached content,
 * freshly fetched published content and before publishing:
 *
 *   • every segment carries a valid, editable segment group (older snapshots
 *     predate that field);
 *   • a snapshot published before the online-segment rewrite has the retired
 *     trials swapped for the new ones, and its invented schedule times reset
 *     to "TBA" until the committee announces the real order;
 *   • schedule venues are dropped everywhere — they are not fixed yet, and
 *     they are not editable, so nothing should surface one;
 *   • campus places become pure place descriptions: the retired "events
 *     hosted here" lists go, and the factory blurbs (which named tournaments)
 *     are replaced with the place-only wording;
 *   • never invents anything on later loads, so committee edits (including
 *     deletions) always stick.
 */
export function normalizeContent(doc: SiteContent): SiteContent {
  const out = structuredClone(doc);
  const needsSegmentRewrite = out.segments.some((s) => RETIRED_SEGMENT_IDS.has(s.id));

  out.segments = out.segments
    .filter((s) => !RETIRED_SEGMENT_IDS.has(s.id))
    .map((s) => ({ ...s, segmentGroup: resolveSegmentGroup(s) }));

  // Venues are not fixed and no longer part of the schedule model.
  out.schedule = out.schedule.map((day) => ({
    ...day,
    events: day.events.map(({ time, title, type }) => ({ time, title, type })),
  }));

  // Places describe themselves only — no "hosted here" lists, no event names
  // in the blurb. Factory wording replaces the old tournament-naming text.
  out.campusLocations = out.campusLocations.map((loc) => {
    const factory = FACTORY_LOCATIONS.get(loc.id);
    const { eventsHosted: _retired, ...place } =
      loc as CampusLocation & { eventsHosted?: string[] };
    const blurbsToReplace = [
      RETIRED_LOCATION_COPY[loc.id],
      factory?.description,
    ].filter((text): text is string => Boolean(text));
    const neverEdited = blurbsToReplace.some(
      (text) => text.trim() === place.description.trim()
    );
    return {
      ...place,
      description:
        neverEdited && factory ? factory.description : place.description,
    };
  });

  if (needsSegmentRewrite) {
    const existing = new Set(out.segments.map((s) => s.id));
    out.segments.push(
      ...FEST_SEGMENTS.filter((s) => !existing.has(s.id)).map((s) => structuredClone(s))
    );
    out.segments.sort((a, b) => segmentOrderIndex(a.id) - segmentOrderIndex(b.id));

    out.schedule = out.schedule.map((day) => ({
      ...day,
      events: day.events.map((evt) => ({ ...evt, time: 'TBA' })),
    }));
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
