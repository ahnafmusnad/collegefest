// src/data/festData.ts
var FEST_METADATA = {
  name: "Carnaval da Chittagong College",
  tagline: "When Winter Descends Upon The Red Citadel, Four Great Houses Clash For Eternal Glory.",
  edition: "Inaugural Edition",
  dates: "December 26\u201327, 2026",
  venue: "Chittagong College Heritage Campus, Chawkbazar, Chittagong",
  registrationOpen: false,
  tickifyLink: "https://tickify.live",
  totalPrizePool: "150,000+ BDT",
  expectedFootfall: "1,000+ Students, Teachers & Guardians",
  participatingInstitutions: "25+ Institutions",
  countdownTarget: "2026-12-26T09:00:00"
};
var SOCIAL_LINKS = [
  { name: "Facebook", url: "https://www.facebook.com/carnavaldacc", icon: "Facebook" },
  { name: "Instagram", url: "https://www.instagram.com/carnaval_da_cc/", icon: "Instagram" },
  { name: "YouTube", url: "#", icon: "Youtube" }
];
var FOUR_HOUSES = [
  {
    id: "ccpac",
    name: "Chittagong College Physics & Astronomy Club (CCPAC)",
    shortName: "Physics & Astronomy",
    houseName: "House Stark",
    motto: "The North Remembers",
    sigil: "The Direwolf",
    iconName: "Cpu",
    logo: "/images/club-logos/ccpac-physics-astronomy.webp",
    colorScheme: {
      primary: "#145e62",
      // Teal
      secondary: "#17686e",
      border: "border-crimson/50",
      glow: "shadow-crimson/40",
      bgGradient: "from-ink-3/80 via-ink-2/90 to-ink/80",
      accent: "text-crimson-2"
    },
    lore: "Founded in 2025, CCPAC is a leading student-led Physics and Astronomy club at Chittagong College, running workshops, competitions and camps. Its members have represented Bangladesh at international science Olympiads, carrying the banner of the Citadel to the world stage.",
    founded: "2025",
    achievements: [
      "Medals & honours at International APhO, EuPhO & IPhO",
      "Recognition at Physics Cup, OWAO & IAO",
      "Multiple national-team selections and honourable mentions"
    ],
    memberCount: 250,
    points: 1310,
    trophiesWon: "25+",
    links: {
      facebook: "https://www.facebook.com/61572631723477/",
      website: "https://ccpac.vercel.app"
    }
  },
  {
    id: "muses",
    name: "Chittagong College English Language & Literature Club \u2014 The Muses (CCELLC)",
    shortName: "The Muses",
    houseName: "House Targaryen",
    motto: "Fire & Blood",
    sigil: "The Three-Headed Dragon",
    iconName: "Music",
    logo: "/images/club-logos/muses-english-literature.webp",
    colorScheme: {
      primary: "#145e62",
      // Teal
      secondary: "#17686e",
      border: "border-crimson/50",
      glow: "shadow-crimson/40",
      bgGradient: "from-ink-3/80 via-ink-2/90 to-ink/80",
      accent: "text-crimson-2"
    },
    lore: "Founded in 2025, The Muses is a 200+ member literary club building creativity and confidence through workshops, writing competitions, public speaking and cultural programmes. The club represents Chittagong College nationally and even collaborated with Memorial University of Newfoundland, Canada on an academic session about higher education abroad.",
    founded: "2025",
    achievements: [
      "QCEC Gold Medal",
      "National English Olympiad Finalist",
      "National representation \u2013 English Speech & National Education Week",
      "Annual Fest \u2013 300+ participants, staged in presence of the Principal",
      "Cultural Event 2026 \u2013 vibrant programme with 150+ students"
    ],
    memberCount: 200,
    points: 1190,
    trophiesWon: "30+",
    /* ✏️ PASTE THE MUSES' OFFICIAL FACEBOOK PAGE + WEBSITE URLS BELOW */
    links: { facebook: "https://www.facebook.com/share/1EENgGUEiU/", instagram: "https://www.instagram.com/ccellc.official?evlk=eTMzYmJ2NzAxOXRr", website: "" }
  },
  {
    id: "ccds",
    name: "Chittagong College Debating Society (CCDS)",
    shortName: "Debating Society",
    houseName: "House Lannister",
    motto: "A Lannister Always Pays His Debts",
    sigil: "The Golden Lion",
    iconName: "Scroll",
    logo: "/images/club-logos/ccds-debating-society.webp",
    colorScheme: {
      primary: "#145e62",
      // Teal
      secondary: "#17686e",
      border: "border-crimson/50",
      glow: "shadow-crimson/40",
      bgGradient: "from-ink-3/80 via-ink-2/90 to-ink/80",
      accent: "text-crimson-2"
    },
    lore: "Forged in the debating chambers of the Red Citadel, House Lannister exists to build a culture of argument and inquiry at Chittagong College. Its debaters have stood tall in national tournaments alongside the country\u2019s established institutions, sharpening critical thinking, research, public speaking and communication on the way to becoming one of Bangladesh\u2019s leading debating societies.",
    founded: "2026",
    achievements: [
      "Champions \u2013 CUSD Nationals 2026",
      "Champions \u2013 CUDS Nationals 2025",
      "Runners-up \u2013 FSET 2025",
      "Semi-Finalists \u2013 CSDS, PUDS & DCU Nationals 2026",
      "Semi-Finalists \u2013 Drishty Debate Championship 2026"
    ],
    memberCount: 140,
    points: 1240,
    trophiesWon: "40+",
    /* ✏️ PASTE CCDS' OFFICIAL FACEBOOK PAGE + WEBSITE URLS BELOW */
    links: { facebook: "https://www.facebook.com/share/1CXnvkWj2J/", instagram: "https://www.instagram.com/chittagongcollege.ds?avpt=MTB3cGZxdTBoYzV3bw==", website: "" }
  },
  {
    id: "ccps",
    name: "Chittagong College Photographic Society (CCPS)",
    shortName: "Photographic Society",
    houseName: "House Baratheon",
    motto: "Ours Is The Fury",
    sigil: "The Crowned Stag",
    iconName: "Shield",
    logo: "/images/club-logos/ccps-photographic-society.webp",
    colorScheme: {
      primary: "#145e62",
      // Teal
      secondary: "#17686e",
      border: "border-crimson/50",
      glow: "shadow-crimson/40",
      bgGradient: "from-ink-3/80 via-ink-2/90 to-ink/80",
      accent: "text-crimson-2"
    },
    lore: "Established in 2026, CCPS has become one of Chittagong College\u2019s most engaging clubs, bringing 100+ photography enthusiasts together through online contests like Capture the Campus and offline sessions, while running weekly and monthly member-exclusive contests that champion creative freedom alongside academic excellence.",
    founded: "2026",
    achievements: [
      "Capture the Campus \u2013 200+ participants with 50+ expressive entries",
      "Monthly photography contests with 50+ photographers, expert judges & prize pools",
      "College archives and social media features amplifying student creativity"
    ],
    memberCount: 100,
    points: 1280,
    trophiesWon: "20+",
    /* ✏️ PASTE CCPS' OFFICIAL FACEBOOK PAGE + WEBSITE URLS BELOW */
    links: { facebook: "https://www.facebook.com/ccpsofficial", instagram: "https://www.instagram.com/ccps.bd", website: "https://ccps.pages.dev/" }
  }
];
var FEST_SEGMENTS = [
  {
    id: "seg-debate-fest",
    title: "National Debate Fest",
    gotTitle: "The Grand Tourney of Silver Tongues",
    houseId: "ccds",
    category: "Debate",
    segmentGroup: "group",
    preRegisterLink: "https://forms.gle/R6gd8VFMWZoty9wh7",
    format: "Bangla Asian Parliamentary",
    prizePool: "Valyrian Steel Crest & Gold Medal",
    goldDragons: 5e3,
    teamSize: "3 Members",
    entryFee: "1260 TK",
    venue: "Chittagong College, Chattogram",
    date: "December 26, 2026",
    time: "TBA",
    description: "\u201CA Lannister always pays his debts.\u201D In this arena, every argument comes with a price. Chittagong College Debating Society (CCDS), representing House Lannister, proudly unveils its flagship group segment \u2014 where teams from institutions across the nation clash in parliamentary battle.",
    categories: [
      "Separate breaks for Inter-School (IS) and Inter-College (IC)",
      "HSC \u201926 batch students are eligible to participate"
    ],
    rules: [
      "Tournament Format: Bangla Asian Parliamentary (3-member teams).",
      "Institutional teams only \u2014 cross-institutional teams are not allowed.",
      "Separate breaks for Inter-School (IS) and Inter-College (IC) divisions.",
      "HSC \u201926 batch students are eligible to participate.",
      "Out-of-station teams: special facilities for teams traveling from outside Chattogram will be announced soon."
    ],
    judgingCriteria: [],
    tags: ["Debate", "National", "Bangla AP", "Flagship"],
    isFeatured: true
  },
  {
    id: "seg-physics-auction",
    title: "Physics Auction",
    gotTitle: "The Throne of Forces: Bid Fast or Fall",
    houseId: "ccpac",
    category: "Science & Tech",
    segmentGroup: "group",
    preRegisterLink: "https://forms.gle/CAVYgcj75Sz7zhF37",
    format: "4 Sealed-Bid Rounds",
    prizePool: "Valyrian Steel Crest",
    goldDragons: 3500,
    teamSize: "3 Members",
    entryFee: "900 TK",
    venue: "Chittagong College",
    date: "December 27, 2026",
    time: "TBA",
    description: "Where bids are blades and every second is a battlefield. Teams from across the nation sit on the Iron Throne of Physics, wagering their wisdom and outsmarting rivals in a fierce contest of strategy and knowledge. Only the sharpest minds will claim the crown.",
    categories: [
      "Junior: Class 8\u201310 & O Levels",
      "Senior: HSC 26, 27, 28 & A Levels"
    ],
    detailSections: [
      {
        title: "The Basics & Syllabus",
        items: [
          "Teams of 3 members.",
          "Every team starts with 1,000 credits.",
          "Win exactly 4 questions: Easy, Medium, Hard, and a Wildcard (any difficulty)."
        ]
      },
      {
        title: "Budget Rules",
        items: [
          "Winning bids are deducted from your 1,000 credits.",
          "Every 2 unspent credits earn 1 point.",
          "After the auction, solve your 4 questions in the time given."
        ]
      },
      {
        title: "How the Auction Works",
        items: [
          "4 Rounds: Easy, Medium, Hard, Wildcard.",
          "Review all questions, then place a sealed bid.",
          "Highest bid wins \u2014 one question per round.",
          "Starting Bids: Easy 50, Medium 100, Hard 200.",
          "Bids go up in multiples of 25."
        ]
      }
    ],
    rules: [],
    judgingCriteria: [
      "Easy: 100 pts",
      "Medium: 250 pts",
      "Hard: 500 pts",
      "Wrong or Unanswered: 0",
      "2 Unspent Credits = 1 pt",
      "Final Score = Answer Points + (Leftover Credits \xF7 2) \u2212 Overspending Penalty"
    ],
    tags: ["Physics", "Auction", "Strategy", "House Stark"],
    isFeatured: true
  },
  {
    id: "seg-team-quiz",
    title: "English Team Quiz",
    gotTitle: "Dracarys \u2014 Words Will Be Your Swords",
    houseId: "muses",
    category: "Language & Literature",
    segmentGroup: "group",
    preRegisterLink: "https://forms.gle/z2Vn68ScancjaRSY6",
    format: "Buzzer Rounds",
    prizePool: "Gold Dragon Crest",
    goldDragons: 3e3,
    teamSize: "3 Members",
    entryFee: "900 TK",
    venue: "Chittagong College",
    date: "December 27, 2026",
    time: "TBA",
    description: "In this arena, only the quickest minds claim the throne. The Muses (CCELLC), representing House Targaryen, unveils its flagship group segment: English Team Quiz. Words will be your swords and literature your battlefield \u2014 only the sharpest readers will outlast the buzzer.",
    categories: [
      "Class 8, 9, 10 & O Levels",
      "HSC 26, HSC 27, HSC 28 & A Levels"
    ],
    rules: [
      "Format: Buzzer Rounds \u2014 first team to buzz gets to answer.",
      "Teams can be formed with any 3 members from any schools or colleges (cross-institutional teams allowed).",
      "Multiple teams allowed, with no repeated members."
    ],
    judgingCriteria: [
      "Points for correct answers",
      "No negative marking"
    ],
    tags: ["English", "Quiz", "Buzzer", "House Targaryen"],
    isFeatured: false
  },
  {
    id: "seg-treasure-hunt",
    title: "Treasure Hunt",
    gotTitle: "The Citadel Quest",
    houseId: "ccpac",
    category: "Gaming & Fun",
    segmentGroup: "group",
    preRegisterLink: "",
    prizePool: "Gold Dragon Crest & Surprises",
    goldDragons: 3e3,
    teamSize: "3 Members",
    entryFee: "Tickify Pass",
    venue: "Chittagong College",
    date: "TBA",
    time: "TBA",
    description: "Riddles, clues and hidden sigils scattered across the historic campus. Teams race from the Main Gate through the courts of the Red Citadel to unearth the hidden treasure.",
    rules: [
      "Clue trail spans the campus \u2014 each solved riddle reveals the next location.",
      "Teams must stay within campus bounds; no restricted buildings.",
      "First team to reach the final treasure wins the crest."
    ],
    judgingCriteria: ["Completion Time (100%)"],
    tags: ["Treasure Hunt", "Riddles", "Campus Race", "Adventure"],
    isFeatured: false
  },
  {
    id: "seg-physics-olympiad",
    title: "Physics Olympiad",
    gotTitle: "Winter Is Coming. And So Is The Challenge.",
    houseId: "ccpac",
    category: "Science & Tech",
    segmentGroup: "solo",
    duration: "1.5 Hours",
    prizePool: "Gold Dragon Crest & Medals",
    goldDragons: 4e3,
    teamSize: "Solo",
    entryFee: "300 TK",
    venue: "Chittagong College",
    date: "December 26, 2026",
    time: "TBA",
    description: "Step beyond the boundaries of imagination and dive into the mysteries of the universe. From the fundamental laws of nature to the wonders of the cosmos, challenge your intellect and prove your mastery of physics. From the North, where knowledge is as sharp as Valyrian steel, House Stark presents its flagship segment \u2014 Physics Olympiad, brought to you by Chittagong College Physics & Astronomy Club (CCPAC).",
    rules: [],
    judgingCriteria: [],
    tags: ["Physics", "Olympiad", "Science", "House Stark"],
    isFeatured: true
  },
  {
    id: "seg-english-olympiad",
    title: "English Olympiad",
    gotTitle: "A Clash of Words: The Battle for the Crown of English",
    houseId: "muses",
    category: "Language & Literature",
    segmentGroup: "solo",
    duration: "1.5 Hours",
    prizePool: "Valyrian Steel Crest & Medals",
    goldDragons: 4e3,
    teamSize: "Solo",
    entryFee: "300 TK",
    venue: "Chittagong College",
    date: "December 26, 2026",
    time: "TBA",
    description: "Representing House Targaryen, The Muses brings you the English Olympiad, a segment built to test the depth of your command over the language. From vocabulary and etymology to literary analysis and creative writing, it challenges participants across every dimension of English.",
    categories: [
      "Junior: Class 8\u201310 & O Levels",
      "Senior: HSC 26, 27, 28 & A Levels"
    ],
    detailSections: [
      {
        title: "Syllabus \u2014 Segment A",
        items: ["Vocabulary", "Etymology (Popular Greek and Latin words)", "Mechanics (Mistake Identification)"]
      },
      {
        title: "Syllabus \u2014 Segment B",
        items: ["Verbal Logic", "Rhetorics", "Re-arrangements"]
      },
      {
        title: "Syllabus \u2014 Segment C",
        items: ["Critical Reading", "Literary Analysis (19th and 20th Century)"]
      },
      {
        title: "Syllabus \u2014 Segment D",
        items: ["Analytical / Creative Essay"]
      }
    ],
    rules: [],
    judgingCriteria: [],
    tags: ["English", "Olympiad", "Literature", "House Targaryen"],
    isFeatured: true
  },
  {
    id: "seg-macro-photography",
    title: "Macro Photography",
    gotTitle: "The Fury of Baratheon Favors the Bold",
    houseId: "ccps",
    category: "Culture & Arts",
    segmentGroup: "solo",
    duration: "5 min / participant",
    format: "Mobile Phones Only",
    prizePool: "Valyrian Steel Crest & Medals",
    goldDragons: 3e3,
    teamSize: "Solo",
    entryFee: "300 TK",
    venue: "Chittagong College, Chattogram",
    date: "December 26, 2026",
    time: "TBA",
    description: "The storm breaks upon the Carnaval, and with it comes a contest of patience, precision, and perspective. Chittagong College Photographic Society, representing House Baratheon, proudly presents Macro Photography \u2014 a solo trial where you stand alone behind the lens and the smallest details become your battlefield. Like the stag and the warhammer, it demands raw strength of vision and a steady hand that never wavers.",
    categories: [
      "Junior: Class 8\u201310 / O-Levels",
      "Senior: HSC 2026, HSC 2027, HSC 2028 / A-Levels"
    ],
    rules: [
      "Around 20 compact-size objects will be spaced and displayed under controlled lighting.",
      "Participants can submit up to 5 pictures (maximum 5 objects chosen per person).",
      "Time limit: 5 minutes per participant.",
      "Participants must use their own devices \u2014 only mobile phones are allowed for this segment.",
      "Submissions will be collected on spot through a Google Form."
    ],
    judgingCriteria: ["Creative vision will be judged highly"],
    tags: ["Photography", "Macro", "Mobile", "House Baratheon"],
    isFeatured: false
  },
  {
    id: "seg-rubiks-cube",
    title: "Rubik\u2019s Cube",
    gotTitle: "The Cube Wars: A Battle of Wits Beyond the Wall",
    houseId: "ccpac",
    category: "Gaming & Fun",
    segmentGroup: "solo",
    prizePool: "TBA",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "300 TK",
    venue: "Chittagong College",
    date: "December 26, 2026",
    time: "TBA",
    description: "A solo Rubik\u2019s Cube competition. The first participant to solve the cube wins.",
    rules: [
      "Participants must bring their own cube.",
      "Magnetic cubes are not allowed."
    ],
    judgingCriteria: ["First to solve"],
    tags: ["Rubik\u2019s Cube", "Puzzle", "Solo"],
    isFeatured: false
  },
  {
    id: "seg-colour-hunt",
    title: "Colour Hunt",
    gotTitle: "",
    houseId: "ccps",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Capture four photographs inspired by your assigned colour.",
    rules: [
      "Colours: blue, green, red, brown, yellow, orange, and pink.",
      "Your assigned colour will be sent to you by email after registration.",
      "Capture 4 photos themed around your assigned colour.",
      "There are no location or object restrictions."
    ],
    detailSections: [
      { title: "Submission Guidelines", items: [
        "Format: JPEG / JPG.",
        "Resolution: 4000 \xD7 3000 pixels.",
        "File naming: NAME_INSTITUTION_MOBILE NO_PHOTO NUMBER_ASSIGNED COLOUR."
      ] },
      { title: "Recognition", items: [
        "Prominent submissions from each colour will be exhibited on event days."
      ] }
    ],
    judgingCriteria: ["Relevance to the assigned colour", "Creativity", "Composition", "Overall impact"],
    tags: ["Online"],
    isFeatured: false
  },
  {
    id: "seg-chess",
    title: "Chess Tournament",
    gotTitle: "The Battle of Minds",
    houseId: "ccpac",
    category: "Gaming & Fun",
    segmentGroup: "online",
    prizePool: "TBA",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Every move matters. Every second counts. Only the sharpest mind will prevail. Get ready to showcase your strategic thinking and compete for the ultimate Chess Champion title. The final checkmate awaits. Bring your best strategies, stay focused, and remember \u2014 in chess, one move can change everything.",
    detailSections: [
      {
        title: "Knockout Stage",
        items: [
          "64 participants compete in a knockout format.",
          "A total of 60 matches will be played; four players qualify for the playoffs.",
          "Time control: 5 minutes with a 5-second increment per move."
        ]
      },
      {
        title: "Playoffs",
        items: [
          "Semi-Final 1: Player 1 vs Player 3.",
          "Semi-Final 2: Player 2 vs Player 4.",
          "Time control: 10 minutes with a 10-second increment per move.",
          "The winners advance to the Grand Final."
        ]
      },
      {
        title: "Grand Final",
        items: [
          "The two semi-final winners compete for the championship.",
          "Time control: 15 minutes with a 10-second increment per move.",
          "The winner is crowned Chess Tournament Champion."
        ]
      }
    ],
    rules: [],
    judgingCriteria: [],
    tags: ["Chess", "Strategy", "Online"],
    isFeatured: false
  },
  {
    id: "seg-science-fiction-writing",
    title: "Science Fiction Writing",
    gotTitle: "",
    houseId: "muses",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Chart the uncharted. A competitive trial of imagination where you build a future, a civilisation, or a machine that does not yet exist \u2014 and make it feel inevitable. The festival\u2019s flagship arena for original science fiction.",
    rules: [
      "Original science fiction stories only.",
      "Maximum word limit: 1,000 words.",
      "Entries may be submitted in English or Bangla.",
      "AI-generated writing will be disqualified.",
      "Multiple entries are allowed."
    ],
    judgingCriteria: [
      "Creativity and originality",
      "Scientific imagination",
      "Storytelling and language"
    ],
    tags: ["Online", "Science Fiction", "Writing"],
    isFeatured: false
  },
  {
    id: "seg-five-minute-professor",
    title: "5 Minute Professor",
    gotTitle: "",
    houseId: "ccpac",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online meeting",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Present a five-minute lecture explaining an assigned physics topic.",
    duration: "5 minutes",
    rules: [
      "Each participant will be assigned a physics-related topic to explain.",
      "Participants will have 5 minutes to deliver their lecture.",
      "Participants may use slides, diagrams, or other visual aids.",
      "The explanation should be scientifically accurate, clear, and engaging.",
      "Participants must present individually without external assistance.",
      "Participants must join the online meeting on time with a stable internet connection.",
      "Exceeding the allotted time may result in penalties."
    ],
    judgingCriteria: [],
    tags: ["Online"],
    isFeatured: false
  },
  {
    id: "seg-scientific-article-writing",
    title: "Scientific Article Writing",
    gotTitle: "The Scroll of Evidence",
    houseId: "ccpac",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Write a concise scientific article on a given theme and submit it digitally. Rigorous research, clear exposition and a scholarly tone decide the winner.",
    rules: [
      "Submit a written article on the announced theme before the deadline.",
      "Articles are checked for originality and academic integrity.",
      "Judged on content depth, clarity, and citation quality."
    ],
    judgingCriteria: ["Content Quality", "Originality", "Clarity & Presentation"],
    tags: ["Online", "Writing", "Science", "Article"],
    isFeatured: false
  },
  {
    id: "seg-movie-poster-design",
    title: "Movie Poster Design",
    gotTitle: "",
    houseId: "ccps",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Details to be announced.",
    rules: [],
    judgingCriteria: [],
    tags: ["Online"],
    isFeatured: false
  },
  {
    id: "seg-ai-poster-design",
    title: "AI Poster Design",
    gotTitle: "",
    houseId: "ccpac",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Details to be announced.",
    rules: [],
    judgingCriteria: [],
    tags: ["Online"],
    isFeatured: false
  },
  {
    id: "seg-where-words-bloom",
    title: "Where Words Bloom",
    gotTitle: "",
    houseId: "muses",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Every poem begins somewhere. We give you the first line \u2014 where it leads is entirely up to you. Take the line provided, let it spark an idea, and weave your thoughts, emotions and imagination into an original poem.",
    rules: [
      "Each participant receives one opening line.",
      "Write an original poem that includes or grows from that line.",
      "Word limit: 200 words (maximum).",
      "Entries must be in English."
    ],
    judgingCriteria: ["Creativity", "Imagery", "Language"],
    tags: ["Online", "Poetry", "Writing"],
    isFeatured: false
  },
  {
    id: "seg-flip-the-script",
    title: "Flip the Script",
    gotTitle: "",
    houseId: "muses",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Every issue has more than one side, and a great speaker can speak for both. Record a short video speech on an assigned topic \u2014 arguing in favor of it for one minute, then against it for the next.",
    duration: "2 minutes (1 minute per side)",
    rules: [
      "Each participant will be given a topic.",
      "Record a 2-minute video: the first minute in favor of the topic, the last minute against it.",
      'Clearly signal the switch between the two sides, for example, "Now, the other side of the story."',
      "The video must be a single continuous take with no cuts, edits, filters or background music.",
      "The speech must be original and delivered in English."
    ],
    judgingCriteria: ["Strength of arguments", "Balance between both sides", "Delivery", "Time management"],
    detailSections: [
      {
        title: "Note on Sharing",
        items: [
          "Submitted videos may be shared on the club\u2019s official social media pages.",
          "Participants who do not want their video shared must inform at the time of submission."
        ]
      }
    ],
    tags: ["Online", "Public Speaking", "Video"],
    isFeatured: false
  },
  {
    id: "seg-defend-the-character",
    title: "Defend the Character",
    gotTitle: "",
    houseId: "ccds",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Details to be announced.",
    rules: [],
    judgingCriteria: [],
    tags: ["Online"],
    isFeatured: false
  },
  {
    id: "seg-canvas-of-tales",
    title: "Canvas of Tales",
    gotTitle: "",
    houseId: "muses",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Every picture captures a moment, but the story behind it is yours to tell. Observe the given image carefully, explore the possibilities it presents, and transform your interpretation into an original piece of fiction.",
    rules: [
      "Each participant receives one picture prompt.",
      "Write an original story inspired by the picture.",
      "Word limit: 2,500 words (maximum).",
      "Entries must be in English."
    ],
    judgingCriteria: ["Creativity", "Plot", "Language"],
    tags: ["Online", "Fiction", "Writing"],
    isFeatured: false
  },
  {
    id: "seg-rewrite-the-history",
    title: "Rewrite the History",
    gotTitle: "",
    houseId: "muses",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Certain moments in history changed the course of the world. Step into the shoes of a reporter who was there \u2014 write a news report on one such historic event, as though you were present at the scene.",
    rules: [
      "Each participant will be given one historic event.",
      "Write an original news report from the perspective of a reporter covering the event.",
      "You may take help from news articles and research papers about the event to gather facts and details.",
      "Include a headline, a dateline (place and date) and a clear opening paragraph.",
      "The facts must be correct. Imagined quotes and scenes may be added, but they must not contradict the historical record.",
      "Word limit: 1,500 words (maximum).",
      "Entries must be in English."
    ],
    judgingCriteria: ["Accuracy", "Creativity", "Language"],
    tags: ["Online", "History", "Journalism"],
    isFeatured: false
  },
  {
    id: "seg-album-cover",
    title: "Album Cover",
    gotTitle: "",
    houseId: "ccps",
    category: "Online",
    segmentGroup: "online",
    prizePool: "TBD",
    goldDragons: 0,
    teamSize: "Solo",
    entryFee: "50 TK",
    venue: "Online Submission",
    date: "December 26\u201327, 2026",
    time: "TBD",
    description: "Design the face of a record that never was. Reimagine an album, single or mixtape as sleeve art \u2014 your own composition, judged on creativity, and how unmistakably it belongs to the music it wraps.",
    rules: [
      "Entries are judged on creativity, composition, and their relevancy to the music.",
      "The image should be original. Minimal editing is allowed.",
      "One submission per person (JPG/PNG file, 3000 \xD7 3000 pixels).",
      "The album cover can be contradictory to the already existing cover. Singles and mixtapes are also acceptable.",
      "The usage of AI is strictly prohibited. If detected, the submission will be disqualified.",
      "Selected entries will be exhibited on event days."
    ],
    judgingCriteria: ["Creativity", "Composition", "Relevancy to the music"],
    tags: ["Online", "Design", "Music"],
    isFeatured: false
  }
];
var SPONSOR_TIERS = [
  {
    id: "tier-title",
    name: "Title Sponsor",
    gotTitle: "The Hand of the King",
    badge: "Limited Slots",
    description: "The supreme patron whose banner flies above the Carnaval across every mention of the event \u2014 in print, online, and on-ground.",
    slots: "Limited Brands",
    color: "from-gold-2 to-gold",
    borderColor: "border-gold",
    perks: [
      'Official naming rights: the festival is presented as "[Your Brand] presents Carnaval da Chittagong College"',
      "Maximum banner visibility \u2014 the most prominent placement across all event banners",
      "Leading shoutout across all official social media promotions, plus a dedicated announcement post",
      "Highest visibility in the official promo video, plus an optional dedicated promotional video for your brand",
      "Logo prominence on all official festival T-shirts and notebooks distributed to every participant",
      "Highest prize naming rights (1st Prize, sponsored by you)",
      "Featured logo placement and acknowledgment on the official event website",
      "Exclusive engagement stall to reach students directly, one-on-one",
      "Sole sponsor featured in the official letter of gratitude, distributed to all institutions and dignitaries",
      "Highest-level access to run independent promotional campaigns across the full festival",
      "Reserved stage time for your representative to address the attendees directly",
      "Dedicated leaflet placed inside every participant gift hamper",
      "Largest share of the interactive pitch segment \u2014 around 6 of ~20 participants pitch your brand on stage"
    ]
  },
  {
    id: "tier-power",
    name: "Power Sponsor",
    gotTitle: "The Shield of the Realm",
    badge: "Limited Slots",
    description: 'The festival carries your brand as "Powered by [Your Brand]" \u2014 a leading identity just behind the Title Sponsor across every medium.',
    slots: "Limited Brands",
    color: "from-crimson-2 via-gold-2 to-gold",
    borderColor: "border-crimson",
    perks: [
      'Official naming rights: the festival carries your brand as "Powered by [Your Brand]"',
      "Prominent banner placement across all event banners, just behind the Title Sponsor",
      "Full-featured social media shoutouts, positioned right after the Title Sponsor",
      "Prominent feature in the official event promo video",
      "Prominent logo placement on official festival T-shirts and notebooks",
      "Second-highest prize naming rights (2nd Prize, sponsored by you)",
      "Strong on-ground presence with dedicated promotional activity throughout the grounds",
      "Dedicated engagement stall for direct student interaction",
      "Strong share of the audience-facing promotional segments"
    ]
  },
  {
    id: "tier-platinum",
    name: "Platinum Sponsor",
    gotTitle: "High Valyrian Lords",
    badge: "Limited Slots",
    description: "A prestigious partnership with a dedicated workshop stage, prime stall space, and priority visibility across festival media.",
    slots: "Limited Brands",
    color: "from-gold-2 via-bone to-gold",
    borderColor: "border-gold",
    perks: [
      "A dedicated 20\u201330 minute workshop/seminar showcasing and promoting your work",
      "Leading logo placement on specific event banners, just behind the Power Sponsor",
      "Full-featured social media recognition, positioned right after the Power Sponsor",
      "Exclusive opportunity to showcase and promote your products among a large, diverse student audience",
      "Prominent logo placement on official festival T-shirts and notebooks",
      "Third-highest prize naming rights (3rd Prize, sponsored by you)",
      "Strong on-ground presence with dedicated promotional activity",
      "Dedicated engagement stall for direct student interaction",
      "Featured slot in the product promotion segment, behind the Power Sponsor",
      "Priority in future collaborations between your company and Chittagong College"
    ]
  },
  {
    id: "tier-gold",
    name: "Gold Sponsor",
    gotTitle: "The Iron Bank",
    badge: "Limited Slots",
    description: "A powerful presence offering targeted brand visibility, stall activation, and direct engagement with Chittagong\u2019s finest young minds.",
    slots: "Limited Brands",
    color: "from-gold-2 to-ember",
    borderColor: "border-ember",
    perks: [
      "Logo inclusion across selected event banners and key promotional displays throughout the venue",
      "Exclusive stall space at the venue to distribute leaflets and engage students directly",
      "Logo placement on the official festival T-shirts distributed to participants and organizers",
      "Logo placement on official event notepads used during the debate and olympiad segments",
      "Recognition in the official event promo short film alongside top-tier sponsors",
      "Featured logo placement and acknowledgment on the official event website",
      "Optional promotional video showcasing your products across official media channels",
      "Dedicated stage time for your representative to address the audience directly"
    ]
  },
  {
    id: "tier-cosponsor",
    name: "Co-Sponsor",
    gotTitle: "The Royal Guilds & Envoys",
    badge: "In-Kind / Strategic",
    description: "Strategic partners powering vital festival infrastructure \u2014 ticketing, media coverage, and on-ground experience.",
    slots: "By Category",
    color: "from-crimson-2 to-bone-dim",
    borderColor: "border-crimson-2",
    perks: [
      "Official Ticketing Partner: branded passes, live QR scanning and instant entry management",
      "Official Media Partner: logo on press releases, promo shorts and media coverage",
      "Official Experience Guild: exclusive stall and campus activation rights",
      "Social media and website acknowledgment across official channels",
      "Certificate of Royal Guild Alliance from the Organizing Committee"
    ]
  }
];
var SMALL_COUNCIL = [
  {
    id: "council-6",
    name: "Mehraj Tajwar",
    gotTitle: "",
    modernRole: "",
    category: "steward",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "",
    quote: "From the first riddle to the final crest \u2014 we forge the trials that legends are made of.",
    image: "",
    socials: { email: "tajwarmht@gmail.com" }
  },
  {
    id: "council-7",
    name: "Labib Hasan Mahmud",
    gotTitle: "General Secretary, CCPAC",
    modernRole: "General Secretary, CCPAC",
    category: "guard",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "General Secretary, CCPAC",
    quote: "Discipline and hospitality are our sacred vows \u2014 no warrior shall go unguided at the Citadel.",
    image: "",
    socials: { email: "labibhasan2900@gmail.com" }
  },
  {
    id: "council-5",
    name: "Apurba Das Joy",
    gotTitle: "Administrative Vice-President, The Muses",
    modernRole: "Administrative Vice-President, The Muses",
    category: "steward",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "Administrative Vice-President, The Muses",
    quote: "Every segment, every stall, every banner \u2014 the Citadel shall stand ready for the realm\u2019s brightest minds.",
    image: "",
    socials: { email: "apurbasadjoy99@gmail.com" }
  },
  {
    id: "council-8",
    name: "Ahnaf Azim",
    gotTitle: "Vice President, CCDS",
    modernRole: "Vice President, CCDS",
    category: "steward",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "Vice President, CCDS",
    quote: "Let every raven carry the word \u2014 from the first banner raised to the last torch lit, the realm shall know of this Carnaval.",
    image: "",
    socials: { email: "carnavaldactgclg@gmail.com" }
  },
  {
    id: "council-9",
    name: "Fariha Marium Masud",
    gotTitle: "President, CCPS",
    modernRole: "President, CCPS",
    category: "steward",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "President, CCPS",
    quote: "Every champion begins as a name upon a scroll \u2014 and no name sworn to this tourney shall ever be misplaced.",
    image: "",
    socials: { email: "carnavaldactgclg@gmail.com" }
  },
  {
    id: "council-10",
    name: "Rajarshi Das Gupta",
    gotTitle: "President, CCPAC",
    modernRole: "President, CCPAC",
    category: "steward",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "President, CCPAC",
    quote: "Eighteen trials, one grand design \u2014 every bout and every round shall fall in its appointed hour.",
    image: "",
    socials: { email: "carnavaldactgclg@gmail.com" }
  },
  {
    id: "council-11",
    name: "Jit Chowdhury",
    gotTitle: "General Secretary, CCDS",
    modernRole: "General Secretary, CCDS",
    category: "guard",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "General Secretary, CCDS",
    quote: "Stage, gate, and ground \u2014 before the first horn sounds, the Citadel itself shall be worthy of its champions.",
    image: "",
    socials: { email: "carnavaldactgclg@gmail.com" }
  },
  {
    id: "council-4",
    name: "Sabbir Hossain",
    gotTitle: "President, CCDS",
    modernRole: "President, CCDS",
    category: "council",
    batch: "Organizing Committee",
    department: "Sponsorship Wing, Carnaval da Chittagong College",
    houseAllegiance: "President, CCDS",
    quote: "We invite your house to join ours \u2014 let us build a partnership that empowers the leaders of tomorrow.",
    image: "",
    socials: { email: "sabbirhossa711@gmail.com" }
  },
  {
    id: "council-12",
    name: "Sudhriti Paul",
    gotTitle: "President, The Muses",
    modernRole: "President, The Muses",
    category: "steward",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "President, The Muses",
    quote: "Every victory, every song, every face in the crowd \u2014 this court shall see them written into legend.",
    image: "",
    socials: { email: "carnavaldactgclg@gmail.com" }
  },
  {
    id: "council-13",
    name: "Khadiza Nower Namira",
    gotTitle: "Academic Vice-President, The Muses",
    modernRole: "Academic Vice-President, The Muses",
    category: "steward",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "Academic Vice-President, The Muses",
    quote: "A realm is only as strong as its stewardship \u2014 every coin shall serve the glory of this gathering.",
    image: "",
    socials: { email: "carnavaldactgclg@gmail.com" }
  },
  {
    id: "council-14",
    name: "Arithra Chowdhury",
    gotTitle: "Joint Secretary, CCPAC",
    modernRole: "Joint Secretary, CCPAC",
    category: "guard",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "Joint Secretary, CCPAC",
    quote: "Order at the gates makes joy within the walls \u2014 every guest shall pass in peace, and leave with honor.",
    image: "",
    socials: { email: "carnavaldactgclg@gmail.com" }
  },
  {
    id: "council-15",
    name: "Rabab Nayeem Siha",
    gotTitle: "Vice President, CCPS",
    modernRole: "Vice President, CCPS",
    category: "guard",
    batch: "Organizing Committee",
    department: "Carnaval da Chittagong College",
    houseAllegiance: "Vice President, CCPS",
    quote: "No guest of the Citadel shall want for welcome \u2014 bread, warmth, and good cheer await all who gather here.",
    image: "",
    socials: { email: "carnavaldactgclg@gmail.com" }
  }
];
var PROTECTOR_OF_THE_REALM = {
  id: "protector-1",
  name: "Prof. Mohammad Mozahidul Islam Chowdhury",
  gotTitle: "Protector of the Realm",
  modernRole: "Principal, Chittagong College & Chief Patron",
  category: "advisory",
  batch: "Government College Leadership",
  department: "Principal, Chittagong College",
  houseAllegiance: "Protector of All Four Houses",
  quote: "Carnaval da Chittagong College gives today\u2019s students the chance to write a chapter of their own.",
  image: "/images/council/principal-mozahidul-islam-chowdhury.webp",
  socials: { email: "carnavaldactgclg@gmail.com" }
};
var FEST_SCHEDULE = [
  {
    day: 1,
    date: "Saturday, December 26, 2026",
    title: "The Gathering of Banners",
    gotTitle: "Prologue: When the Raven Sings",
    description: "The royal opening ceremony, then a full day of trials: the National Debate Fest, the Physics and English Olympiads, Macro Photography and the Rubik\u2019s Cube speed trial. Exact timings are yet to be announced.",
    events: [
      { time: "TBA", title: "Grand Opening Ceremony & Principal\u2019s Proclamation", venue: "Parade Ground", type: "ceremony" },
      { time: "TBA", title: "National Debate Fest", venue: "Academic Building", type: "competition", house: "House Lannister" },
      { time: "TBA", title: "Physics Olympiad", venue: "Academic Building", type: "competition", house: "House Stark" },
      { time: "TBA", title: "English Olympiad", venue: "Academic Building", type: "competition", house: "House Targaryen" },
      { time: "TBA", title: "Macro Photography \u2014 On-Spot Session", venue: "Parade by Lane", type: "competition", house: "House Baratheon" },
      { time: "TBA", title: "Rubik\u2019s Cube \u2014 Speed Trial", venue: "Parade Ground", type: "competition", house: "House Stark" },
      { time: "TBA", title: "Day 1 Prize Distribution", venue: "Parade Ground", type: "ceremony" }
    ]
  },
  {
    day: 2,
    date: "Sunday, December 27, 2026",
    title: "The Grand Finals & Coronation",
    gotTitle: "Act II: The Clash of Champions",
    description: "The Physics Auction and the English Team Quiz take the stage, followed by the closing ceremony and the coronation of champions. Exact timings are yet to be announced.",
    events: [
      { time: "TBA", title: "Physics Auction", venue: "Parade Ground", type: "competition", house: "House Stark" },
      { time: "TBA", title: "English Team Quiz \u2014 Buzzer Rounds", venue: "Academic Building", type: "competition", house: "House Targaryen" },
      { time: "TBA", title: "Closing Ceremony & Coronation of Champions", venue: "Parade Ground", type: "ceremony" }
    ]
  }
];
var CAMPUS_LOCATIONS = [
  {
    id: "loc-main-gate",
    name: "Main Gate",
    gotAlias: "The North Gate of the Citadel",
    description: "The grand entrance to the Chittagong College heritage campus, where banners fly and the realm\u2019s warriors gather each morning.",
    coordinates: { x: 50, y: 8 },
    eventsHosted: ["Treasure Hunt Starting Point", "Sponsor Banners", "Welcome & Registration"]
  },
  {
    id: "loc-admin-building",
    name: "Administrative Building",
    gotAlias: "The Red Keep",
    description: "The historic heart of the college, where the Principal\u2019s office presides and dignitaries are received during ceremonies.",
    coordinates: { x: 50, y: 30 },
    eventsHosted: ["Guest Reception", "Dignitary Lounge", "Official Ceremonies"]
  },
  {
    id: "loc-academic-building",
    name: "Academic Building",
    gotAlias: "The Hall of Scrolls & Science",
    description: "The venerable academic block where the Debate Fest, both Olympiads and the English Team Quiz unfold in halls of rigorous intellect.",
    coordinates: { x: 35, y: 55 },
    eventsHosted: ["National Debate Fest", "Physics Olympiad", "English Olympiad", "English Team Quiz"]
  },
  {
    id: "loc-parade-ground",
    name: "Parade Ground",
    gotAlias: "The Tourney Grounds",
    description: "The open grounds where the Citadel gathers \u2014 opening and closing ceremonies, the Physics Auction, and the coronation of champions.",
    coordinates: { x: 65, y: 60 },
    eventsHosted: ["Opening Ceremony", "Physics Auction", "Closing Ceremony", "Prize Distribution"]
  },
  {
    id: "loc-parade-lane",
    name: "Parade by Lane",
    gotAlias: "The Photographer\u2019s Alley",
    description: "A scenic lane along the parade grounds, alive with colour and light \u2014 home to Macro Photography and Colour Hunt.",
    coordinates: { x: 75, y: 40 },
    eventsHosted: ["Macro Photography", "Colour Hunt", "Campus Photo Walks"]
  }
];
var SORTING_QUESTIONS = [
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
      { text: "The Photographer\u2019s Codex: Light, Shadow, and the Decisive Frame.", houseId: "ccps" }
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
var FAQS = [
  {
    q: "Who is eligible to participate in Carnaval da Chittagong College?",
    a: "The festival brings together more than 1,000 SSC and HSC level students from 25+ institutions across the country, along with 40\u201350 accompanying teachers and 150\u2013200 guardians. Registration is open to all eligible students through Tickify."
  },
  {
    q: "What segments can I compete in?",
    a: "The Carnaval hosts nineteen segments across group, solo and online formats: National Debate Fest, Physics Auction, English Team Quiz and Treasure Hunt (group); Physics Olympiad, English Olympiad, Macro Photography and Rubik\u2019s Cube (solo, on-ground); and Chess Tournament, Scientific Article Writing, 5 Minute Professor (hosted by CCPAC); Colour Hunt, Album Cover and Movie Poster Design (hosted by CCPS); Defend the Character (hosted by CCDS); and Where Words Bloom, Canvas of Tales, Rewrite the History and Flip the Script (hosted by The Muses). Science Fiction Writing and AI Poster Design also run online."
  },
  {
    q: "How do I register for the festival?",
    a: "All festival passes and segment registrations are handled through our official ticketing portal, Tickify. Click the 'Register via Tickify' button on the Home page or 'Register Now' in the navigation bar."
  },
  {
    q: "When and where is the festival held?",
    a: "Carnaval da Chittagong College takes place on December 26\u201327, 2026 at the Chittagong College heritage campus in Chawkbazar. Exact segment venues and times have not been announced yet."
  },
  {
    q: "How can my organization become a sponsor?",
    a: "We offer Title, Power, Platinum, Gold and Co-Sponsor tiers with naming rights, banner visibility, stalls, social media recognition and more. Contact the Sponsorship Wing at carnavaldactgclg@gmail.com or +880 1776-810739 to request the full proposal."
  }
];

// src/data/houseDetails.ts
var HOUSE_DETAILS = {
  /* ─────────────── HOUSE STARK · CCPAC ─────────────── */
  ccpac: {
    code: "CCPAC",
    epithet: "Keepers of the Cold Stars",
    membersLabel: "250+",
    foundingPurpose: "CCPAC was founded in 2025 to give the young scientists of Chittagong College a home beyond the syllabus \u2014 a place to question how the universe works, to train seriously for Physics and Astronomy Olympiads, and to look up at the night sky together. Its founders wanted every curious student, not only the toppers, to have mentors, problem sets and a telescope within reach.",
    pillars: [
      {
        title: "The Olympiad Forge",
        text: "Regular problem-solving sessions and mock rounds that prepare members for national and international Physics and Astronomy Olympiads."
      },
      {
        title: "The Night Watch",
        text: "Observation nights and sky-watching sessions where members learn to find planets, constellations and deep-sky wonders."
      },
      {
        title: "Workshops & Camps",
        text: "Hands-on workshops, talks and camps that turn textbook physics into experiments, discussion and real research curiosity."
      }
    ],
    /* ✏️ REPLACE NAMES + ADD PHOTOS */
    president: {
      name: "Rajarshi Das Gupta",
      role: "President, CCPAC",
      title: "Lord of Winterfell",
      image: "/images/houses/ccpac/president.webp",
      quote: "The universe is the oldest book in the realm \u2014 we simply learn to read it together."
    },
    coreMembers: [
      { name: "Efaj Mahadi Bhuiyan", role: "Vice President", title: "Warden of the North", image: "/images/houses/ccpac/member-1.webp" },
      { name: "Labib Hasan", role: "General Secretary", title: "Maester of the Stars", image: "/images/houses/ccpac/member-2.webp" },
      { name: "Arithra Chowdhury", role: "Joint Secretary", title: "First Ranger", image: "/images/houses/ccpac/member-3.webp" }
    ],
    moments: [
      { img: "/images/houses/ccpac/moment-1.webp", title: "Vigil Under the Stars", caption: "An observation night on the Citadel grounds." },
      { img: "/images/houses/ccpac/moment-2.webp", title: "The Olympiad Forge", caption: "Members training for international Olympiads." },
      { img: "/images/houses/ccpac/moment-3.webp", title: "Hall of Experiments", caption: "A hands-on physics workshop in session." }
    ]
  },
  /* ─────────────── HOUSE TARGARYEN · THE MUSES ─────────────── */
  muses: {
    code: "CCELLC",
    epithet: "Keepers of the Dragon's Word",
    membersLabel: "200+",
    foundingPurpose: "The Muses was founded in 2025 to give Chittagong College's writers, readers and speakers a stage of their own. The club exists to build creativity and confidence in English \u2014 through writing, literature, public speaking and culture \u2014 so that students can carry their voice from the classroom to national platforms and beyond.",
    pillars: [
      {
        title: "The Writing Hall",
        text: "Creative-writing workshops, story and essay competitions, and literary evenings that sharpen every member's pen."
      },
      {
        title: "The Speaker's Stage",
        text: "Public-speaking practice, Olympiad preparation and national speech representation that turn shy voices into confident ones."
      },
      {
        title: "Culture & Alliances",
        text: "Cultural programmes and academic collaborations \u2014 including a session with Memorial University of Newfoundland, Canada."
      }
    ],
    /* ✏️ REPLACE NAMES + ADD PHOTOS */
    president: {
      name: "Sudhriti Paul",
      role: "President, The Muses",
      title: "Dragonlord of the Muses",
      image: "/images/houses/muses/president.webp",
      quote: "A single well-chosen word can set a whole hall on fire."
    },
    coreMembers: [
      { name: "Khadiza Nower Namira", role: "Academic Vice-President", title: "Hand of the Queen", image: "/images/houses/muses/member-1.webp" },
      { name: "Apurba Das Joy", role: "Administrative Vice-President", title: "Master of Scrolls", image: "/images/houses/muses/member-2.webp" },
      { name: "Sheikh Faisal", role: "General Manager", title: "Keeper of the Flame", image: "/images/houses/muses/member-3.webp" }
    ],
    moments: [
      { img: "/images/houses/muses/moment-1.webp", title: "Keepers of the Word", caption: "A literary evening of readings and recitations." },
      { img: "/images/houses/muses/moment-2.webp", title: "The Annual Fest", caption: "300+ participants, staged before the Principal." },
      { img: "/images/houses/muses/moment-3.webp", title: "Voices Across the Sea", caption: "The session with Memorial University, Canada." }
    ]
  },
  /* ─────────────── HOUSE LANNISTER · CCDS ─────────────── */
  ccds: {
    code: "CCDS",
    epithet: "The Silver Tongues of Casterly Rock",
    foundingPurpose: "The Chittagong College Debating Society exists to build a culture of argument and inquiry on campus. It was raised to train students to think critically, research deeply and speak with clarity \u2014 and to carry the Citadel's name into national tournaments, standing shoulder to shoulder with the country's most established institutions.",
    pillars: [
      {
        title: "Parliamentary Battle",
        text: "Regular practice debates in national tournament formats, where motions are argued, rebutted and judged."
      },
      {
        title: "Research & Case-Building",
        text: "Sessions on reading the world \u2014 current affairs, policy and logic \u2014 so every argument is backed by evidence."
      },
      {
        title: "Training the Next Banner",
        text: "Mentoring juniors, adjudication practice and internal tournaments that keep the society's gold flowing to new hands."
      }
    ],
    /* ✏️ REPLACE NAMES + ADD PHOTOS */
    president: {
      name: "Sabbir Hossain",
      role: "President, CCDS",
      title: "Lord of Casterly Rock",
      image: "/images/houses/ccds/president.webp",
      quote: "Every argument is a debt \u2014 and we always pay it in full."
    },
    coreMembers: [
      { name: "Ahnaf Azim", role: "Vice President", title: "Hand of the Lion", image: "/images/houses/ccds/member-1.webp" },
      { name: "Jit Chowdhury", role: "General Secretary", title: "Master of Motions", image: "/images/houses/ccds/member-2.webp" },
      { name: "Fairoj Zahin", role: "Joint Secretary", title: "Keeper of the Gold", image: "/images/houses/ccds/member-3.webp" }
    ],
    moments: [
      { img: "/images/houses/ccds/moment-1.webp", title: "The War of Words", caption: "CCDS debaters at a national tournament." },
      { img: "/images/houses/ccds/moment-2.webp", title: "Crowned Champions", caption: "Lifting the trophy at the CUSD Nationals 2026." },
      { img: "/images/houses/ccds/moment-3.webp", title: "The Training Hall", caption: "An internal practice round on campus." }
    ]
  },
  /* ─────────────── HOUSE BARATHEON · CCPS ─────────────── */
  ccps: {
    code: "CCPS",
    epithet: "The Storm Behind the Lens",
    foundingPurpose: "Established in 2026, the Chittagong College Photographic Society was born to give the campus's photographers a shared lens. It brings enthusiasts together to learn, compete and document college life \u2014 championing creative freedom alongside academic excellence, and making sure the Citadel's finest moments are captured and remembered.",
    pillars: [
      {
        title: "Trials of Light",
        text: "Online contests like Capture the Campus, plus weekly and monthly member-exclusive contests with expert judges and prizes."
      },
      {
        title: "Photo Walks & Sessions",
        text: "Offline sessions and campus photo walks where members learn composition, light and storytelling in the field."
      },
      {
        title: "The Campus Archive",
        text: "Members' work featured in college archives and on social media, preserving the story of the Citadel frame by frame."
      }
    ],
    /* ✏️ REPLACE NAMES + ADD PHOTOS */
    president: {
      name: "Fariha Marium Masud",
      role: "President, CCPS",
      title: "Lord of Storm's End",
      image: "/images/houses/ccps/president.webp",
      quote: "Ours is the fury \u2014 and the patience to wait for the perfect light."
    },
    coreMembers: [
      { name: "Efaj Mahadi Bhuiyan", role: "General Secretary", title: "Keeper of the Archive", image: "/images/houses/ccps/member-1.webp" },
      { name: "Rabab Nayeem Siha", role: "Vice President", title: "Master of Light", image: "/images/houses/ccps/member-2.webp" },
      { name: "Rajdeep Das Neel", role: "Vice President", title: "Herald of the Stag", image: "/images/houses/ccps/member-3.webp" }
    ],
    moments: [
      { img: "/images/houses/ccps/moment-1.webp", title: "Capture the Campus", caption: "200+ participants and 50+ expressive entries." },
      { img: "/images/houses/ccps/moment-2.webp", title: "The Winter Lens", caption: "A campus photo walk through the Citadel." },
      { img: "/images/houses/ccps/moment-3.webp", title: "Monthly Trials", caption: "Judging night of a monthly photography contest." }
    ]
  }
};
HOUSE_DETAILS["the-muses"] = HOUSE_DETAILS.muses;
HOUSE_DETAILS["ccellc"] = HOUSE_DETAILS.muses;
HOUSE_DETAILS["house-arcanum"] = HOUSE_DETAILS.ccpac;
HOUSE_DETAILS["house-melodia"] = HOUSE_DETAILS.muses;
HOUSE_DETAILS["house-veritas"] = HOUSE_DETAILS.ccds;
HOUSE_DETAILS["house-valorous"] = HOUSE_DETAILS.ccps;

// src/data/realmMap.ts
var REALM_NODES = [
  {
    page: "home",
    name: "King's Landing",
    alias: "The Throne",
    blurb: "Seat of the Iron Throne. The grand citadel court where the Carnaval is proclaimed and every saga begins.",
    icon: "Crown",
    x: 58.5,
    y: 39.5,
    lx: 0,
    ly: 9,
    anchor: "bottom",
    kind: "land"
  },
  {
    page: "description",
    name: "Oldtown",
    alias: "The Fest",
    blurb: "The lighthouse city of the maesters. Here the chronicle is kept \u2014 the lore, the decrees and the two-day schedule.",
    icon: "Scroll",
    x: 55.5,
    y: 78,
    lx: -2,
    ly: -11,
    anchor: "top",
    kind: "land"
  },
  {
    page: "clubs",
    name: "The Four Keeps",
    alias: "The 4 Houses",
    blurb: "Winterfell, the lake-crag hold, the western rook and the garden seat \u2014 the four great houses that vie for glory.",
    icon: "Shield",
    x: 20.5,
    y: 31,
    lx: 3.5,
    ly: -8,
    anchor: "top",
    kind: "land"
  },
  {
    page: "segments",
    name: "Ashford Meadow",
    alias: "Tourneys",
    blurb: "The list-field of pavilions and banners where nineteen trials are contested \u2014 debate, science, letters and lens.",
    icon: "Swords",
    x: 34,
    y: 47.5,
    lx: 0,
    ly: 9.5,
    anchor: "bottom",
    kind: "land"
  },
  {
    page: "sponsorships",
    name: "Braavos",
    alias: "Iron Bank",
    blurb: "Across the narrow sea, the Iron Bank receives the realm\u2019s patrons. Pledge gold dragons and your sigil flies here.",
    icon: "Coins",
    x: 82,
    y: 14.5,
    lx: -1,
    ly: 11,
    anchor: "bottom",
    kind: "sea"
  },
  {
    page: "qna",
    name: "The Ravenry",
    alias: "Questions",
    blurb: "The rookery tower where ravens are sent to the Small Council. Ask your question here and read the answers pinned to the board.",
    icon: "Scroll",
    x: 66,
    y: 17.5,
    lx: 0,
    ly: -10.5,
    anchor: "top",
    kind: "land"
  },
  {
    page: "organizers",
    name: "Dragonstone",
    alias: "Small Council",
    blurb: "The volcanic isle where the Small Council convenes \u2014 the stewards, guards and hands who run the Carnaval.",
    icon: "Users",
    x: 89,
    y: 45,
    lx: -3,
    ly: -10,
    anchor: "top",
    kind: "sea"
  }
];
var MAP_ASPECT = 2e3 / 1334;

// src/utils/seo.ts
var SITE_SEO_DEFAULTS = {
  siteName: "Carnaval da Chittagong College",
  shortName: "CDCC Fest 2026",
  siteUrl: "https://carnavaldacc.site",
  defaultImage: "/images/social-share.jpg",
  defaultImageAlt: "Carnaval da Chittagong College \u2014 The Red Citadel under a winter sky",
  locale: "en_US",
  alternateLocale: "",
  winterThemeColor: "#020a0b",
  goldThemeColor: "#0e0a04"
};
var PAGE_SEO_CONFIG = {
  home: {
    path: "/",
    title: "Carnaval da Chittagong College 2026 | CDCC",
    description: "Join Carnaval da Chittagong College on 26\u201327 December 2026 for competitions, culture and events at Chittagong College.",
    keywords: "Carnaval da Chittagong College, CDCC, CDCC Fest 2026, Chittagong College Fest, Chittagong College Winter Fest, Chittagong College, CCPAC, CCELLC, The Muses, CCDS, CCPS, National Debate Fest, Physics Olympiad Bangladesh, English Olympiad, Photography Contest Chattogram, College Festival Bangladesh",
    image: "/images/social-share.jpg",
    imageAlt: "Carnaval da Chittagong College",
    breadcrumbName: "Home"
  },
  qna: {
    path: "/qna",
    title: "Questions & Answers | CDCC 2026",
    description: "Ask the organisers about registration, competitions, venues and the festival schedule.",
    keywords: "CDCC Q&A, Carnaval da Chittagong College Questions, Chittagong College Fest Help, CDCC Registration Help, Ask the Organisers, CDCC FAQ, Fest Queries Chattogram",
    image: "/images/social-share.jpg",
    imageAlt: "Carnaval da Chittagong College",
    breadcrumbName: "Questions & Answers"
  },
  description: {
    path: "/description",
    title: "Schedule & Campus | CDCC 2026",
    description: "Explore the festival schedule and campus information for Carnaval da Chittagong College.",
    keywords: "CDCC Schedule, Carnaval da Chittagong College Dates, Chittagong College Campus Map, December 26 27 2026 Fest, Chawkbazar Chittagong College Event, Parade Ground Chittagong College",
    image: "/images/social-share.jpg",
    imageAlt: "Carnaval da Chittagong College",
    breadcrumbName: "The Citadel Chronicle"
  },
  clubs: {
    path: "/clubs",
    title: "Chittagong College Clubs | CDCC 2026",
    description: "Meet the four Chittagong College clubs organising the festival: CCPAC, CCELLC, CCDS and CCPS.",
    keywords: "Chittagong College Clubs, Chittagong College Physics and Astronomy Club, CCPAC, Chittagong College English Language and Literature Club, The Muses Chittagong College, CCELLC, Chittagong College Debating Society, CCDS, Chittagong College Photographic Society, CCPS, Chittagong College Student Organizations, Four Great Houses CDCC",
    image: "/images/social-share.jpg",
    imageAlt: "Carnaval da Chittagong College",
    breadcrumbName: "The Four Great Houses (Clubs)"
  },
  segments: {
    path: "/segments",
    title: "Competition Segments & Rules | CDCC 2026",
    description: "Browse competition segments, rules and registration details for Carnaval da Chittagong College.",
    keywords: "CDCC Segments, National Debate Fest Chittagong College, Physics Auction, English Team Quiz, Physics Olympiad 2026, English Olympiad 2026, Macro Photography, Treasure Hunt, Colour Hunt, Scientific Article Writing, Academic Meme Contest",
    image: "/images/social-share.jpg",
    imageAlt: "Carnaval da Chittagong College",
    breadcrumbName: "The Tournament Arenas"
  },
  sponsorships: {
    path: "/sponsorships",
    title: "Sponsorships & Partnerships | CDCC 2026",
    description: "Explore sponsorship and partnership opportunities at Carnaval da Chittagong College.",
    keywords: "CDCC Sponsorship, Sponsor Chittagong College Fest, Event Sponsorship Bangladesh, College Festival Brand Partnership Chattogram, Iron Bank CDCC",
    image: "/images/social-share.jpg",
    imageAlt: "Carnaval da Chittagong College",
    breadcrumbName: "Sponsorships & Partners"
  },
  organizers: {
    path: "/organizers",
    title: "Organising Committee | CDCC 2026",
    description: "Meet the organising committee and the Small Council behind Carnaval da Chittagong College.",
    keywords: "CDCC Organizers, Chittagong College Principal, Small Council CDCC, Carnaval da Chittagong College Committee, Chittagong College Student Leaders",
    image: "/images/social-share.jpg",
    imageAlt: "Carnaval da Chittagong College",
    breadcrumbName: "Organizers & Small Council"
  }
};

// src/utils/segments.ts
var SEGMENT_GROUP_KEYS = ["group", "solo", "online"];
var SEGMENT_GROUP_META = {
  group: {
    key: "group",
    label: "Group Segments",
    description: "Team trials contested on the Citadel grounds."
  },
  solo: {
    key: "solo",
    label: "Solo Segments",
    description: "Individual on-ground trials \u2014 champions forged in person."
  },
  online: {
    key: "online",
    label: "Online Segments",
    description: "Submit from anywhere \u2014 judged by scroll and screen."
  }
};
var SEGMENT_GROUP_OPTIONS = SEGMENT_GROUP_KEYS.map((key) => ({
  value: key,
  label: SEGMENT_GROUP_META[key].label
}));
var LEGACY_GROUP_BY_ID = {
  "seg-debate-fest": "group",
  "seg-physics-auction": "group",
  "seg-team-quiz": "group",
  "seg-treasure-hunt": "group",
  "seg-physics-olympiad": "solo",
  "seg-english-olympiad": "solo",
  "seg-macro-photography": "solo",
  "seg-colour-hunt": "online",
  "seg-rubiks-cube": "solo",
  "seg-chess": "online",
  "seg-scientific-article-writing": "online",
  "seg-why-is-it-debatable": "online",
  "seg-explaining-the-theory": "online",
  "seg-story-writing": "online",
  "seg-beyond-the-matrics": "online",
  "seg-scrapbook": "online",
  "seg-academic-meme": "online",
  "seg-where-words-bloom": "online",
  "seg-canvas-of-tales": "online",
  "seg-rewrite-the-history": "online",
  "seg-flip-the-script": "online",
  "seg-defend-the-character": "online"
};
var resolveSegmentGroup = (segment) => {
  const value = segment.segmentGroup;
  if (value === "group" || value === "solo" || value === "online") return value;
  return LEGACY_GROUP_BY_ID[segment.id] ?? "online";
};

// src/content/defaultContent.ts
var DEFAULT_ADJUDICATORS = [
  {
    id: "adjudicator-1",
    name: "ZH Masud",
    institution: "Former Debater, North South University",
    image: "/images/adjudicators/zh-masud.webp",
    achievements: [
      "Double Octo Finalist in Malaysia UADC 2023, 9th Best EFL Speaker",
      "Runner Up HGDC Open 2026",
      "Open Finalist, AUW Marchentity Open",
      "Champion \u09AC\u09BF\u09A4\u09B0\u09CD\u0995 \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6 \u09E8.\u09E6",
      "Open Runner Up HGDC Open 2026"
    ]
  }
];
var DEFAULT_SOLO_PACKAGES = [
  { label: "Any 2 Individual Segments", amount: "400 TK" },
  { label: "Any 3 Individual Segments", amount: "450 TK" },
  { label: "All Individual Segments", amount: "500 TK" }
];
var EMPTY_THEME_COLORS = {
  ink: "",
  ink2: "",
  ink3: "",
  iron: "",
  crimson: "",
  crimson2: "",
  gold: "",
  gold2: "",
  bone: ""
};
var DEFAULT_PAGE_HEROES = {
  clubs: {
    image: "/images/four-houses-heraldry.webp",
    eyebrow: "The Citadel Quadrumvirate",
    title: "The Four Great Houses",
    description: "Four legendary clubs anchor Chittagong College\u2019s student body. Each house bears its own sigil, sacred motto, heroic ancestry, and fierce competitive fire."
  },
  segments: {
    image: "/images/tour.webp",
    eyebrow: "The Citadel Trials of Skill",
    title: "Tourneys & Competitions",
    description: "Eighteen trials, three banners of contest. Choose your ground \u2014 group, solo or online \u2014 read the royal decrees, and register your name on Tickify."
  },
  sponsorships: {
    image: "/images/college-winter-citadel.webp",
    eyebrow: "The Treasuries of the Iron Bank",
    title: "Royal Sponsorships & Partners",
    description: "Align your house and enterprise with a national academic festival at one of Bengal\u2019s most venerable citadels. Command unprecedented brand visibility among 1,000+ bright young minds from 25+ institutions, with a digital reach over 1,000,000+."
  },
  organizers: {
    image: "/images/small-council-chamber.webp",
    eyebrow: "The Citadel High Chamber",
    title: "The Small Council & Organizers",
    description: "Meet the architects, marshals, and visionaries steering Carnaval da Chittagong College. Bound by honor and tireless dedication, they ensure the Citadel stands proud."
  },
  qna: {
    image: "/images/qna-hall.webp",
    eyebrow: "The Raven\u2019s Court",
    title: "Ask the Small Council",
    description: "Confused about registration, rules, venues or the schedule? Send your question to the core organisers \u2014 every answer is published here for the whole realm."
  }
};
var DEFAULT_QNA_SETTINGS = {
  enabled: true,
  closedTitle: "The Raven\u2019s Court is closed",
  closedMessage: "The organisers have closed the Q&A board for now. Please check the FAQs at the bottom of the home page, or reach us at carnavaldactgclg@gmail.com.",
  formTitle: "Send a Raven",
  formIntro: "Ask a question about anything.",
  responseNote: "Answers are usually published within 24\u201348 hours.",
  boardTitle: "Answers from the Council",
  boardIntro: "Every question the committee has answered in public. Search below.",
  emptyState: "No answers have been published yet. Be the first to send a raven \u2014 the Council will answer it here."
};
function buildDefaultContent() {
  const defaults = {
    soloPackages: structuredClone(DEFAULT_SOLO_PACKAGES),
    onlineRosterMigrationDone: true,
    adjudicators: structuredClone(DEFAULT_ADJUDICATORS),
    adjudicatorsEnabled: true,
    cubeAndColourMigrationDone: true,
    chessMigrationDone: true,
    chessOnlineMigrationDone: true,
    onlineWritingRulesMigrationDone: true,
    albumCoverRulesMigrationDone: true,
    onlineHostMigrationDone: true,
    festDatesMigrationDone: true,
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
    sortingQuestions: structuredClone(SORTING_QUESTIONS),
    faqs: structuredClone(FAQS),
    realmNodes: structuredClone(REALM_NODES),
    pageHeroes: structuredClone(DEFAULT_PAGE_HEROES),
    seo: {
      defaults: { ...SITE_SEO_DEFAULTS },
      pages: structuredClone(PAGE_SEO_CONFIG)
    },
    theme: {
      defaultSnow: "gentle",
      colors: { ...EMPTY_THEME_COLORS }
    },
    announcement: { show: false, text: "", link: "", linkLabel: "" },
    qna: structuredClone(DEFAULT_QNA_SETTINGS)
  };
  return structuredClone(defaults);
}
var RETIRED_SEGMENT_IDS = /* @__PURE__ */ new Set(["seg-story-writing", "seg-beyond-the-matrics"]);
var ONLINE_HOST_BY_ID = {
  "seg-chess": "ccpac",
  "seg-scientific-article-writing": "ccpac",
  "seg-five-minute-professor": "ccpac",
  "seg-colour-hunt": "ccps",
  "seg-album-cover": "ccps",
  "seg-movie-poster-design": "ccps",
  "seg-ai-poster-design": "ccpac",
  "seg-defend-the-character": "ccds",
  "seg-science-fiction-writing": "muses",
  "seg-where-words-bloom": "muses",
  "seg-canvas-of-tales": "muses",
  "seg-rewrite-the-history": "muses",
  "seg-flip-the-script": "muses"
};
var FACTORY_SEGMENT_ORDER = FEST_SEGMENTS.map((s) => s.id);
var FACTORY_SEGMENTS_BY_ID = new Map(FEST_SEGMENTS.map((s) => [s.id, s]));
var FACTORY_PRE_REGISTER_LINKS = new Map(
  FEST_SEGMENTS.filter((s) => Boolean(s.preRegisterLink?.trim())).map((s) => [
    s.id,
    s.preRegisterLink.trim()
  ])
);
var LEGACY_SEGMENT_CHECKS = {
  "seg-debate-fest": (s) => !s.format && s.date === "December 26, 2026" && s.entryFee === "Tickify Pass",
  "seg-physics-auction": (s) => s.gotTitle === "The Auction of Wonders" || s.title === "Team Physics Auction",
  "seg-team-quiz": (s) => s.title === "Team Quiz" || s.gotTitle === "The Council of Quick Minds",
  "seg-physics-olympiad": (s) => s.gotTitle === "The Trial of Cosmic Reason" || s.teamSize === "Solo / Duo",
  "seg-english-olympiad": (s) => s.gotTitle === "The Muses\u2019 Written Trial" || s.entryFee === "Tickify Pass",
  "seg-macro-photography": (s) => s.gotTitle === "The Art of the Lens" || s.title === "Macro Photography Contest"
};
var OFFICIAL_ENTRY_FEES = {
  "seg-debate-fest": "1260 TK",
  "seg-physics-auction": "900 TK",
  "seg-team-quiz": "900 TK",
  "seg-physics-olympiad": "300 TK",
  "seg-english-olympiad": "300 TK",
  "seg-macro-photography": "300 TK",
  "seg-rubiks-cube": "300 TK"
};
var PLACEHOLDER_ENTRY_FEES = /* @__PURE__ */ new Set(["", "tba", "tbd", "will be announced soon", "300\u09F3"]);
var segmentOrderIndex = (id) => {
  const index = FACTORY_SEGMENT_ORDER.indexOf(id);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};
var syncSegmentCountInText = (text, count) => {
  if (!text) return text;
  return text.replace(
    /\b(?:\d+|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?)(\s+(?:national\s+|competition\s+|competitive\s+)?(?:segments?|trials?|tourneys?))\b/gi,
    (_match, suffix) => `${count}${suffix}`
  );
};
function normalizeContent(doc) {
  const out = structuredClone(doc);
  delete out.registrationFees;
  if (!Array.isArray(out.soloPackages)) out.soloPackages = structuredClone(DEFAULT_SOLO_PACKAGES);
  if (!Array.isArray(out.adjudicators)) out.adjudicators = structuredClone(DEFAULT_ADJUDICATORS);
  out.adjudicators = out.adjudicators.filter(
    (member) => member.name?.trim() || member.institution?.trim() || member.image?.trim() || member.achievements?.some((achievement) => achievement.trim())
  );
  out.adjudicators = out.adjudicators.map((member) => member.id === "adjudicator-1" && member.name.trim() === "ZH Masud" && !member.image?.trim() ? { ...member, image: "/images/adjudicators/zh-masud.webp" } : member);
  if (typeof out.adjudicatorsEnabled !== "boolean") out.adjudicatorsEnabled = true;
  out.meta.registrationOpen = Boolean(out.meta.registrationOpen);
  out.qna = { ...DEFAULT_QNA_SETTINGS, ...out.qna ?? {} };
  out.qna.enabled = Boolean(out.qna.enabled);
  const LEGACY_QNA_INTROS = [
    "No account needed \u2014 write your question below. The core organising committee reads every raven and publishes the answer on this page.",
    "Write your question below. The core organising committee reads every raven and publishes the answer on this page."
  ];
  if (LEGACY_QNA_INTROS.includes(out.qna.formIntro)) {
    out.qna.formIntro = DEFAULT_QNA_SETTINGS.formIntro;
  }
  if (/Leave an email only if you would also like a direct reply/i.test(out.qna.responseNote)) {
    out.qna.responseNote = DEFAULT_QNA_SETTINGS.responseNote;
  }
  const legacyQna = out.qna;
  delete legacyQna.privacyNote;
  delete legacyQna.categories;
  if (out.pageHeroes?.qna?.image === "/images/small-council-chamber.webp") {
    out.pageHeroes.qna.image = "/images/qna-hall.webp";
  }
  if (!Array.isArray(out.realmNodes)) out.realmNodes = structuredClone(REALM_NODES);
  if (!out.realmNodes.some((n) => n.page === "qna")) {
    const qnaNode = REALM_NODES.find((n) => n.page === "qna");
    if (qnaNode) out.realmNodes = [...out.realmNodes, structuredClone(qnaNode)];
  }
  const HOUSE_ID_MIGRATIONS = {
    "house-arcanum": "ccpac",
    "house-melodia": "muses",
    "house-veritas": "ccds",
    "house-valorous": "ccps"
  };
  const FACTORY_HOUSES_BY_ID = new Map(FOUR_HOUSES.map((h) => [h.id, h]));
  if (Array.isArray(out.houses)) {
    out.houses = out.houses.map((h) => {
      const nextId = HOUSE_ID_MIGRATIONS[h.id] ?? h.id;
      const factoryHouse = FACTORY_HOUSES_BY_ID.get(nextId);
      const mergedLinks = {
        facebook: h.links?.facebook?.trim() || factoryHouse?.links?.facebook || "",
        instagram: h.links?.instagram?.trim() || factoryHouse?.links?.instagram || "",
        website: h.links?.website?.trim() || factoryHouse?.links?.website || ""
      };
      return {
        ...h,
        id: nextId,
        links: mergedLinks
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
  const needsSegmentRewrite = out.segments.some((s) => RETIRED_SEGMENT_IDS.has(s.id));
  out.segments = out.segments.filter((s) => !RETIRED_SEGMENT_IDS.has(s.id)).map((s) => {
    const existingLink = typeof s.preRegisterLink === "string" && s.preRegisterLink.trim().length > 0 ? s.preRegisterLink : "";
    const defaultLink = FACTORY_PRE_REGISTER_LINKS.get(s.id) ?? "";
    const isLegacy = LEGACY_SEGMENT_CHECKS[s.id]?.(s) ?? false;
    const factorySeg = isLegacy ? FACTORY_SEGMENTS_BY_ID.get(s.id) : void 0;
    const base = factorySeg ? structuredClone(factorySeg) : s;
    const group = resolveSegmentGroup(base);
    const venue = group === "online" && base.venue?.trim() === "Chittagong College" ? "Online Submission" : base.venue;
    const officialFee = OFFICIAL_ENTRY_FEES[base.id];
    const entryFee = officialFee && PLACEHOLDER_ENTRY_FEES.has((base.entryFee ?? "").trim().toLowerCase()) ? officialFee : base.entryFee;
    return {
      ...base,
      segmentGroup: group,
      venue,
      entryFee,
      preRegisterLink: existingLink || defaultLink
    };
  });
  if (needsSegmentRewrite) {
    const existing = new Set(out.segments.map((s) => s.id));
    out.segments.push(
      ...FEST_SEGMENTS.filter((s) => s.segmentGroup === "online" && !existing.has(s.id)).map((s) => structuredClone(s))
    );
    out.segments.sort((a, b) => segmentOrderIndex(a.id) - segmentOrderIndex(b.id));
    out.schedule = out.schedule.map((day) => ({
      ...day,
      events: day.events.map((evt) => ({ ...evt, time: "TBA" }))
    }));
  }
  if (!out.cubeAndColourMigrationDone) {
    out.segments = out.segments.map((segment) => {
      if (segment.id !== "seg-colour-hunt") return segment;
      const oldDescription = "A chromatic scavenger chase \u2014 participants hunt and photograph every colour of the spectrum hidden across the grounds. The most complete palette claims glory.";
      const factoryColour = FACTORY_SEGMENTS_BY_ID.get("seg-colour-hunt");
      const isOldCopy = segment.description === oldDescription;
      return {
        ...segment,
        segmentGroup: "online",
        venue: segment.venue === "Chittagong College" ? "Online Submission" : segment.venue,
        ...isOldCopy ? { description: factoryColour.description } : {},
        ...JSON.stringify(segment.rules) === JSON.stringify([
          "A list of target colours is released at the start of the window.",
          "Each colour must be photographed on-spot within the campus.",
          "Points per unique colour; speed breaks ties."
        ]) ? { rules: factoryColour.rules } : {},
        ...JSON.stringify(segment.judgingCriteria) === JSON.stringify(["Colour Completeness (60%)", "Speed (40%)"]) ? { judgingCriteria: factoryColour.judgingCriteria } : {}
      };
    });
    if (!out.segments.some((segment) => segment.id === "seg-rubiks-cube")) {
      const cube = FACTORY_SEGMENTS_BY_ID.get("seg-rubiks-cube");
      if (cube) out.segments.push(structuredClone(cube));
    }
    out.cubeAndColourMigrationDone = true;
  }
  if (!out.chessMigrationDone) {
    const hasChess = out.segments.some((segment) => segment.id === "seg-chess" || /\bchess\b/i.test(segment.title));
    if (!hasChess) {
      const chess = FACTORY_SEGMENTS_BY_ID.get("seg-chess");
      if (chess) out.segments.push(structuredClone(chess));
    }
    out.chessMigrationDone = true;
  }
  if (!out.onlineRosterMigrationDone) {
    const factoryOnline = FEST_SEGMENTS.filter((segment) => segment.segmentGroup === "online");
    const onlineIds = new Set(factoryOnline.map((segment) => segment.id));
    const ground = out.segments.filter((segment) => resolveSegmentGroup(segment) !== "online" && (!onlineIds.has(segment.id) || segment.id === "seg-chess"));
    const updatedGround = ground.map(
      (segment) => ["seg-physics-olympiad", "seg-english-olympiad", "seg-macro-photography", "seg-rubiks-cube"].includes(segment.id) ? { ...segment, entryFee: "300 TK" } : segment
    );
    const keptIds = new Set(updatedGround.map((segment) => segment.id));
    out.segments = [...updatedGround, ...factoryOnline.filter((segment) => !keptIds.has(segment.id)).map((segment) => structuredClone(segment))];
    out.onlineRosterMigrationDone = true;
  }
  if (!out.chessOnlineMigrationDone) {
    out.segments = out.segments.filter((segment) => segment.id !== "seg-online-chess");
    const chessIndex = out.segments.findIndex((segment) => segment.id === "seg-chess");
    let chess;
    if (chessIndex >= 0) {
      const existing = out.segments.splice(chessIndex, 1)[0];
      const fillTba = (value, fallback) => !value?.trim() || /^tba$|^tbd$/i.test(value.trim()) ? fallback : value;
      chess = {
        ...existing,
        segmentGroup: "online",
        venue: fillTba(existing.venue, "Online"),
        date: fillTba(existing.date, "December 26, 2026"),
        time: fillTba(existing.time, "TBD"),
        entryFee: fillTba(existing.entryFee, "50 TK"),
        tags: (existing.tags ?? []).map((tag) => /^solo$/i.test(tag.trim()) ? "Online" : tag)
      };
    } else if (!out.segments.some((segment) => /\bchess\b/i.test(segment.title))) {
      const factoryChess = FACTORY_SEGMENTS_BY_ID.get("seg-chess");
      if (factoryChess) chess = structuredClone(factoryChess);
    }
    if (chess) {
      const anchorIndex = out.segments.findIndex((segment) => segment.id === "seg-colour-hunt");
      out.segments.splice(anchorIndex >= 0 ? anchorIndex + 1 : out.segments.length, 0, chess);
    }
    out.chessOnlineMigrationDone = true;
  }
  if (!out.fiveMinuteProfessorRulesMigrationDone) {
    const factory = FEST_SEGMENTS.find((s) => s.id === "seg-five-minute-professor");
    if (factory) out.segments = out.segments.map((segment) => {
      if (segment.id !== factory.id) return segment;
      return {
        ...segment,
        houseId: segment.houseId?.trim() ? segment.houseId : factory.houseId,
        description: !segment.description?.trim() || segment.description.trim() === "Details to be announced." ? factory.description : segment.description,
        venue: !segment.venue?.trim() || segment.venue.trim() === "Online Submission" ? factory.venue : segment.venue,
        duration: segment.duration?.trim() ? segment.duration : factory.duration,
        rules: segment.rules?.length ? segment.rules : [...factory.rules]
      };
    });
    out.fiveMinuteProfessorRulesMigrationDone = true;
  }
  if (!out.colourHuntRulesMigrationDone) {
    const factory = FEST_SEGMENTS.find((s) => s.id === "seg-colour-hunt");
    if (factory) out.segments = out.segments.map((segment) => {
      if (segment.id !== factory.id) return segment;
      return {
        ...segment,
        houseId: segment.houseId?.trim() ? segment.houseId : factory.houseId,
        description: !segment.description?.trim() || segment.description.trim() === "Details to be announced." ? factory.description : segment.description,
        rules: segment.rules?.length ? segment.rules : [...factory.rules],
        detailSections: segment.detailSections?.length ? segment.detailSections : structuredClone(factory.detailSections),
        judgingCriteria: segment.judgingCriteria?.length ? segment.judgingCriteria : [...factory.judgingCriteria]
      };
    });
    out.colourHuntRulesMigrationDone = true;
  }
  if (!out.onlineWritingRulesMigrationDone) {
    const isPlaceholder = (text) => !text?.trim() || text.trim() === "Details to be announced." || /^tba?d?$/i.test(text.trim());
    out.segments = out.segments.map((segment) => {
      const factory = FACTORY_SEGMENTS_BY_ID.get(segment.id);
      if (!factory) return segment;
      if (![
        "seg-science-fiction-writing",
        "seg-where-words-bloom",
        "seg-canvas-of-tales",
        "seg-rewrite-the-history",
        "seg-flip-the-script"
      ].includes(segment.id)) {
        return segment;
      }
      return {
        ...segment,
        description: isPlaceholder(segment.description) ? factory.description : segment.description,
        rules: segment.rules?.length ? segment.rules : [...factory.rules],
        judgingCriteria: segment.judgingCriteria?.length ? segment.judgingCriteria : [...factory.judgingCriteria],
        detailSections: segment.detailSections?.length ? segment.detailSections : structuredClone(factory.detailSections),
        duration: segment.duration?.trim() ? segment.duration : factory.duration
      };
    });
    out.onlineWritingRulesMigrationDone = true;
  }
  if (!out.onlineWritingRulesMigrationDone || !out.albumCoverRulesMigrationDone) {
    const presentIds = new Set(out.segments.map((segment) => segment.id));
    const missingOnline = FEST_SEGMENTS.filter(
      (segment) => segment.segmentGroup === "online" && !presentIds.has(segment.id)
    );
    if (missingOnline.length > 0) {
      out.segments.push(...missingOnline.map((segment) => structuredClone(segment)));
      out.segments.sort((a, b) => segmentOrderIndex(a.id) - segmentOrderIndex(b.id));
    }
  }
  if (!out.albumCoverRulesMigrationDone) {
    const factory = FACTORY_SEGMENTS_BY_ID.get("seg-album-cover");
    if (factory) {
      out.segments = out.segments.map((segment) => {
        if (segment.id !== factory.id) return segment;
        const isPlaceholder = (text) => !text?.trim() || text.trim() === "Details to be announced." || /^tba?d?$/i.test(text.trim());
        return {
          ...segment,
          description: isPlaceholder(segment.description) ? factory.description : segment.description,
          rules: segment.rules?.length ? segment.rules : [...factory.rules],
          judgingCriteria: segment.judgingCriteria?.length ? segment.judgingCriteria : [...factory.judgingCriteria]
        };
      });
    }
    out.albumCoverRulesMigrationDone = true;
  }
  if (!out.onlineHostMigrationDone) {
    const hasSegment = (id) => out.segments.some((segment) => segment.id === id);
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
  if (!out.festDatesMigrationDone) {
    const SHIFTS = [
      [/December 25–26/g, "December 26\u201327"],
      [/December 25-26/g, "December 26-27"],
      [/25–26/g, "26\u201327"],
      [/25-26/g, "26-27"],
      [/December 25/g, "December 26"],
      [/December 26/g, "December 27"],
      [/Dec 25/g, "Dec 26"],
      [/\b25 December\b/g, "26 December"],
      [/\b26 December\b/g, "27 December"]
    ];
    const shift = (value) => {
      if (!value) return value;
      return SHIFTS.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value);
    };
    out.meta.dates = shift(out.meta.dates);
    if (out.meta.countdownTarget?.startsWith("2026-12-25")) {
      out.meta.countdownTarget = out.meta.countdownTarget.replace("2026-12-25", "2026-12-26");
    }
    out.segments = out.segments.map((segment) => {
      const date = shift(segment.date);
      return date && date !== segment.date ? { ...segment, date } : segment;
    });
    out.schedule = out.schedule.map((day) => ({
      ...day,
      date: shift(day.date) ?? day.date
    }));
    out.festDatesMigrationDone = true;
  }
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
    if (/^Browse all \d+ competition segments at Carnaval da Chittagong College:/i.test(out.seo.pages.segments.description)) {
      out.seo.pages.segments.description = "Browse all competition segments and rulebooks at Carnaval da Chittagong College.";
    } else {
      out.seo.pages.segments.description = syncSegmentCountInText(out.seo.pages.segments.description, liveSegmentCount);
    }
    if (out.seo.pages.segments.keywords === PAGE_SEO_CONFIG.segments.keywords) {
      out.seo.pages.segments.keywords = "CDCC Segments, Carnaval da Chittagong College competitions, rulebooks";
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
      ", and festival lore"
    );
  }
  if (out.seo?.pages?.sponsorships?.description) {
    out.seo.pages.sponsorships.description = out.seo.pages.sponsorships.description.replace(
      /Title,\s*Platinum,\s*and Gold sponsorship tiers/i,
      "Title, Power, Platinum, Gold, and Co-Sponsor tiers"
    );
  }
  if (Array.isArray(out.realmNodes)) {
    out.realmNodes = out.realmNodes.map(
      (node) => node.page === "segments" ? { ...node, blurb: syncSegmentCountInText(node.blurb, liveSegmentCount) } : node
    );
  }
  if (Array.isArray(out.faqs)) {
    out.faqs = out.faqs.map((faq) => ({
      ...faq,
      // Replace the old factory list (which may have a previously synced count)
      // with evergreen copy; custom FAQ answers remain editable.
      a: syncSegmentCountInText(
        /^The Carnaval hosts .+ segments across group, solo and online formats: National Debate Fest, Physics Auction, English Team Quiz and Treasure Hunt \(group\);/i.test(faq.a) ? "Explore the Segments page for the current group, solo and online competitions." : faq.a,
        liveSegmentCount
      ).replace(
        /the 'Official Ticketing Partner' link in the navigation/i,
        "'Register Now' in the navigation bar"
      )
    }));
  }
  if (Array.isArray(out.smallCouncil)) {
    out.smallCouncil = out.smallCouncil.map(
      (m) => m.quote ? { ...m, quote: syncSegmentCountInText(m.quote, liveSegmentCount) } : m
    );
  }
  if (Array.isArray(out.houses)) {
    out.houses = out.houses.map(
      (h) => h.motto === "Lannisters Always Pay Their debt" ? { ...h, motto: "A Lannister Always Pays His Debts" } : h
    );
  }
  return out;
}
var isPlainObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function mergeDeep(base, override) {
  if (override === void 0) return base;
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return override ?? base;
  }
  const out = { ...base };
  for (const key of Object.keys(override)) {
    if (key in out) {
      out[key] = mergeDeep(out[key], override[key]);
    } else {
      out[key] = override[key];
    }
  }
  return out;
}
var THEME_COLOR_CSS_VARS = {
  ink: "--color-ink",
  ink2: "--color-ink-2",
  ink3: "--color-ink-3",
  iron: "--color-iron",
  crimson: "--color-crimson",
  crimson2: "--color-crimson-2",
  gold: "--color-gold",
  gold2: "--color-gold-2",
  bone: "--color-bone"
};
export {
  EMPTY_THEME_COLORS,
  THEME_COLOR_CSS_VARS,
  buildDefaultContent,
  mergeDeep,
  normalizeContent
};
