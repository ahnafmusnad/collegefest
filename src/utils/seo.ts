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
  defaultImage: '/images/social-share.jpg',
  defaultImageAlt: 'Carnaval da Chittagong College — The Red Citadel under a winter sky',
  locale: 'en_US',
  alternateLocale: '',
  winterThemeColor: '#020a0b',
  goldThemeColor: '#0e0a04',
} as const;

export const PAGE_SEO_CONFIG: Record<PageType, PageSeoMeta> = {
  home: {
    path: '/',
    title: 'Carnaval da Chittagong College 2026 | CDCC',
    description: 'Join Carnaval da Chittagong College on 26–27 December 2026 for competitions, culture and events at Chittagong College.',
    keywords:
      'Carnaval da Chittagong College, CDCC, CDCC Fest 2026, Chittagong College Fest, Chittagong College Winter Fest, Chittagong College, CCPAC, CCELLC, The Muses, CCDS, CCPS, National Debate Fest, Physics Olympiad Bangladesh, English Olympiad, Photography Contest Chattogram, College Festival Bangladesh',
    image: '/images/social-share.jpg',
    imageAlt: 'Carnaval da Chittagong College',
    breadcrumbName: 'Home',
  },
  qna: {
    path: '/qna',
    title: 'Questions & Answers | CDCC 2026',
    description: 'Ask the organisers about registration, competitions, venues and the festival schedule.',
    keywords:
      'CDCC Q&A, Carnaval da Chittagong College Questions, Chittagong College Fest Help, CDCC Registration Help, Ask the Organisers, CDCC FAQ, Fest Queries Chattogram',
    image: '/images/social-share.jpg',
    imageAlt: 'Carnaval da Chittagong College',
    breadcrumbName: 'Questions & Answers',
  },
  description: {
    path: '/description',
    title: 'Schedule & Campus | CDCC 2026',
    description: 'Explore the festival schedule and campus information for Carnaval da Chittagong College.',
    keywords:
      'CDCC Schedule, Carnaval da Chittagong College Dates, Chittagong College Campus Map, December 26 27 2026 Fest, Chawkbazar Chittagong College Event, Parade Ground Chittagong College',
    image: '/images/social-share.jpg',
    imageAlt: 'Carnaval da Chittagong College',
    breadcrumbName: 'The Citadel Chronicle',
  },
  clubs: {
    path: '/clubs',
    title: 'Chittagong College Clubs | CDCC 2026',
    description: 'Meet the four Chittagong College clubs organising the festival: CCPAC, CCELLC, CCDS and CCPS.',
    keywords:
      'Chittagong College Clubs, Chittagong College Physics and Astronomy Club, CCPAC, Chittagong College English Language and Literature Club, The Muses Chittagong College, CCELLC, Chittagong College Debating Society, CCDS, Chittagong College Photographic Society, CCPS, Chittagong College Student Organizations, Four Great Houses CDCC',
    image: '/images/social-share.jpg',
    imageAlt: 'Carnaval da Chittagong College',
    breadcrumbName: 'The Four Great Houses (Clubs)',
  },
  segments: {
    path: '/segments',
    title: 'Competition Segments & Rules | CDCC 2026',
    description: 'Browse competition segments, rules and registration details for Carnaval da Chittagong College.',
    keywords:
      'CDCC Segments, National Debate Fest Chittagong College, Physics Auction, English Team Quiz, Physics Olympiad 2026, English Olympiad 2026, Macro Photography, Treasure Hunt, Colour Hunt, Scientific Article Writing, Academic Meme Contest',
    image: '/images/social-share.jpg',
    imageAlt: 'Carnaval da Chittagong College',
    breadcrumbName: 'The Tournament Arenas',
  },
  sponsorships: {
    path: '/sponsorships',
    title: 'Sponsorships & Partnerships | CDCC 2026',
    description: 'Explore sponsorship and partnership opportunities at Carnaval da Chittagong College.',
    keywords:
      'CDCC Sponsorship, Sponsor Chittagong College Fest, Event Sponsorship Bangladesh, College Festival Brand Partnership Chattogram, Iron Bank CDCC',
    image: '/images/social-share.jpg',
    imageAlt: 'Carnaval da Chittagong College',
    breadcrumbName: 'Sponsorships & Partners',
  },
  organizers: {
    path: '/organizers',
    title: 'Organising Committee | CDCC 2026',
    description: 'Meet the organising committee and the Small Council behind Carnaval da Chittagong College.',
    keywords:
      'CDCC Organizers, Chittagong College Principal, Small Council CDCC, Carnaval da Chittagong College Committee, Chittagong College Student Leaders',
    image: '/images/social-share.jpg',
    imageAlt: 'Carnaval da Chittagong College',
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
}: ApplySeoOptions): void {
  if (typeof document === 'undefined') return;

  // SEO is build-managed so non-JavaScript scrapers see the same page metadata.
  const pages = PAGE_SEO_CONFIG;
  const defaults = SITE_SEO_DEFAULTS;
  const baseMeta = pages[page] ?? pages.home;
  let title = baseMeta.title;
  let description = baseMeta.description;
  const image = baseMeta.image;
  const imageAlt = baseMeta.imageAlt;

  if (typeof segmentCount === 'number' && segmentCount >= 0) {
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
  } else if (activeHouse) {
    title = `${activeHouse.name} | CCPAC, CCELLC, CCDS & CCPS | Carnaval da Chittagong College`;
    description = `${activeHouse.name} (${activeHouse.houseName} — "${activeHouse.motto}"): ${activeHouse.lore} Explore all four Chittagong College clubs: Physics & Astronomy Club (CCPAC), English Language & Literature Club — The Muses (CCELLC), Debating Society (CCDS), and Photographic Society (CCPS).`;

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

  setMetaByName('theme-color', themeColor);

  // Canonical link
  setCanonicalLink(canonicalUrl);

  // Open Graph meta tags
  setMetaByProperty('og:type', baseMeta.ogType ?? 'website');
  setMetaByProperty('og:site_name', defaults.siteName);
  setMetaByProperty('og:locale', defaults.locale);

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
