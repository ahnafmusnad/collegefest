export type PageType = 
  | 'home' 
  | 'description' 
  | 'clubs' 
  | 'segments' 
  | 'sponsorships' 
  | 'organizers'
  | 'qna';

export interface ClubHouse {
  id: string;
  name: string;
  /** Short display name for card headings, e.g. "The Muses". */
  shortName: string;
  houseName: string;
  motto: string;
  sigil: string;
  iconName: string;
  logo: string;
  colorScheme: {
    primary: string;
    secondary: string;
    border: string;
    glow: string;
    bgGradient: string;
    accent: string;
  };
  lore: string;
  founded: string;
  achievements: string[];
  memberCount: number;
  points: number;
  /** Display label for trophies carried home, e.g. "40+". */
  trophiesWon: string;
  /** Official club links shown in the footer. Leave '' to hide a link. */
  links: {
    facebook: string;
    instagram?: string;
    website: string;
  };
}

/** The two on-ground banners — team trials and solo trials — plus the online trials. */
export type SegmentGroupKey = 'group' | 'solo' | 'online';

export interface Segment {
  id: string;
  title: string;
  gotTitle: string;
  houseId: string;
  category: 'Debate' | 'Science & Tech' | 'Language & Literature' | 'Culture & Arts' | 'Gaming & Fun' | 'Online';
  /**
   * Which trial banner this competition flies under on the Segments page:
   * group (team, on-ground), solo (individual, on-ground) or online.
   * Editable from the admin console.
   */
  segmentGroup: SegmentGroupKey;
  /**
   * Optional pre-registration URL for Group Segments (added from the Admin Console).
   * Shown as a "Pre-Register" button beside TBA on each Group Segment row.
   */
  preRegisterLink?: string;
  /** Optional duration or time limit, e.g. "1.5 Hours" or "5 min / participant". */
  duration?: string;
  /** Optional competition format, e.g. "Bangla Asian Parliamentary" or "Buzzer Rounds". */
  format?: string;
  /** Optional eligibility / age categories (e.g. Junior / Senior). */
  categories?: string[];
  /** Optional structured syllabus / breakdown blocks (e.g. Segments A–D, Budget Rules). */
  detailSections?: {
    title: string;
    items: string[];
  }[];
  prizePool: string;
  goldDragons: number; // GoT currency flair
  teamSize: string;
  entryFee: string;
  venue: string;
  date: string;
  time: string;
  description: string;
  rules: string[];
  judgingCriteria: string[];
  tags: string[];
  isFeatured?: boolean;
}

export interface SponsorBrand {
  name: string;
  /** Optional official website URL. */
  url?: string;
  /** Optional logo image path or URL. */
  logo?: string;
  /** Show the sponsor name beneath its logo. */
  showName?: boolean;
  /** Optional solid backdrop behind the logo. */
  logoBackground?: 'white' | 'transparent';
  /** Larger display size for logos that need extra visibility. */
  logoSize?: 'normal' | 'large';
  /** Plain display without the sponsor-card border/background. */
  cardStyle?: 'boxed' | 'plain';
}

export interface SponsorTier {
  id: string;
  name: string;
  gotTitle: string;
  badge: string;
  description: string;
  slots: string;
  perks: string[];
  /** Patron brands sealed at this tier — shown on the Iron Bank cards. */
  brands?: SponsorBrand[];
  color: string;
  borderColor: string;
}

export interface OrganizerMember {
  id: string;
  name: string;
  gotTitle: string;
  modernRole: string;
  category: 'council' | 'steward' | 'guard' | 'advisory';
  batch: string;
  department: string;
  houseAllegiance: string;
  quote: string;
  image: string;
  socials: {
    linkedin?: string;
    facebook?: string;
    email?: string;
  };
}

export interface FestDaySchedule {
  day: number;
  date: string;
  title: string;
  gotTitle: string;
  description: string;
  events: {
    time: string;
    title: string;
    venue: string;
    type: 'ceremony' | 'competition' | 'entertainment' | 'banquet';
    house?: string;
  }[];
}

export interface CampusLocation {
  id: string;
  name: string;
  gotAlias: string;
  description: string;
  coordinates: { x: number; y: number };
  eventsHosted: string[];
}
