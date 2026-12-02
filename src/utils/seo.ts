import { PageType, ClubHouse, Segment } from '../types';
import type { SeoContent } from '../content/defaultContent';

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  image: string;
  imageAlt: string;
  breadcrumbName: string;
  ogType?: 'website' | 'article';
}

export const SITE_SEO_DEFAULTS = {
  siteName: 'Carnaval da Chittagong College',
  shortName: 'CDCC Fest 2026',
  siteUrl: 'https://carnavaldacc.site',
  defaultImage: '/images/hero-castle.webp',
  defaultImageAlt: 'Carnaval da Chittagong College — The Red Citadel under a winter sky',
  locale: 'en_US',
  alternateLocale: 'bn_BD',
  winterThemeColor: '#020a0b',
  goldThemeColor: '#0e0a04',
} as const;

export const PAGE_SEO_CONFIG: Record<PageType, PageSeoMeta> = {
  home: {
    path: '/',
    title: 'Carnaval da Chittagong College 2026 | National Winter Fest | CDCC',
    description:
      'Carnaval da Chittagong College (CDCC) — the grand national winter festival on December 25–26, 2026 at Chittagong College Heritage Campus. Compete across 18 segments in Debate, Physics, English, Photography & Culture hosted by the Four Great Houses (CCPAC, CCELLC, CCDS, CCPS) for a 150,000+ BDT prize pool.',
    keywords:
      'Carnaval da Chittagong College, CDCC, CDCC Fest 2026, Chittagong College Fest, Chittagong College Winter Fest, Chittagong College, CCPAC, CCELLC, The Muses, CCDS, CCPS, National Debate Fest, Physics Olympiad Bangladesh, English Olympiad, Photography Contest Chattogram, College Festival Bangladesh',
    image: '/images/iron-throne-hero.webp',
    imageAlt: 'The Iron Throne Room — Carnaval da Chittagong College 2026',
    breadcrumbName: 'Home',
  },
  qna: {
    path: '/qna',
    title: 'Q&A — Ask the Organisers | Carnaval da Chittagong College 2026',
    description:
      'Confused about registration, segments, venues or schedules? Ask the core organisers of Carnaval da Chittagong College — real answers from the Small Council, published for everyone.',
    keywords:
      'CDCC Q&A, Carnaval da Chittagong College Questions, Chittagong College Fest Help, CDCC Registration Help, Ask the Organisers, CDCC FAQ, Fest Queries Chattogram',
    image: '/images/small-council-chamber.webp',
    imageAlt: 'The Small Council chamber answering questions about Carnaval da Chittagong College',
    breadcrumbName: 'Questions & Answers',
  },
  description: {
    path: '/description',
    title: 'Fest Chronicle, Schedule & Campus Map | Carnaval da Chittagong College 2026',
    description:
      'Explore the official two-day event schedule (December 25–26, 2026), heritage campus venue map, and festival lore for Carnaval da Chittagong College at Chawkbazar, Chattogram.',
    keywords:
      'CDCC Schedule, Carnaval da Chittagong College Dates, Chittagong College Campus Map, December 25 26 2026 Fest, Chawkbazar Chittagong College Event, Parade Ground Chittagong College',
    image: '/images/hero-castle.webp',
    imageAlt: 'The Red Citadel of Chittagong College under a winter storm',
    breadcrumbName: 'The Citadel Chronicle',
  },
  clubs: {
    path: '/clubs',
    title:
      'Chittagong College Clubs — CCPAC, CCELLC (The Muses), CCDS & CCPS | Carnaval da Chittagong College',
    description:
      'Official page of the Four Great Clubs of Chittagong College hosting Carnaval da Chittagong College: Chittagong College Physics & Astronomy Club (CCPAC), Chittagong College English Language & Literature Club — The Muses (CCELLC), Chittagong College Debating Society (CCDS), and Chittagong College Photographic Society (CCPS). Explore club lore, achievements, leadership & events.',
    keywords:
      'Chittagong College Clubs, Chittagong College Physics and Astronomy Club, CCPAC, Chittagong College English Language and Literature Club, The Muses Chittagong College, CCELLC, Chittagong College Debating Society, CCDS, Chittagong College Photographic Society, CCPS, Chittagong College Student Organizations, Four Great Houses CDCC',
    image: '/images/four-houses-heraldry.webp',
    imageAlt: 'The Four Great Clubs of Chittagong College — CCPAC, CCELLC, CCDS & CCPS',
    breadcrumbName: 'The Four Great Houses (Clubs)',
  },
  segments: {
    path: '/segments',
    title: '18 Competition Segments & Rulebooks | Carnaval da Chittagong College 2026',
    description:
      'Browse all 18 competition segments at Carnaval da Chittagong College: National Debate Fest, Physics Auction, English Team Quiz, Treasure Hunt, Physics Olympiad, English Olympiad, Macro Photography, Colour Hunt, Scientific Article Writing, Why is it Debatable?, Explaining the Theory, Where Words Bloom, Canvas of Tales, Rewrite the History, Flip the Script, Defend the Character, Scrapbook and Academic Meme.',
    keywords:
      'CDCC Segments, National Debate Fest Chittagong College, Physics Auction, English Team Quiz, Physics Olympiad 2026, English Olympiad 2026, Macro Photography, Treasure Hunt, Colour Hunt, Scientific Article Writing, Academic Meme Contest',
    image: '/images/tour.webp',
    imageAlt: 'The Tournament Arenas of Carnaval da Chittagong College',
    breadcrumbName: 'The Tournament Arenas',
  },
  sponsorships: {
    path: '/sponsorships',
    title: 'Sponsorship Tiers & Brand Partnerships | Carnaval da Chittagong College 2026',
    description:
      'Partner with Carnaval da Chittagong College 2026. Explore Title, Power, Platinum, Gold, and Co-Sponsor tiers reaching 1,000+ on-campus participants from 25+ institutions and 1,000,000+ digital impressions.',
    keywords:
      'CDCC Sponsorship, Sponsor Chittagong College Fest, Event Sponsorship Bangladesh, College Festival Brand Partnership Chattogram, Iron Bank CDCC',
    image: '/images/college-winter-citadel.webp',
    imageAlt: 'The Iron Bank Vault — Sponsorships at Carnaval da Chittagong College',
    breadcrumbName: 'Sponsorships & Partners',
  },
  organizers: {
    path: '/organizers',
    title: 'The Small Council & Organizing Committee | Carnaval da Chittagong College 2026',
    description:
      'Meet the Small Council, Chief Patron Prof. Mohammad Mozahidul Islam Chowdhury (Principal, Chittagong College), club presidents, convenors, and the 120+ student volunteer corps behind Carnaval da Chittagong College.',
    keywords:
      'CDCC Organizers, Chittagong College Principal, Small Council CDCC, Carnaval da Chittagong College Committee, Chittagong College Student Leaders',
    image: '/images/small-council-chamber.webp',
    imageAlt: 'The Small Council Chamber — Organizers of Carnaval da Chittagong College',
    breadcrumbName: 'Organizers & Small Council',
  },
};

function setMetaByName(name: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setMetaByProperty(property: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(url: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function toAbsoluteUrl(pathOrUrl: string, siteUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteUrl}${normalizedPath}`;
}

export interface ApplySeoOptions {
  page: PageType;
  activeHouse?: ClubHouse | null;
  activeSegment?: Segment | null;
  goldTheme?: boolean;
  /** Live segment count so page titles/meta never show stale numbers. */
  segmentCount?: number;
  /** Editable SEO config from the content document. */
  seo: SeoContent;
}

export function applyPageSeo({
  page,
  activeHouse,
  activeSegment,
  goldTheme = false,
  segmentCount,
  seo,
}: ApplySeoOptions): void {
  if (typeof document === 'undefined') return;

  const pages = seo?.pages ?? PAGE_SEO_CONFIG;
  const defaults = seo?.defaults ?? SITE_SEO_DEFAULTS;
  const baseMeta = pages[page] ?? pages.home;
  let title = baseMeta.title;
  let description = baseMeta.description;
  let keywords = baseMeta.keywords;
  let image = baseMeta.image;
  let imageAlt = baseMeta.imageAlt;

  if (typeof segmentCount === 'number' && segmentCount > 0) {
    const syncCount = (s: string) =>
      s.replace(/\b\d+(\s+(?:competition\s+|competitive\s+)?segments?)\b/gi, `${segmentCount}$1`);
    title = syncCount(title);
    description = syncCount(description);
  }

  if (activeSegment) {
    const segLabel = activeSegment.gotTitle
      ? `${activeSegment.title} (${activeSegment.gotTitle})`
      : activeSegment.title;
    title = `${segLabel} — Rules & Details | CDCC 2026`;
    description = `${activeSegment.description} Category: ${activeSegment.category}. Format: ${activeSegment.teamSize}. Prize Pool: ${activeSegment.prizePool}. Date: ${activeSegment.date} at ${activeSegment.venue}.`;
    keywords = `${activeSegment.title}${activeSegment.gotTitle ? `, ${activeSegment.gotTitle}` : ''}, ${activeSegment.category}, ${activeSegment.tags.join(', ')}, ${baseMeta.keywords}`;
  } else if (activeHouse) {
    title = `${activeHouse.name} | CCPAC, CCELLC, CCDS & CCPS | Carnaval da Chittagong College`;
    description = `${activeHouse.name} (${activeHouse.houseName} — "${activeHouse.motto}"): ${activeHouse.lore} Explore all four Chittagong College clubs: Physics & Astronomy Club (CCPAC), English Language & Literature Club — The Muses (CCELLC), Debating Society (CCDS), and Photographic Society (CCPS).`;
    keywords = `${activeHouse.name}, ${activeHouse.shortName}, ${activeHouse.houseName}, ${activeHouse.motto}, ${baseMeta.keywords}`;
    image = activeHouse.logo || baseMeta.image;
    imageAlt = `${activeHouse.name} (${activeHouse.houseName}) official crest`;
  }

  const canonicalUrl = toAbsoluteUrl(baseMeta.path, defaults.siteUrl);
  const absoluteImageUrl = toAbsoluteUrl(image, defaults.siteUrl);
  const themeColor = goldTheme
    ? defaults.goldThemeColor
    : defaults.winterThemeColor;

  // Document title
  document.title = title;

  // Standard SEO meta tags
  setMetaByName('title', title);
  setMetaByName('description', description);
  setMetaByName('keywords', keywords);
  setMetaByName('theme-color', themeColor);

  // Canonical link
  setCanonicalLink(canonicalUrl);

  // Open Graph meta tags
  setMetaByProperty('og:type', baseMeta.ogType ?? 'website');
  setMetaByProperty('og:site_name', defaults.siteName);
  setMetaByProperty('og:locale', defaults.locale);
  setMetaByProperty('og:locale:alternate', defaults.alternateLocale);
  setMetaByProperty('og:url', canonicalUrl);
  setMetaByProperty('og:title', title);
  setMetaByProperty('og:description', description);
  setMetaByProperty('og:image', absoluteImageUrl);
  setMetaByProperty('og:image:secure_url', absoluteImageUrl);
  setMetaByProperty('og:image:alt', imageAlt);

  // Twitter / X Card meta tags
  setMetaByName('twitter:card', 'summary_large_image');
  setMetaByName('twitter:url', canonicalUrl);
  setMetaByName('twitter:title', title);
  setMetaByName('twitter:description', description);
  setMetaByName('twitter:image', absoluteImageUrl);
  setMetaByName('twitter:image:alt', imageAlt);

  // Dynamic BreadcrumbList + WebPage JSON-LD structured data for the current view
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: toAbsoluteUrl('/', defaults.siteUrl),
    },
  ];

  if (page !== 'home') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: baseMeta.breadcrumbName,
      item: canonicalUrl,
    });
  }

  const dynamicSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: {
          '@id': `${toAbsoluteUrl('/', defaults.siteUrl)}#website`,
        },
        about: {
          '@id': `${toAbsoluteUrl('/', defaults.siteUrl)}#event`,
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: absoluteImageUrl,
          caption: imageAlt,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
    ],
  };

  let scriptEl = document.head.querySelector<HTMLScriptElement>('#dynamic-seo-jsonld');
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'dynamic-seo-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(dynamicSchema);
}
