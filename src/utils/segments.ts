/**
 * Shared segment helpers — one source of truth for how a trial's group and
 * its schedule time are labelled across the public pages and the admin console.
 */
import type { ClubHouse, Segment, SegmentGroupKey } from '../types';

export const SEGMENT_GROUP_KEYS: SegmentGroupKey[] = ['group', 'solo', 'online'];

export interface SegmentGroupMeta {
  key: SegmentGroupKey;
  /** Short label used in admin dropdowns and cards. */
  label: string;
  /** Longer public-facing description. */
  description: string;
}

export const SEGMENT_GROUP_META: Record<SegmentGroupKey, SegmentGroupMeta> = {
  group: {
    key: 'group',
    label: 'Group Segments',
    description: 'Team trials contested on the Citadel grounds.',
  },
  solo: {
    key: 'solo',
    label: 'Solo Segments',
    description: 'Individual on-ground trials — champions forged in person.',
  },
  online: {
    key: 'online',
    label: 'Online Segments',
    description: 'Submit from anywhere — judged by scroll and screen.',
  },
};

/** Dropdown options for the admin console. */
export const SEGMENT_GROUP_OPTIONS = SEGMENT_GROUP_KEYS.map((key) => ({
  value: key,
  label: SEGMENT_GROUP_META[key].label,
}));

/**
 * The order the online trials are grouped in on the Segments page: the three
 * science clubs first, then the literary ones, then any trial whose host the
 * committee has not yet named. Never a "no host" bucket in the middle.
 */
export const ONLINE_HOST_ORDER: string[] = ['ccpac', 'ccps', 'ccds', 'muses'];

/** A trial with no host house recorded — grouped last, never labelled with a
 *  made-up committee name. */
export const UNASSIGNED_HOST_LABEL = 'Host to be announced';

const hostAbbreviation = (name: string): string | null => {
  // "Chittagong College Photographic Society (CCPS)" → "CCPS"
  const abbr = name.match(/\(([^)]+)\)\s*$/)?.[1]?.trim();
  return abbr ? abbr : null;
};

/**
 * The real club presenting a trial, written the way the committee refers to it
 * in print: "CCPAC (Physics & Astronomy)", "CCPS (Photographic Society)",
 * "CCDS (Debating Society)", "The Muses (CCELLC)". Empty string when no host
 * has been named — callers show UNASSIGNED_HOST_LABEL instead.
 */
export const segmentHostLabel = (
  houseId: string | undefined,
  houses: Pick<ClubHouse, 'id' | 'name' | 'shortName'>[]
): string => {
  const house = houses.find((h) => h.id === houseId);
  if (!house) return '';
  const abbr = hostAbbreviation(house.name);
  const short = house.shortName?.trim();
  if (abbr && short && abbr.toLowerCase() !== short.toLowerCase()) {
    return `${abbr} (${short})`;
  }
  return abbr ?? short ?? house.name;
};

/** Sorts a segment's host as a section key: known clubs first, in order. */
const hostRank = (houseId: string | undefined): number => {
  const index = ONLINE_HOST_ORDER.indexOf(houseId ?? '');
  return index === -1 ? ONLINE_HOST_ORDER.length : index;
};

/** Stable sort of segments into host sections (unknown hosts last). */
export const groupSegmentsByHost = <T extends Pick<Segment, 'id' | 'houseId'>>(segments: T[]): T[] =>
  segments
    .map((segment, index) => ({ segment, index }))
    .sort((a, b) => hostRank(a.segment.houseId) - hostRank(b.segment.houseId) || a.index - b.index)
    .map(({ segment }) => segment);

/** Legacy segment IDs from before the group became editable, kept so an
 *  already-published snapshot can be back-filled on load. */
const LEGACY_GROUP_BY_ID: Record<string, SegmentGroupKey> = {
  'seg-debate-fest': 'group',
  'seg-physics-auction': 'group',
  'seg-team-quiz': 'group',
  'seg-treasure-hunt': 'group',
  'seg-physics-olympiad': 'solo',
  'seg-english-olympiad': 'solo',
  'seg-macro-photography': 'solo',
  'seg-colour-hunt': 'online',
  'seg-rubiks-cube': 'solo',
  'seg-chess': 'online',
  'seg-why-is-it-debatable': 'online',
  'seg-explaining-the-theory': 'online',
  'seg-story-writing': 'online',
  'seg-beyond-the-matrics': 'online',
  'seg-scrapbook': 'online',
  'seg-academic-meme': 'online',
  'seg-where-words-bloom': 'online',
  'seg-canvas-of-tales': 'online',
  'seg-rewrite-the-history': 'online',
  'seg-flip-the-script': 'online',
  'seg-defend-the-character': 'online',
};

/** Fills in a missing/invalid group so older saved content keeps rendering. */
export const resolveSegmentGroup = (segment: Pick<Segment, 'id' | 'segmentGroup'>): SegmentGroupKey => {
  const value = segment.segmentGroup;
  if (value === 'group' || value === 'solo' || value === 'online') return value;
  return LEGACY_GROUP_BY_ID[segment.id] ?? 'online';
};

export const segmentGroupLabel = (segment: Pick<Segment, 'id' | 'segmentGroup'>): string =>
  SEGMENT_GROUP_META[resolveSegmentGroup(segment)].label;

/* ---------------------------------------------------------- schedule time */

const TBA_TOKENS = new Set(['', 'tbd', 'tba', 't.b.a', 't.b.d', 'to be announced', 'to be decided', '-', '—', 'n/a']);

/** True when a time has not been announced yet (empty, TBD, TBA, …). */
export const isTimeTba = (time?: string | null): boolean =>
  TBA_TOKENS.has((time ?? '').trim().toLowerCase());

/** What a visitor should read for a time — a real time, else "TBA". */
export const timeLabel = (time?: string | null): string =>
  isTimeTba(time) ? 'TBA' : (time as string).trim();

/** Tooltip / aria text for a TBA time. */
export const TIME_TBA_TITLE = 'To be announced';

/* ---------------------------------------------------------- trial dates */

const PLACEHOLDER_DATES = new Set([
  '', 'date tba', 'tba', 'tbd', 't.b.a', 't.b.d',
  'to be announced', 'to be decided', '-', '—', 'n/a',
]);

/** True when a date has not been announced yet (empty, TBD, TBA, …). */
export const isDateTba = (date?: string | null): boolean =>
  PLACEHOLDER_DATES.has((date ?? '').trim().toLowerCase());

const SINGLE_DAY = /^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/;
const DAY_RANGE = /^([A-Za-z]+)\s+(\d{1,2})\s*[–-]\s*(\d{1,2}),?\s+(\d{4})$/;

/**
 * The dates a group of trials actually covers — never the whole festival
 * window just because the festival spans two days. A run of single days in
 * one month folds into a range ("December 26–27, 2026"); a trial that already
 * spans several days covers every single day inside it.
 */
export const summarizeSegmentDates = (
  segments: Pick<Segment, 'date'>[],
  fallback = ''
): string => {
  const dates = [...new Set(
    segments
      .map((segment) => segment.date?.trim())
      .filter((date): date is string => Boolean(date) && !isDateTba(date))
  )];
  if (dates.length === 0) return fallback;
  if (dates.length === 1) return dates[0];

  const spanning = dates.find((date) => DAY_RANGE.test(date));
  if (spanning) return spanning;

  const parsed = dates.map((date) => date.match(SINGLE_DAY));
  const sameMonth = parsed.every(
    (match) => match && match[1] === parsed[0]![1] && match[3] === parsed[0]![3]
  );
  if (sameMonth) {
    const month = parsed[0]![1];
    const year = parsed[0]![3];
    const days = [...new Set(parsed.map((match) => Number(match![2])))].sort((a, b) => a - b);
    const runs: [number, number][] = [];
    for (const day of days) {
      const last = runs[runs.length - 1];
      if (last && day === last[1] + 1) last[1] = day;
      else runs.push([day, day]);
    }
    return `${runs.map(([from, to]) => (from === to ? `${month} ${from}` : `${month} ${from}–${to}`)).join(' & ')}, ${year}`;
  }
  return dates.join(' · ');
};

/** A compact day label for a trial row, e.g. "December 26–27, 2026" → "26–27 Dec". */
export const shortSegmentDate = (date?: string | null): string => {
  const value = (date ?? '').trim();
  if (!value || isDateTba(value)) return 'Date TBA';
  const range = value.match(DAY_RANGE);
  if (range) return `${range[2]}–${range[3]} ${range[1].slice(0, 3)}`;
  const single = value.match(SINGLE_DAY);
  if (single) return `${single[2]} ${single[1].slice(0, 3)}`;
  return value;
};

/* --------------------------------------------------- registration link overrides */

/**
 * Per-segment registration URLs that replace the festival-wide Tickify portal.
 */
export const SEGMENT_REGISTER_LINK_OVERRIDES: Record<string, string> = {
  'seg-debate-fest':
    'https://docs.google.com/forms/d/1T-rXX69hJaQMq5HDEMhXHyiuHYhCZwRAjnHLhUwJOUw/viewform?edit_requested=true',
  'seg-physics-auction': 'https://ssggqb9xqa.zite.so',
  'seg-team-quiz':
    'https://docs.google.com/forms/d/e/1FAIpQLSc5X41ZEL6JmYcEzWEyrvFcf9d-Gb2ufL8wx9sMIiMEDcuWsg/viewform?usp=publish-editor',
};

/** Returns the segment-specific registration URL when one exists, else the fallback. */
export const resolveSegmentRegisterUrl = (segmentId: string, fallback: string): string =>
  SEGMENT_REGISTER_LINK_OVERRIDES[segmentId] ?? fallback;

/* --------------------------------------------------- pre-registration link */

/**
 * Normalizes and validates an admin-provided pre-registration link.
 * Returns a safe href (adding https:// if omitted) or null when blank/invalid.
 */
export const resolvePreRegisterUrl = (link?: string | null): string | null => {
  const raw = (link ?? '').trim();
  if (!raw) return null;
  if (/^(javascript|data|vbscript):/i.test(raw)) return null;
  if (raw.startsWith('/')) return raw;
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost') return null;
    return parsed.href;
  } catch {
    return null;
  }
};
