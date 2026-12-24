import { ClubHouse, Segment, SponsorTier, OrganizerMember, FestDaySchedule, CampusLocation } from '../types';
import { HOUSE_PORTRAITS } from './houseDetails';

export const FEST_METADATA = {
  name: "Carnaval da Chittagong College",
  tagline: "When Winter Descends Upon The Red Citadel, Four Great Houses Clash For Eternal Glory.",
  edition: "Inaugural Edition",
  dates: "December 26–27, 2026",
  venue: "Chittagong College Heritage Campus, Chawkbazar, Chittagong",
  registrationOpen: false,
  tickifyLink: "https://tickify.live",
  totalPrizePool: "120,000 BDT",
  expectedFootfall: "1,000+ Students, Teachers & Guardians",
  participatingInstitutions: "25+ Institutions",
  // Reporting opens at 7:30 AM on Day 1 — the countdown ends when the gates do.
  countdownTarget: "2026-12-26T07:30:00",
};

// Official Carnaval social channels.
// TODO: replace each placeholder "#" with the real profile URL.
export const SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://www.facebook.com/carnavaldacc', icon: 'Facebook' },
  { name: 'Instagram', url: 'https://www.instagram.com/carnaval_da_cc/', icon: 'Instagram' },
  { name: 'YouTube', url: '#', icon: 'Youtube' },
] as const;

export const FOUR_HOUSES: ClubHouse[] = [
  {
    id: 'ccpac',
    name: 'Chittagong College Physics & Astronomy Club (CCPAC)',
    shortName: 'Physics & Astronomy',
    houseName: 'House Stark',
    motto: 'The North Remembers',
    sigil: 'The Direwolf',
    iconName: 'Cpu',
    logo: '/images/club-logos/ccpac-physics-astronomy.webp',
    colorScheme: {
      primary: '#145e62', // Teal
      secondary: '#17686e',
      border: 'border-crimson/50',
      glow: 'shadow-crimson/40',
      bgGradient: 'from-ink-3/80 via-ink-2/90 to-ink/80',
      accent: 'text-crimson-2'
    },
    lore: 'Founded in 2025, CCPAC is a leading student-led Physics and Astronomy club at Chittagong College, running workshops, competitions and camps. Its members have represented Bangladesh at international science Olympiads, carrying the banner of the Citadel to the world stage.',
    founded: '2025',
    achievements: [
      'Medals & honours at International APhO, EuPhO & IPhO',
      'Recognition at Physics Cup, OWAO & IAO',
      'Multiple national-team selections and honourable mentions'
    ],
    memberCount: 250,
    points: 1310,
    trophiesWon: '25+',
    links: {
      facebook: 'https://www.facebook.com/61572631723477/',
      website: 'https://ccpac.vercel.app'
    }
  },
  {
    id: 'muses',
    name: 'Chittagong College English Language & Literature Club — The Muses (CCELLC)',
    shortName: 'The Muses',
    houseName: 'House Targaryen',
    motto: 'Fire & Blood',
    sigil: 'The Three-Headed Dragon',
    iconName: 'Music',
    logo: '/images/club-logos/muses-english-literature.webp',
    colorScheme: {
      primary: '#145e62', // Teal
      secondary: '#17686e',
      border: 'border-crimson/50',
      glow: 'shadow-crimson/40',
      bgGradient: 'from-ink-3/80 via-ink-2/90 to-ink/80',
      accent: 'text-crimson-2'
    },
    lore: 'Founded in 2025, The Muses is a 200+ member literary club building creativity and confidence through workshops, writing competitions, public speaking and cultural programmes. The club represents Chittagong College nationally and even collaborated with Memorial University of Newfoundland, Canada on an academic session about higher education abroad.',
    founded: '2025',
    achievements: [
      'QCEC Gold Medal',
      'National English Olympiad Finalist',
      'National representation – English Speech & National Education Week',
      'Annual Fest – 300+ participants, staged in presence of the Principal',
      'Cultural Event 2026 – vibrant programme with 150+ students'
    ],
    memberCount: 200,
    points: 1190,
    trophiesWon: '30+',
    /* ✏️ PASTE THE MUSES' OFFICIAL FACEBOOK PAGE + WEBSITE URLS BELOW */
    links: { facebook: 'https://www.facebook.com/share/1EENgGUEiU/', instagram: 'https://www.instagram.com/ccellc.official?evlk=eTMzYmJ2NzAxOXRr', website: '' }
  },
  {
    id: 'ccds',
    name: 'Chittagong College Debating Society (CCDS)',
    shortName: 'Debating Society',
    houseName: 'House Lannister',
    motto: 'A Lannister Always Pays His Debts',
    sigil: 'The Golden Lion',
    iconName: 'Scroll',
    logo: '/images/club-logos/ccds-debating-society.webp',
    colorScheme: {
      primary: '#145e62', // Teal
      secondary: '#17686e',
      border: 'border-crimson/50',
      glow: 'shadow-crimson/40',
      bgGradient: 'from-ink-3/80 via-ink-2/90 to-ink/80',
      accent: 'text-crimson-2'
    },
    lore: 'Forged in the debating chambers of the Red Citadel, House Lannister exists to build a culture of argument and inquiry at Chittagong College. Its debaters have stood tall in national tournaments alongside the country’s established institutions, sharpening critical thinking, research, public speaking and communication on the way to becoming one of Bangladesh’s leading debating societies.',
    founded: '2026',
    achievements: [
      'Champions – CUSD Nationals 2026',
      'Champions – CUDS Nationals 2025',
      'Runners-up – FSET 2025',
      'Semi-Finalists – CSDS, PUDS & DCU Nationals 2026',
      'Semi-Finalists – Drishty Debate Championship 2026'
    ],
    memberCount: 140,
    points: 1240,
    trophiesWon: '40+',
    /* ✏️ PASTE CCDS' OFFICIAL FACEBOOK PAGE + WEBSITE URLS BELOW */
    links: { facebook: 'https://www.facebook.com/share/1CXnvkWj2J/', instagram: 'https://www.instagram.com/chittagongcollege.ds?avpt=MTB3cGZxdTBoYzV3bw==', website: '' }
  },
  {
    id: 'ccps',
    name: 'Chittagong College Photographic Society (CCPS)',
    shortName: 'Photographic Society',
    houseName: 'House Baratheon',
    motto: 'Ours Is The Fury',
    sigil: 'The Crowned Stag',
    iconName: 'Shield',
    logo: '/images/club-logos/ccps-photographic-society.webp',
    colorScheme: {
      primary: '#145e62', // Teal
      secondary: '#17686e',
      border: 'border-crimson/50',
      glow: 'shadow-crimson/40',
      bgGradient: 'from-ink-3/80 via-ink-2/90 to-ink/80',
      accent: 'text-crimson-2'
    },
    lore: 'Established in 2026, CCPS has become one of Chittagong College’s most engaging clubs, bringing 100+ photography enthusiasts together through online contests like Capture the Campus and offline sessions, while running weekly and monthly member-exclusive contests that champion creative freedom alongside academic excellence.',
    founded: '2026',
    achievements: [
      'Capture the Campus – 200+ participants with 50+ expressive entries',
      'Monthly photography contests with 50+ photographers, expert judges & prize pools',
      'College archives and social media features amplifying student creativity'
    ],
    memberCount: 100,
    points: 1280,
    trophiesWon: '20+',
    /* ✏️ PASTE CCPS' OFFICIAL FACEBOOK PAGE + WEBSITE URLS BELOW */
    links: { facebook: 'https://www.facebook.com/ccpsofficial', instagram: 'https://www.instagram.com/ccps.bd', website: 'https://ccps.pages.dev/' }
  }
];

export const FEST_SEGMENTS: Segment[] = [
  {
    id: 'seg-debate-fest',
    title: 'National Debate Fest',
    gotTitle: 'The Grand Tourney of Silver Tongues',
    houseId: 'ccds',
    category: 'Debate',
    segmentGroup: 'group',
    preRegisterLink: 'https://forms.gle/R6gd8VFMWZoty9wh7',
    format: 'Bangla Asian Parliamentary',
    prizePool: 'Valyrian Steel Crest & Gold Medal',
    goldDragons: 5000,
    teamSize: '3 Members',
    entryFee: '1260 TK',
    venue: 'Academic Building',
    date: 'December 26–27, 2026',
    time: '9:30 AM',
    description: '“A Lannister always pays his debts.” In this arena, every argument comes with a price. Chittagong College Debating Society (CCDS), representing House Lannister, proudly unveils its flagship group segment — where teams from institutions across the nation clash in parliamentary battle.',
    categories: [
      'Separate breaks for Inter-School (IS) and Inter-College (IC)',
      'HSC ’26 batch students are eligible to participate'
    ],
    detailSections: [
      {
        title: 'Running Order',
        items: [
          'Day 1, 9:30 AM – 1:30 PM — Preliminary rounds.',
          'Day 2, 8:30 AM — Quarter-finals.',
          'Day 2, 10:30 AM — Semi-finals.',
          'Day 2, 12:00 PM — Grand Final.'
        ]
      }
    ],
    rules: [
      'Tournament Format: Bangla Asian Parliamentary (3-member teams).',
      'Institutional teams only — cross-institutional teams are not allowed.',
      'Separate breaks for Inter-School (IS) and Inter-College (IC) divisions.',
      'HSC ’26 batch students are eligible to participate.',
      'Out-of-station teams: special facilities for teams traveling from outside Chattogram will be announced soon.'
    ],
    judgingCriteria: [],
    tags: ['Debate', 'National', 'Bangla AP', 'Flagship'],
    isFeatured: true
  },
  {
    id: 'seg-physics-auction',
    title: 'Physics Auction',
    gotTitle: 'The Throne of Forces: Bid Fast or Fall',
    houseId: 'ccpac',
    category: 'Science & Tech',
    segmentGroup: 'group',
    preRegisterLink: 'https://forms.gle/CAVYgcj75Sz7zhF37',
    format: '4 Sealed-Bid Rounds',
    prizePool: 'Valyrian Steel Crest',
    goldDragons: 3500,
    teamSize: '3 Members',
    entryFee: '900 TK',
    venue: 'Parade Ground',
    date: 'December 27, 2026',
    time: '9:00 AM',
    description: 'Where bids are blades and every second is a battlefield. Teams from across the nation sit on the Iron Throne of Physics, wagering their wisdom and outsmarting rivals in a fierce contest of strategy and knowledge. Only the sharpest minds will claim the crown.',
    categories: [
      'Junior: Class 8–10 & O Levels',
      'Senior: HSC 26, 27, 28 & A Levels'
    ],
    detailSections: [
      {
        title: 'The Basics & Syllabus',
        items: [
          'Teams of 3 members.',
          'Every team starts with 1,000 credits.',
          'Win exactly 4 questions: Easy, Medium, Hard, and a Wildcard (any difficulty).'
        ]
      },
      {
        title: 'Budget Rules',
        items: [
          'Winning bids are deducted from your 1,000 credits.',
          'Every 2 unspent credits earn 1 point.',
          'After the auction, solve your 4 questions in the time given.'
        ]
      },
      {
        title: 'How the Auction Works',
        items: [
          '4 Rounds: Easy, Medium, Hard, Wildcard.',
          'Review all questions, then place a sealed bid.',
          'Highest bid wins — one question per round.',
          'Starting Bids: Easy 50, Medium 100, Hard 200.',
          'Bids go up in multiples of 25.'
        ]
      }
    ],
    rules: [],
    judgingCriteria: [
      'Easy: 100 pts',
      'Medium: 250 pts',
      'Hard: 500 pts',
      'Wrong or Unanswered: 0',
      '2 Unspent Credits = 1 pt',
      'Final Score = Answer Points + (Leftover Credits ÷ 2) − Overspending Penalty'
    ],
    tags: ['Physics', 'Auction', 'Strategy', 'House Stark'],
    isFeatured: true
  },
  {
    id: 'seg-team-quiz',
    title: 'English Team Quiz',
    gotTitle: 'Dracarys — Words Will Be Your Swords',
    houseId: 'muses',
    category: 'Language & Literature',
    segmentGroup: 'group',
    preRegisterLink: 'https://forms.gle/z2Vn68ScancjaRSY6',
    format: 'Buzzer Rounds',
    prizePool: 'Gold Dragon Crest',
    goldDragons: 3000,
    teamSize: '3 Members',
    entryFee: '900 TK',
    venue: 'Academic Building',
    date: 'December 27, 2026',
    time: '9:00 AM',
    description: 'In this arena, only the quickest minds claim the throne. The Muses (CCELLC), representing House Targaryen, unveils its flagship group segment: English Team Quiz. Words will be your swords and literature your battlefield — only the sharpest readers will outlast the buzzer.',
    categories: [
      'Class 8, 9, 10 & O Levels',
      'HSC 26, HSC 27, HSC 28 & A Levels'
    ],
    rules: [
      'Format: Buzzer Rounds — first team to buzz gets to answer.',
      'Teams can be formed with any 3 members from any schools or colleges (cross-institutional teams allowed).',
      'Multiple teams allowed, with no repeated members.'
    ],
    judgingCriteria: [
      'Points for correct answers',
      'No negative marking'
    ],
    tags: ['English', 'Quiz', 'Buzzer', 'House Targaryen'],
    isFeatured: false
  },
  {
    id: 'seg-physics-olympiad',
    title: 'Physics Olympiad',
    gotTitle: 'Winter Is Coming. And So Is The Challenge.',
    houseId: 'ccpac',
    category: 'Science & Tech',
    segmentGroup: 'solo',
    duration: '1.5 Hours',
    prizePool: 'Gold Dragon Crest & Medals',
    goldDragons: 4000,
    teamSize: 'Solo',
    entryFee: '300 TK',
    venue: 'Academic Building',
    date: 'December 26, 2026',
    time: '9:30 AM',
    description: 'Step beyond the boundaries of imagination and dive into the mysteries of the universe. From the fundamental laws of nature to the wonders of the cosmos, challenge your intellect and prove your mastery of physics. From the North, where knowledge is as sharp as Valyrian steel, House Stark presents its flagship segment — Physics Olympiad, brought to you by Chittagong College Physics & Astronomy Club (CCPAC).',
    rules: [],
    judgingCriteria: [],
    tags: ['Physics', 'Olympiad', 'Science', 'House Stark'],
    isFeatured: true
  },
  {
    id: 'seg-english-olympiad',
    title: 'English Olympiad',
    gotTitle: 'Everything You Need to Know',
    houseId: 'muses',
    category: 'Language & Literature',
    segmentGroup: 'solo',
    duration: '1.5 Hours',
    prizePool: 'Valyrian Steel Crest & Medals',
    goldDragons: 4000,
    teamSize: 'Solo',
    entryFee: '300 TK',
    venue: 'Academic Building',
    date: 'December 26, 2026',
    time: '11:30 AM',
    description: 'A Clash of Words: The Battle for the Crown of English. Representing House Targaryen, The Muses brings you the English Olympiad, a segment built to test the depth of your command over the language. From vocabulary and etymology to literary analysis and creative writing, it challenges participants across every dimension of English.',
    categories: [
      'Junior: Class 8–10 & O Levels',
      'Senior: HSC 26, 27, 28 & A Levels'
    ],
    detailSections: [
      {
        title: 'Syllabus — Segment A: Language Foundations',
        items: [
          'Vocabulary: Knowing what words mean and how to use them.',
          'Etymology (Popular Greek and Latin Words): Where words come from. Many English words are built from old Greek and Latin pieces — for example, “BIO” means life, so “BIOLOGY” is the study of life.',
          'Mechanics (Mistake Identification): Spotting the error in a sentence, like a wrong spelling, tense, or punctuation mark.'
        ]
      },
      {
        title: 'Syllabus — Segment B: Logic and Style',
        items: [
          'Verbal Logic: Word puzzles, like “Which word doesn’t belong?” or “Dog is to puppy as cat is to...?”',
          'Rhetorics: How people use words to be convincing — like in speeches, ads, or debates.',
          'Re-arrangements: Jumbled sentences or paragraphs that you put back in the right order.'
        ]
      },
      {
        title: 'Syllabus — Segment C: Reading and Literature',
        items: [
          'Critical Reading: Reading a passage carefully and answering questions about what it says and what the writer means.',
          'Literary Analysis (19th and 20th Century): Reading stories and poems from the 1800s and 1900s and talking about their themes, characters, and message.'
        ]
      },
      {
        title: 'Syllabus — Segment D: Writing',
        items: [
          'Analytical / Creative Essay: Writing your own thoughts on a topic. You can explain an idea or get creative with a story-style piece.'
        ]
      }
    ],
    rules: [
      'You don’t need to be perfect at everything — pick the parts you enjoy, practice a little each day, and have fun with it.'
    ],
    judgingCriteria: [],
    tags: ['English', 'Olympiad', 'Literature', 'House Targaryen'],
    isFeatured: true
  },
  {
    id: 'seg-macro-photography',
    title: 'Macro Photography',
    gotTitle: 'The Fury of Baratheon Favors the Bold',
    houseId: 'ccps',
    category: 'Culture & Arts',
    segmentGroup: 'solo',
    duration: '5 min / participant',
    format: 'Mobile Phones Only',
    prizePool: 'Valyrian Steel Crest & Medals',
    goldDragons: 3000,
    teamSize: 'Solo',
    entryFee: '300 TK',
    venue: 'Parade by Lane',
    date: 'December 26, 2026',
    time: '9:30 AM',
    description: 'The storm breaks upon the Carnaval, and with it comes a contest of patience, precision, and perspective. Chittagong College Photographic Society, representing House Baratheon, proudly presents Macro Photography — a solo trial where you stand alone behind the lens and the smallest details become your battlefield. Like the stag and the warhammer, it demands raw strength of vision and a steady hand that never wavers.',
    categories: [
      'Junior: Class 8–10 / O-Levels',
      'Senior: HSC 2026, HSC 2027, HSC 2028 / A-Levels'
    ],
    rules: [
      'Around 20 compact-size objects will be spaced and displayed under controlled lighting.',
      'Participants can submit up to 5 pictures (maximum 5 objects chosen per person).',
      'Time limit: 5 minutes per participant.',
      'Participants must use their own devices — only mobile phones are allowed for this segment.',
      'Submissions will be collected on spot through a Google Form.'
    ],
    judgingCriteria: ['Creative vision will be judged highly'],
    tags: ['Photography', 'Macro', 'Mobile', 'House Baratheon'],
    isFeatured: false
  },
  {
    id: 'seg-rubiks-cube',
    title: 'Rubik’s Cube',
    gotTitle: 'The Cube Wars: A Battle of Wits Beyond the Wall',
    houseId: 'ccpac',
    category: 'Gaming & Fun',
    segmentGroup: 'solo',
    prizePool: 'TBA',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '300 TK',
    venue: 'Parade Ground',
    date: 'December 26, 2026',
    time: '1:30 PM',
    description: 'A solo Rubik’s Cube competition. The first participant to solve the cube wins.',
    rules: [
      'Participants must bring their own cube.',
      'Magnetic cubes are not allowed.'
    ],
    judgingCriteria: ['First to solve'],
    tags: ['Rubik’s Cube', 'Puzzle', 'Solo'],
    isFeatured: false
  },
  {
    id: 'seg-colour-hunt',
    title: 'Colour Hunt',
    gotTitle: '',
    houseId: 'ccps',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description: 'Capture four photographs inspired by your assigned colour.',
    rules: [
      'Colours: blue, green, red, brown, yellow, orange, and pink.',
      'Your assigned colour will be sent to you by email after registration.',
      'Capture 4 photos themed around your assigned colour.',
      'There are no location or object restrictions.',
    ],
    detailSections: [
      { title: 'Submission Guidelines', items: [
        'Format: JPEG / JPG.',
        'Resolution: 4000 × 3000 pixels.',
        'File naming: NAME_INSTITUTION_MOBILE NO_PHOTO NUMBER_ASSIGNED COLOUR.',
      ] },
      { title: 'Recognition', items: [
        'Prominent submissions from each colour will be exhibited on event days.',
      ] },
    ],
    judgingCriteria: ['Relevance to the assigned colour', 'Creativity', 'Composition', 'Overall impact'],
    tags: ['Online'],
    isFeatured: false
  },
  {
    id: 'seg-chess',
    title: 'Chess Tournament',
    gotTitle: 'The Battle of Minds',
    houseId: 'ccpac',
    category: 'Gaming & Fun',
    segmentGroup: 'online',
    prizePool: 'TBA',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online',
    date: 'December 26–27, 2026',
    time: '11:00 AM',
    description: 'Every move matters. Every second counts. Only the sharpest mind will prevail. Get ready to showcase your strategic thinking and compete for the ultimate Chess Champion title. The final checkmate awaits. Bring your best strategies, stay focused, and remember — in chess, one move can change everything.',
    detailSections: [
      {
        title: 'Format',
        items: [
          'Preliminary & quarter-finals will be held online (Chess.com).',
          'Semi-finals (11:00 AM) and the Grand Final (12:00 PM) will be held on 27th December at the event day.',
        ],
      },
      {
        title: 'Time Format',
        items: [
          'Preliminary: 5 minutes + 5 sec increment.',
          'Playoffs: 10 minutes + 10 sec increment.',
          'Grand Finals: 15 minutes + 10 sec increment.',
        ],
      },
    ],
    rules: [],
    judgingCriteria: [],
    tags: ['Chess', 'Strategy', 'Online'],
    isFeatured: false
  },
  {
    id: 'seg-science-fiction-writing',
    title: 'Science Fiction Writing',
    gotTitle: '',
    houseId: 'muses',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description:
      'Chart the uncharted. A competitive trial of imagination where you build a future, a civilisation, or a machine that does not yet exist — and make it feel inevitable. The festival’s flagship arena for original science fiction.',
    rules: [
      'Original science fiction stories only.',
      'Maximum word limit: 1,000 words.',
      'Entries may be submitted in English or Bangla.',
      'AI-generated writing will be disqualified.',
      'Multiple entries are allowed.',
    ],
    judgingCriteria: [
      'Creativity and originality',
      'Scientific imagination',
      'Storytelling and language',
    ],
    tags: ['Online', 'Science Fiction', 'Writing'],
    isFeatured: false
  },
  {
    id: 'seg-five-minute-professor',
    title: '5 Minute Professor',
    gotTitle: '',
    houseId: 'ccpac',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online meeting',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description: 'Present a five-minute lecture explaining an assigned physics topic.',
    duration: '5 minutes',
    rules: [
      'Each participant will be assigned a physics-related topic to explain.',
      'Participants will have 5 minutes to deliver their lecture.',
      'Participants may use slides, diagrams, or other visual aids.',
      'The explanation should be scientifically accurate, clear, and engaging.',
      'Participants must present individually without external assistance.',
      'Participants must join the online meeting on time with a stable internet connection.',
      'Exceeding the allotted time may result in penalties.',
    ],
    judgingCriteria: [],
    tags: ['Online'],
    isFeatured: false
  },
  {
    id: 'seg-movie-poster-design',
    title: 'Movie Poster Design',
    gotTitle: '',
    houseId: 'ccps',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description: 'Design your own original poster for a movie that has already been officially released.',
    rules: [
      'Published films only: the poster must be for a movie that has already been officially released.',
      'Original work: all artwork and design must be your own; no copied or unlicensed material.',
      'One entry per person: submit a single JPG or PNG file (portrait orientation, under 10 MB, 27 × 40 inches).',
      'Required elements: include the movie title, a tagline, and a main image.',
      'Appropriate content: no hateful, violent, or explicit material.',
      'Selected entries will be exhibited on event days.',
    ],
    judgingCriteria: [],
    tags: ['Online', 'Design', 'Poster'],
    isFeatured: false
  },
  {
    id: 'seg-ai-poster-design',
    title: 'AI Poster Design',
    gotTitle: 'House Stark AI Poster',
    houseId: 'ccpac',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description: 'Create an AI-generated poster on a science-related topic or event assigned to you.',
    rules: [
      'Each participant will be individually assigned a science-related topic or event.',
      'Create a poster about your assigned topic or event using Gemini, ChatGPT, Claude, Grok, or DeepSeek.',
    ],
    judgingCriteria: ['Visuals', 'Detailing', 'Aesthetics'],
    tags: ['Online'],
    isFeatured: false
  },
  {
    id: 'seg-where-words-bloom',
    title: 'Where Words Bloom',
    gotTitle: '',
    houseId: 'muses',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description:
      'Every poem begins somewhere. We give you the first line — where it leads is entirely up to you. Take the line provided, let it spark an idea, and weave your thoughts, emotions and imagination into an original poem.',
    rules: [
      'Each participant receives one opening line.',
      'Write an original poem that includes or grows from that line.',
      'Word limit: 200 words (maximum).',
      'Entries must be in English.',
    ],
    judgingCriteria: ['Creativity', 'Imagery', 'Language'],
    tags: ['Online', 'Poetry', 'Writing'],
    isFeatured: false
  },
  {
    id: 'seg-flip-the-script',
    title: 'Flip the Script',
    gotTitle: '',
    houseId: 'muses',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description:
      'Every issue has more than one side, and a great speaker can speak for both. Record a short video speech on an assigned topic — arguing in favor of it for one minute, then against it for the next.',
    duration: '2 minutes (1 minute per side)',
    rules: [
      'Each participant will be given a topic.',
      'Record a 2-minute video: the first minute in favor of the topic, the last minute against it.',
      'Clearly signal the switch between the two sides, for example, "Now, the other side of the story."',
      'The video must be a single continuous take with no cuts, edits, filters or background music.',
      'The speech must be original and delivered in English.',
    ],
    judgingCriteria: ['Strength of arguments', 'Balance between both sides', 'Delivery', 'Time management'],
    detailSections: [
      {
        title: 'Note on Sharing',
        items: [
          'Submitted videos may be shared on the club’s official social media pages.',
          'Participants who do not want their video shared must inform at the time of submission.',
        ],
      },
    ],
    tags: ['Online', 'Public Speaking', 'Video'],
    isFeatured: false
  },
  {
    id: 'seg-defend-the-character',
    title: 'Defend the Character',
    gotTitle: '',
    houseId: 'ccds',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description:
      'Every character has a reason. Take on a controversial act from a film, novel, or series, and make the case for why it makes sense. Villain or just misunderstood?',
    rules: [
      'Each participant will be given a brief backstory of a character from a film, novel, or series.',
      'A description of the controversial act the character commits will follow.',
      'Participants must present a defense of the character in no more than 300 words.',
      'Responses should not deny or overlook the act in question.',
      'Participants should explain the circumstances, motivations, and background that led the character to the act.',
      'Participants should make a reasoned case for why the character’s choice may be understood.',
      'Entries will be evaluated on the strength and clarity of the argument, effective use of the character’s backstory, and overall persuasiveness.',
      'Characters are assigned by the organizers and cannot be chosen by participants.',
    ],
    judgingCriteria: [],
    tags: ['Online', 'Writing', 'Argument'],
    isFeatured: false
  },
  {
    id: 'seg-canvas-of-tales',
    title: 'Canvas of Tales',
    gotTitle: '',
    houseId: 'muses',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description:
      'Every picture captures a moment, but the story behind it is yours to tell. Observe the given image carefully, explore the possibilities it presents, and transform your interpretation into an original piece of fiction.',
    rules: [
      'Each participant receives one picture prompt.',
      'Write an original story inspired by the picture.',
      'Word limit: 2,500 words (maximum).',
      'Entries must be in English.',
    ],
    judgingCriteria: ['Creativity', 'Plot', 'Language'],
    tags: ['Online', 'Fiction', 'Writing'],
    isFeatured: false
  },
  {
    id: 'seg-rewrite-the-history',
    title: 'Rewrite the History',
    gotTitle: '',
    houseId: 'muses',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description:
      'Certain moments in history changed the course of the world. Step into the shoes of a reporter who was there — write a news report on one such historic event, as though you were present at the scene.',
    rules: [
      'Each participant will be given one historic event.',
      'Write an original news report from the perspective of a reporter covering the event.',
      'You may take help from news articles and research papers about the event to gather facts and details.',
      'Include a headline, a dateline (place and date) and a clear opening paragraph.',
      'The facts must be correct. Imagined quotes and scenes may be added, but they must not contradict the historical record.',
      'Word limit: 1,500 words (maximum).',
      'Entries must be in English.',
    ],
    judgingCriteria: ['Accuracy', 'Creativity', 'Language'],
    tags: ['Online', 'History', 'Journalism'],
    isFeatured: false
  },
  {
    id: 'seg-album-cover',
    title: 'Album Cover',
    gotTitle: '',
    houseId: 'ccps',
    category: 'Online',
    segmentGroup: 'online',
    prizePool: 'TBD',
    goldDragons: 0,
    teamSize: 'Solo',
    entryFee: '50 TK',
    venue: 'Online Submission',
    date: 'December 26–27, 2026',
    time: 'TBD',
    description:
      'Design the face of a record that never was. Reimagine an album, single or mixtape as sleeve art — your own composition, judged on creativity, and how unmistakably it belongs to the music it wraps.',
    rules: [
      'Entries are judged on creativity, composition, and their relevancy to the music.',
      'The image should be original. Minimal editing is allowed.',
      'One submission per person (JPG/PNG file, 3000 × 3000 pixels).',
      'The album cover can be contradictory to the already existing cover. Singles and mixtapes are also acceptable.',
      'The usage of AI is strictly prohibited. If detected, the submission will be disqualified.',
      'Selected entries will be exhibited on event days.',
    ],
    judgingCriteria: ['Creativity', 'Composition', 'Relevancy to the music'],
    tags: ['Online', 'Design', 'Music'],
    isFeatured: false
  }
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: 'tier-title',
    name: 'Title Sponsor',
    gotTitle: 'The Hand of the King',
    badge: 'Limited Slots',
    description: 'The supreme patron whose banner flies above the Carnaval across every mention of the event — in print, online, and on-ground.',
    slots: 'Limited Brands',
    color: 'from-gold-2 to-gold',
    borderColor: 'border-gold',
    perks: [
      'Official naming rights: the festival is presented as "[Your Brand] presents Carnaval da Chittagong College"',
      'Maximum banner visibility — the most prominent placement across all event banners',
      'Leading shoutout across all official social media promotions, plus a dedicated announcement post',
      'Highest visibility in the official promo video, plus an optional dedicated promotional video for your brand',
      'Logo prominence on all official festival T-shirts and notebooks distributed to every participant',
      'Highest prize naming rights (1st Prize, sponsored by you)',
      'Featured logo placement and acknowledgment on the official event website',
      'Exclusive engagement stall to reach students directly, one-on-one',
      'Sole sponsor featured in the official letter of gratitude, distributed to all institutions and dignitaries',
      'Highest-level access to run independent promotional campaigns across the full festival',
      'Reserved stage time for your representative to address the attendees directly',
      'Dedicated leaflet placed inside every participant gift hamper',
      'Largest share of the interactive pitch segment — around 6 of ~20 participants pitch your brand on stage'
    ]
  },
  {
    id: 'tier-power',
    name: 'Power Sponsor',
    gotTitle: 'The Shield of the Realm',
    badge: 'Limited Slots',
    description: 'The festival carries your brand as "Powered by [Your Brand]" — a leading identity just behind the Title Sponsor across every medium.',
    slots: 'Limited Brands',
    color: 'from-crimson-2 via-gold-2 to-gold',
    borderColor: 'border-crimson',
    perks: [
      'Official naming rights: the festival carries your brand as "Powered by [Your Brand]"',
      'Prominent banner placement across all event banners, just behind the Title Sponsor',
      'Full-featured social media shoutouts, positioned right after the Title Sponsor',
      'Prominent feature in the official event promo video',
      'Prominent logo placement on official festival T-shirts and notebooks',
      'Second-highest prize naming rights (2nd Prize, sponsored by you)',
      'Strong on-ground presence with dedicated promotional activity throughout the grounds',
      'Dedicated engagement stall for direct student interaction',
      'Strong share of the audience-facing promotional segments'
    ]
  },
  {
    id: 'tier-platinum',
    name: 'Platinum Sponsor',
    gotTitle: 'High Valyrian Lords',
    badge: 'Limited Slots',
    description: 'A prestigious partnership with a dedicated workshop stage, prime stall space, and priority visibility across festival media.',
    slots: 'Limited Brands',
    color: 'from-gold-2 via-bone to-gold',
    borderColor: 'border-gold',
    brands: [
      {
        name: 'NCC Bank PLC',
        url: 'https://www.nccbank.com.bd/',
        logo: '/images/sponsors/ncc-bank.png',
      },
      {
        name: 'Pubali Bank PLC',
        url: 'https://www.pubalibangla.com/',
        logo: '/images/sponsors/pubali-bank.png',
      },
    ],
    perks: [
      'A dedicated 20–30 minute workshop/seminar showcasing and promoting your work',
      'Leading logo placement on specific event banners, just behind the Power Sponsor',
      'Full-featured social media recognition, positioned right after the Power Sponsor',
      'Exclusive opportunity to showcase and promote your products among a large, diverse student audience',
      'Prominent logo placement on official festival T-shirts and notebooks',
      'Third-highest prize naming rights (3rd Prize, sponsored by you)',
      'Strong on-ground presence with dedicated promotional activity',
      'Dedicated engagement stall for direct student interaction',
      'Featured slot in the product promotion segment, behind the Power Sponsor',
      'Priority in future collaborations between your company and Chittagong College'
    ]
  },
  {
    id: 'tier-gold',
    name: 'Gold Sponsor',
    gotTitle: 'The Iron Bank',
    badge: 'Limited Slots',
    description: 'A powerful presence offering targeted brand visibility, stall activation, and direct engagement with Chittagong’s finest young minds.',
    slots: 'Limited Brands',
    color: 'from-gold-2 to-ember',
    borderColor: 'border-ember',
    brands: [
      {
        name: 'Jamuna Oil Company Limited',
        url: 'https://jamunaoil.gov.bd/',
        logo: '/images/sponsors/jamuna-oil.png',
        showName: true,
        logoBackground: 'white',
        logoSize: 'large',
        cardStyle: 'plain',
      },
    ],
    perks: [
      'Logo inclusion across selected event banners and key promotional displays throughout the venue',
      'Exclusive stall space at the venue to distribute leaflets and engage students directly',
      'Logo placement on the official festival T-shirts distributed to participants and organizers',
      'Logo placement on official event notepads used during the debate and olympiad segments',
      'Recognition in the official event promo short film alongside top-tier sponsors',
      'Featured logo placement and acknowledgment on the official event website',
      'Optional promotional video showcasing your products across official media channels',
      'Dedicated stage time for your representative to address the audience directly'
    ]
  },
  {
    id: 'tier-cosponsor',
    name: 'Co-Sponsor',
    gotTitle: 'The Royal Guilds & Envoys',
    badge: 'In-Kind / Strategic',
    description: 'Strategic partners powering vital festival infrastructure — ticketing, media coverage, and on-ground experience.',
    slots: 'By Category',
    color: 'from-crimson-2 to-bone-dim',
    borderColor: 'border-crimson-2',
    perks: [
      'Official Ticketing Partner: branded passes, live QR scanning and instant entry management',
      'Official Media Partner: logo on press releases, promo shorts and media coverage',
      'Official Experience Guild: exclusive stall and campus activation rights',
      'Social media and website acknowledgment across official channels',
      'Certificate of Royal Guild Alliance from the Organizing Committee'
    ]
  }
];

export const SMALL_COUNCIL: OrganizerMember[] = [
  {
    id: 'council-6',
    name: 'Mehraj Tajwar',
    gotTitle: '',
    modernRole: '',
    category: 'steward',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: '',
    quote: 'From the first riddle to the final crest — we forge the trials that legends are made of.',
    image: '',
    socials: { email: 'tajwarmht@gmail.com' }
  },
  {
    id: 'council-7',
    name: 'Labib Hasan Mahmud',
    gotTitle: 'General Secretary, CCPAC',
    modernRole: 'General Secretary, CCPAC',
    category: 'guard',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'General Secretary, CCPAC',
    quote: 'Discipline and hospitality are our sacred vows — no warrior shall go unguided at the Citadel.',
    image: '',
    socials: { email: 'labibhasan2900@gmail.com' }
  },
  {
    id: 'council-5',
    name: 'Apurba Das Joy',
    gotTitle: 'Administrative Vice-President, The Muses',
    modernRole: 'Administrative Vice-President, The Muses',
    category: 'steward',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'Administrative Vice-President, The Muses',
    quote: 'Every segment, every stall, every banner — the Citadel shall stand ready for the realm’s brightest minds.',
    image: HOUSE_PORTRAITS.apurba,
    socials: { email: 'apurbasadjoy99@gmail.com' }
  },
  {
    id: 'council-8',
    name: 'Ahnaf Azim',
    gotTitle: 'Vice President, CCDS',
    modernRole: 'Vice President, CCDS',
    category: 'steward',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'Vice President, CCDS',
    quote: 'Let every raven carry the word — from the first banner raised to the last torch lit, the realm shall know of this Carnaval.',
    image: HOUSE_PORTRAITS.azim,
    socials: { email: 'carnavaldactgclg@gmail.com' }
  },
  {
    id: 'council-9',
    name: 'Fariha Marium Masud',
    gotTitle: 'President, CCPS',
    modernRole: 'President, CCPS',
    category: 'steward',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'President, CCPS',
    quote: 'Every champion begins as a name upon a scroll — and no name sworn to this tourney shall ever be misplaced.',
    image: '',
    socials: { email: 'carnavaldactgclg@gmail.com' }
  },
  {
    id: 'council-10',
    name: 'Rajarshi Das Gupta',
    gotTitle: 'President, CCPAC',
    modernRole: 'President, CCPAC',
    category: 'steward',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'President, CCPAC',
    quote: 'Eighteen trials, one grand design — every bout and every round shall fall in its appointed hour.',
    image: HOUSE_PORTRAITS.rajarshi,
    socials: { email: 'carnavaldactgclg@gmail.com' }
  },
  {
    id: 'council-11',
    name: 'Jit Chowdhury',
    gotTitle: 'General Secretary, CCDS',
    modernRole: 'General Secretary, CCDS',
    category: 'guard',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'General Secretary, CCDS',
    quote: 'Stage, gate, and ground — before the first horn sounds, the Citadel itself shall be worthy of its champions.',
    image: '',
    socials: { email: 'carnavaldactgclg@gmail.com' }
  },
  {
    id: 'council-4',
    name: 'Sabbir Hossain',
    gotTitle: 'President, CCDS',
    modernRole: 'President, CCDS',
    category: 'council',
    batch: 'Organizing Committee',
    department: 'Sponsorship Wing, Carnaval da Chittagong College',
    houseAllegiance: 'President, CCDS',
    quote: 'We invite your house to join ours — let us build a partnership that empowers the leaders of tomorrow.',
    image: '',
    socials: { email: 'sabbirhossa711@gmail.com' }
  },
  {
    id: 'council-12',
    name: 'Sudhriti Paul',
    gotTitle: 'President, The Muses',
    modernRole: 'President, The Muses',
    category: 'steward',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'President, The Muses',
    quote: 'Every victory, every song, every face in the crowd — this court shall see them written into legend.',
    image: HOUSE_PORTRAITS.sudhriti,
    socials: { email: 'carnavaldactgclg@gmail.com' }
  },
  {
    id: 'council-13',
    name: 'Khadiza Nower Namira',
    gotTitle: 'Academic Vice-President, The Muses',
    modernRole: 'Academic Vice-President, The Muses',
    category: 'steward',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'Academic Vice-President, The Muses',
    quote: 'A realm is only as strong as its stewardship — every coin shall serve the glory of this gathering.',
    image: HOUSE_PORTRAITS.namira,
    socials: { email: 'carnavaldactgclg@gmail.com' }
  },
  {
    id: 'council-14',
    name: 'Arithra Chowdhury',
    gotTitle: 'Joint Secretary, CCPAC',
    modernRole: 'Joint Secretary, CCPAC',
    category: 'guard',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'Joint Secretary, CCPAC',
    quote: 'Order at the gates makes joy within the walls — every guest shall pass in peace, and leave with honor.',
    image: HOUSE_PORTRAITS.arithra,
    socials: { email: 'carnavaldactgclg@gmail.com' }
  },
  {
    id: 'council-15',
    name: 'Rabab Nayeem Siha',
    gotTitle: 'Vice President, CCPS',
    modernRole: 'Vice President, CCPS',
    category: 'guard',
    batch: 'Organizing Committee',
    department: 'Carnaval da Chittagong College',
    houseAllegiance: 'Vice President, CCPS',
    quote: 'No guest of the Citadel shall want for welcome — bread, warmth, and good cheer await all who gather here.',
    image: '',
    socials: { email: 'carnavaldactgclg@gmail.com' }
  }
];

/* The High Seat — honored alone on the Organizers page, above the council reel. */
export const PROTECTOR_OF_THE_REALM: OrganizerMember = {
  id: 'protector-1',
  name: 'Prof. Mohammad Mozahidul Islam Chowdhury',
  gotTitle: 'Protector of the Realm',
  modernRole: 'Principal, Chittagong College & Chief Patron',
  category: 'advisory',
  batch: 'Government College Leadership',
  department: 'Principal, Chittagong College',
  houseAllegiance: 'Protector of All Four Houses',
  quote: 'Carnaval da Chittagong College gives today’s students the chance to write a chapter of their own.',
  image: '/images/council/principal-mozahidul-islam-chowdhury.webp',
  socials: { email: 'carnavaldactgclg@gmail.com' }
};

export const FEST_SCHEDULE: FestDaySchedule[] = [
  {
    day: 1,
    date: 'Saturday, December 26, 2026',
    title: 'The Gathering of Banners',
    gotTitle: 'Prologue: When the Raven Sings',
    description: 'Reporting opens the morning and the Principal proclaims the festival. The day then belongs to the preliminaries — the Physics and English Olympiads, the National Debate Fest and Macro Photography — before the guest talk and the Qawwali night.',
    events: [
      { time: '7:30–8:30 AM', title: 'Reporting & Registration', venue: 'Main Gate', type: 'ceremony' },
      { time: '8:30–9:15 AM', title: 'Inaugural Ceremony & Principal’s Proclamation', venue: 'Parade Ground', type: 'ceremony' },
      { time: '9:30–11:00 AM', title: 'Physics Olympiad', venue: 'Academic Building', type: 'competition', house: 'House Stark' },
      { time: '9:30 AM–1:30 PM', title: 'National Debate Fest — Preliminary Rounds', venue: 'Academic Building', type: 'competition', house: 'House Lannister' },
      { time: '9:30 AM–2:30 PM', title: 'Macro Photography — On-Spot Session', venue: 'Parade by Lane', type: 'competition', house: 'House Baratheon' },
      { time: '11:30 AM–1:00 PM', title: 'English Olympiad', venue: 'Academic Building', type: 'competition', house: 'House Targaryen' },
      { time: '1:00–1:30 PM', title: 'Lunch & Prayer Break', venue: 'Campus Grounds', type: 'banquet' },
      { time: '1:30–2:00 PM', title: 'Rubik’s Cube — Speed Trial', venue: 'Parade Ground', type: 'competition', house: 'House Stark' },
      { time: '2:00–3:30 PM', title: 'Auditorium Guest Talk — A.S.M Anas Ferdous & Momen Tazwoar Momit', venue: 'Auditorium', type: 'entertainment' },
      { time: '3:30–4:00 PM', title: 'Guest Meet', venue: 'Auditorium', type: 'entertainment' },
      { time: '4:30–8:30 PM', title: 'Mehfil-e-Suroor — Qawwali Night', venue: 'Auditorium', type: 'entertainment' }
    ]
  },
  {
    day: 2,
    date: 'Sunday, December 27, 2026',
    title: 'The Grand Finals & Coronation',
    gotTitle: 'Act II: The Clash of Champions',
    description: 'Finals day: the Physics Auction and the English Team Quiz, the Debate and Chess knockouts, then the Cultural Fest and the coronation of champions.',
    events: [
      { time: '8:00–8:30 AM', title: 'Reporting', venue: 'Main Gate', type: 'ceremony' },
      { time: '8:30 AM', title: 'National Debate Fest — Quarter Finals', venue: 'Academic Building', type: 'competition', house: 'House Lannister' },
      { time: '9:00 AM–12:00 PM', title: 'Physics Auction & English Team Quiz', venue: 'Parade Ground & Academic Building', type: 'competition', house: 'House Stark & House Targaryen' },
      { time: '10:30 AM', title: 'National Debate Fest — Semi Finals', venue: 'Academic Building', type: 'competition', house: 'House Lannister' },
      { time: '11:00 AM', title: 'Chess Tournament — Semi Finals', venue: 'Academic Building', type: 'competition', house: 'House Stark' },
      { time: '12:00 PM', title: 'National Debate Fest — Grand Final', venue: 'Academic Building', type: 'competition', house: 'House Lannister' },
      { time: '12:00 PM', title: 'Chess Tournament — Grand Final', venue: 'Academic Building', type: 'competition', house: 'House Stark' },
      { time: '1:30–2:00 PM', title: 'Lunch Break', venue: 'Campus Grounds', type: 'banquet' },
      { time: '2:00–5:00 PM', title: 'Cultural Fest', venue: 'Parade Ground', type: 'entertainment' },
      { time: '5:00–6:00 PM', title: 'Prize Giving Ceremony & Coronation of Champions', venue: 'Parade Ground', type: 'ceremony' }
    ]
  }
];

export const CAMPUS_LOCATIONS: CampusLocation[] = [
  {
    id: 'loc-main-gate',
    name: 'Main Gate',
    gotAlias: 'The North Gate of the Citadel',
    description: 'The grand entrance to the Chittagong College heritage campus, where banners fly and the realm’s warriors gather each morning.',
    coordinates: { x: 50, y: 8 },
    eventsHosted: ['Sponsor Banners', 'Welcome & Registration']
  },
  {
    id: 'loc-admin-building',
    name: 'Administrative Building',
    gotAlias: 'The Red Keep',
    description: 'The historic heart of the college, where the Principal’s office presides and dignitaries are received during ceremonies.',
    coordinates: { x: 50, y: 30 },
    eventsHosted: ['Guest Reception', 'Dignitary Lounge', 'Official Ceremonies']
  },
  {
    id: 'loc-academic-building',
    name: 'Academic Building',
    gotAlias: 'The Hall of Scrolls & Science',
    description: 'The venerable academic block where the Debate Fest, both Olympiads, the English Team Quiz and the Chess finals unfold in halls of rigorous intellect.',
    coordinates: { x: 35, y: 55 },
    eventsHosted: ['National Debate Fest', 'Physics Olympiad', 'English Olympiad', 'English Team Quiz', 'Chess Finals']
  },
  {
    id: 'loc-parade-ground',
    name: 'Parade Ground',
    gotAlias: 'The Tourney Grounds',
    description: 'The open grounds where the Citadel gathers — opening and closing ceremonies, the Physics Auction, and the coronation of champions.',
    coordinates: { x: 65, y: 60 },
    eventsHosted: ['Opening Ceremony', 'Physics Auction', 'Cultural Fest', 'Closing Ceremony', 'Prize Distribution']
  },
  {
    id: 'loc-parade-lane',
    name: 'Parade by Lane',
    gotAlias: 'The Photographer’s Alley',
    description: 'A scenic lane along the parade grounds, alive with colour and light — home to Macro Photography and Colour Hunt.',
    coordinates: { x: 75, y: 40 },
    eventsHosted: ['Macro Photography', 'Colour Hunt', 'Campus Photo Walks']
  }
];

export const SORTING_QUESTIONS = [
  {
    question: "When a sudden crisis threatens the festival gates, what weapon do you draw first?",
    options: [
      { text: "A razor-sharp argument that disarms every challenger.", houseId: "ccds" },
      { text: "A law of physics and an equation that systematically eliminates the threat.", houseId: "ccpac" },
      { text: "A well-turned phrase that stirs the courage of every soul present.", houseId: "muses" },
      { text: "A sharp eye and a steady lens that captures the truth of the moment.", houseId: "ccps" }
    ]
  },
  {
    question: "In the Great Library of the Citadel, which ancient scroll calls your attention?",
    options: [
      { text: "The Art of Persuasion: How Words Toppled Tyrants without Bloodshed.", houseId: "ccds" },
      { text: "Tome of Celestial Motion, Orbits, and Natural Philosophy.", houseId: "ccpac" },
      { text: "The Ballads of the Frozen Sun: Verses That Awaken Empires.", houseId: "muses" },
      { text: "The Photographer’s Codex: Light, Shadow, and the Decisive Frame.", houseId: "ccps" }
    ]
  },
  {
    question: "What is your greatest ideal in the college community?",
    options: [
      { text: "Truth and relentless intellectual discourse.", houseId: "ccds" },
      { text: "Pioneering scientific discovery and curiosity.", houseId: "ccpac" },
      { text: "Literature, expression, and the magic of language.", houseId: "muses" },
      { text: "Creative vision and the art of seeing differently.", houseId: "ccps" }
    ]
  }
];

export const FAQS = [
  {
    q: "Who is eligible to participate in Carnaval da Chittagong College?",
    a: "The festival brings together more than 1,000 SSC and HSC level students from 25+ institutions across the country, along with 40–50 accompanying teachers and 150–200 guardians."
  },
  {
    q: "What segments can I compete in?",
    a: "The Carnaval hosts seventeen segments across group, solo and online formats: National Debate Fest, Physics Auction and English Team Quiz (group); Physics Olympiad, English Olympiad, Macro Photography and Rubik’s Cube (solo, on-ground); and Chess Tournament and 5 Minute Professor (hosted by CCPAC); Colour Hunt, Album Cover and Movie Poster Design (hosted by CCPS); Defend the Character (hosted by CCDS); and Where Words Bloom, Canvas of Tales, Rewrite the History and Flip the Script (hosted by The Muses). Science Fiction Writing and AI Poster Design also run online."
  },
  {
    q: "When and where is the festival held?",
    a: "Carnaval da Chittagong College takes place on December 26–27, 2026 at the Chittagong College heritage campus in Chawkbazar. Exact segment venues and times have not been announced yet."
  },
  {
    q: "How can my organization become a sponsor?",
    a: "We offer Title, Power, Platinum, Gold and Co-Sponsor tiers with naming rights, banner visibility, stalls, social media recognition and more. Contact the Sponsorship Wing at carnavaldactgclg@gmail.com or +880 1776-810739 to request the full proposal."
  }
];
