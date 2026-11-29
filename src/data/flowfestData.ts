export const TICKETS_URL = 'https://dilwado.com';
export const EVENT_DATE_LOCATION = 'Ranchi, India · 400K+ Subs · 10K+ Students';
export const RECAP_YOUTUBE_EMBED_URL = 'https://www.youtube.com/@TitaniumLegends';

export interface StackedPhotoCard {
  id: string;
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
}

export const HERO_STACKED_CARDS: StackedPhotoCard[] = [
  {
    id: 'silver-button',
    src: '/assets/akash/silver-button.jpeg',
    alt: 'YouTube Silver Play Button milestone for crossing 100K+ and scaling to 400K+ subscribers',
    fit: 'cover',
  },
  {
    id: 'bit-win',
    src: '/assets/akash/bit-hackathon-win.jpeg',
    alt: 'Winning 2nd Prize at BIT Mesra Web3 Hackathon competing against MIT, NIT, and IIIT teams',
    fit: 'cover',
  },
  {
    id: 'happy-hack',
    src: '/assets/akash/happy-after-hackathon.jpeg',
    alt: 'Celebration right after winning 2nd Prize at BIT Mesra Web3 Hackathon',
    fit: 'cover',
  },
  {
    id: 'key-speaker',
    src: '/assets/akash/sbu-key-speaker-1.png',
    alt: 'Key Speaker at Sarala Birla University on From Idea to Impact',
    fit: 'cover',
  },
  {
    id: 'sbu-honor',
    src: '/assets/akash/sbu-academic-2026.png',
    alt: 'Certificate of Achievement in Academics conferred by Sarala Birla University on Jan 26, 2026',
    fit: 'contain',
  },
  {
    id: 'dilwado-10k',
    src: '/assets/akash/dilwado-10k.jpeg',
    alt: 'Dilwado.com AICTE-verified EdTech platform crossing 10,000+ student visits',
    fit: 'contain',
  },
];

export const ABOUT_LEFT_PHOTOS = [
  {
    src: '/assets/akash/sbu-key-speaker-1.png',
    alt: 'Akash speaking at Sarala Birla University on From Idea to Impact',
  },
  {
    src: '/assets/akash/prabhat-khabar-work.jpeg',
    alt: 'Akash working at Prabhat Khabar during his Technical SEO Specialist internship',
  },
  {
    src: '/assets/akash/valorant-campus-quest.jpeg',
    alt: 'Hosting Omen by HP Valorant Campus Quest with 500+ gamers',
  },
  {
    src: '/assets/akash/bit-hackathon-win.jpeg',
    alt: 'Winning 2nd Prize at BIT Mesra Web3 Hackathon competing against MIT & NIT',
  },
];

export const ABOUT_RIGHT_PHOTOS = [
  {
    src: '/assets/akash/invited-speaker.jpeg',
    alt: 'Akash invited as guest speaker at Sarala Birla University',
  },
  {
    src: '/assets/akash/cybersecurity-workshop.jpeg',
    alt: 'Training 200+ students in cybersecurity as Student Coordinator',
  },
  {
    src: '/assets/akash/fresher-host.jpeg',
    alt: 'Hosting Sarala Birla University Engineering fresher welcome event',
  },
  {
    src: '/assets/akash/silver-button.jpeg',
    alt: 'YouTube Silver Play Button award for 100K+ -> 400K+ subscribers',
  },
];

export interface SpeakerBioPart {
  text: string;
  strong?: boolean;
}

export interface SpeakerItem {
  id: string;
  category: string;
  name: string;
  colClass: string;
  image: string;
  fit?: 'cover' | 'contain';
  url?: string;
  bio: SpeakerBioPart[];
}

export const SPEAKERS: SpeakerItem[] = [
  {
    id: 'dilwado-venture',
    category: 'EdTech · 10K+ Students',
    name: 'Dilwado.com',
    colClass: '',
    image: '/assets/akash/aicte-approved.jpeg',
    fit: 'contain',
    url: 'https://dilwado.com',
    bio: [
      { text: 'Founded in ' },
      { text: '2020 during BCA 1st Year', strong: true },
      { text: ' — an ' },
      { text: 'AICTE-verified', strong: true },
      { text: ' platform in partnership with the ' },
      { text: 'Govt. of India MSME', strong: true },
      { text: ', shipping 8+ web apps and +20% organic traffic.' },
    ],
  },
  {
    id: 'titanium-legends',
    category: '370K+ Subs · Gaming',
    name: 'Titanium Legends',
    colClass: 'is--3-col',
    image: '/assets/akash/silver-button.jpeg',
    fit: 'cover',
    url: 'https://www.youtube.com/@TitaniumLegends',
    bio: [
      { text: 'Flagship YouTube channel with ' },
      { text: '370K+ subscribers', strong: true },
      { text: ', 4-year ' },
      { text: 'Partner Program', strong: true },
      { text: ' monetization, 5,000+ Discord members, and the official ' },
      { text: 'Silver Play Button', strong: true },
      { text: '.' },
    ],
  },
  {
    id: 'titanium-ji-technical',
    category: '30K+ Subs · Dev & AI',
    name: 'Titanium Ji Tech',
    colClass: 'is--4-col',
    image: '/assets/akash/ai-session-mca.jpeg',
    fit: 'cover',
    url: 'https://www.youtube.com/@titaniumjitechnical',
    bio: [
      { text: 'Educational hub for ' },
      { text: 'coding tutorials', strong: true },
      { text: ', ' },
      { text: 'AI/ML workflows', strong: true },
      { text: ', Prompt Engineering modules, and practical dev tips for ' },
      { text: '30K+ builders', strong: true },
      { text: '.' },
    ],
  },
  {
    id: 'titanium-op-fact-it',
    category: '20K+ Subs · Shorts & Facts',
    name: 'Titanium OP & Fact It',
    colClass: 'is--5-col',
    image: '/assets/akash/reel-31k-win.jpeg',
    fit: 'cover',
    url: 'https://www.youtube.com/@titaniumop',
    bio: [
      { text: 'Combined ' },
      { text: '20K+ community', strong: true },
      { text: ' (Titanium OP 15K+ & Fact It 5K+) fueled by ' },
      { text: '₹31K 1st-prize', strong: true },
      { text: ' short-form storytelling and part of ' },
      { text: '13.7M+ total views', strong: true },
      { text: '.' },
    ],
  },
  {
    id: 'aakashdeep-ngo',
    category: 'Non-Profit · Ranchi',
    name: 'Aakashdeep Foundation',
    colClass: 'is--6-col',
    image: '/assets/akash/iic-motivational-talk.jpeg',
    fit: 'cover',
    url: 'https://aakashdeepfoundation.netlify.app/',
    bio: [
      { text: '“' },
      { text: 'The Light of Knowledge in Every Direction', strong: true },
      { text: '” — grassroots NGO driving rural ' },
      { text: 'education', strong: true },
      { text: ', mobile health camps, and ' },
      { text: '10+ volunteer', strong: true },
      { text: ' eco campaigns.' },
    ],
  },
];

export interface ExpectActivity {
  id: string;
  label: string;
  bgClass: string;
  even: boolean;
  image: string;
  alt: string;
  roleMeta?: string;
}

export const EXPECT_ACTIVITIES: ExpectActivity[] = [
  {
    id: 'exp-dilwado',
    label: 'Founder @ Dilwado.com',
    bgClass: 'is--first',
    even: false,
    image: '/assets/akash/dilwado-10k.jpeg',
    alt: 'Dilwado.com platform serving over 10,000 students with AICTE verification',
    roleMeta: 'Feb 2020–Present · AICTE & Govt. MSME · 8+ Web Apps · +35% AI Course Completion',
  },
  {
    id: 'exp-aiml',
    label: 'AI / ML & Full-Stack',
    bgClass: 'is--pink',
    even: true,
    image: '/assets/akash/sih-internal-round.jpeg',
    alt: 'Full-Stack and AI/ML systems engineering including EndoTwin, FraudGuard Pro, and GhostPen',
    roleMeta: '20+ Builds · React · Next.js · Python · FastAPI · PINN · OpenCV · Gemini · Kotlin',
  },
  {
    id: 'exp-google',
    label: 'Google Ambassador',
    bgClass: 'is--mango',
    even: false,
    image: '/assets/akash/google-ambassador-top3.jpeg',
    alt: 'Google Student Ambassador ranked Top 3 in Jharkhand at Sarala Birla University',
    roleMeta: '2023–2024 · Top 3 Jharkhand · Sole SBU GSC Lead · 12+ Events · +40% Engagement',
  },
  {
    id: 'exp-seo',
    label: 'SEO @ Prabhat Khabar',
    bgClass: 'is--yellow',
    even: true,
    image: '/assets/akash/prabhat-khabar-offer.jpeg',
    alt: 'Paid SEO Specialist Internship at Prabhat Khabar driving 20% organic traffic lift',
    roleMeta: 'Jul 2024 · +20% Organic Traffic · JSON-LD · Gemini, Copilot & Perplexity Entity SEO',
  },
  {
    id: 'exp-speaking',
    label: 'Events & Mentorship',
    bgClass: 'is--last',
    even: false,
    image: '/assets/akash/sbu-key-speaker-1.png',
    alt: 'Key Speaker at SBU Idea to Impact and host of Tech Pragati 2026',
    roleMeta: 'Tech Pragati ’26 (1000+) · 300+ Mentored · 200+ Cyber Trained · 500+ Valorant Quest',
  },
];

export interface OrganizerItem {
  id: string;
  name: string;
  role?: string;
  image: string;
  fit?: 'cover' | 'contain';
  year?: string;
  badge?: string;
  tag?: string;
  institution?: string;
  summary?: string;
}

export const ORGANIZERS: OrganizerItem[] = [
  {
    id: 'tech-pragati',
    name: 'Host · Tech Pragati ’26',
    role: '1,000+ Students · 50+ Inst.',
    image: '/assets/akash/tech-pragati-2026.jpg',
    fit: 'cover',
    year: '2026',
    institution: 'Sarala Birla University',
    badge: 'Flagship Fest Host',
    tag: 'University Mega Fest',
    summary:
      'Anchored & hosted the flagship techno-cultural festival Tech Pragati 2026, leading a student delegation of 1,000+ attendees from 50+ universities across Eastern India.',
  },
  {
    id: 'idea-impact',
    name: 'Key Speaker · SBU ’26',
    role: 'From Idea to Impact · IIC',
    image: '/assets/akash/sbu-key-speaker-2.png',
    fit: 'cover',
    year: '2026',
    institution: 'Institution’s Innovation Council (IIC)',
    badge: 'Keynote Speaker',
    tag: 'Mentorship & Keynote',
    summary:
      'Delivered keynote talk on "From Idea to Impact" to 200+ engineering and MCA scholars, demonstrating rapid prototyping, GenAI integration, and startup launch strategy.',
  },
  {
    id: 'gsa-rank',
    name: 'GSA Top 3 Jharkhand',
    role: 'Google Student Ambassador',
    image: '/assets/akash/google-ambassador-rank.jpeg',
    fit: 'contain',
    year: '2024',
    institution: 'Google Student Ambassador Program',
    badge: 'Ranked Top 3 in State',
    tag: 'Global Tech Lead',
    summary:
      'Ranked amongst the Top 3 Google Student Ambassadors across Jharkhand, spearheading technical study jams, Gemini workshops, and community hack days.',
  },
  {
    id: 'sih-coord',
    name: 'MCA SPC & SIH Coord',
    role: '300+ Student Coordinator',
    image: '/assets/akash/spc-mca-selected.jpeg',
    fit: 'cover',
    year: '2025',
    institution: 'Student Placement Council · SIH',
    badge: 'Placement Coordinator',
    tag: 'Student Governance',
    summary:
      'Elected MCA Student Placement Coordinator & Smart India Hackathon internal university organizer, coordinating corporate recruitment drives and hackathon teams for 300+ students.',
  },
  {
    id: 'mca-spc',
    name: 'SIC Workshop Convener',
    role: 'Startup Innovation Cell',
    image: '/assets/akash/sic-convener.jpeg',
    fit: 'cover',
    year: '2024',
    institution: 'Startup Innovation Cell (SIC)',
    badge: 'Council Convener',
    tag: 'Startup & Incubation',
    summary:
      'Convened university-wide entrepreneurship bootcamps, IP awareness drives, and venture pitching clinics with university leadership and regional founders.',
  },
  {
    id: 'deputy-head-boy',
    name: 'Deputy Head Boy',
    role: 'Loyola Convent School ’21',
    image: '/assets/akash/school-leadership.jpeg',
    fit: 'contain',
    year: '2021',
    institution: 'Loyola Convent School',
    badge: 'Elected Head Boy',
    tag: 'School Foundation',
    summary:
      'Elected Deputy Head Boy, House Prefect, and Class Monitor at Loyola Convent School; disciplined leadership foundation symbolized by the iconic gold-plated brass appointment badges.',
  },
];

export interface TweetItem {
  id: string;
  image: string;
  alt: string;
  publication?: string;
  headline?: string;
  date?: string;
  tag?: string;
  badge?: string;
  summary?: string;
}

export const FLOWFEST_TWEETS: TweetItem[] = [
  {
    id: 'proof-newspaper',
    image: '/assets/akash/bit-hackathon-press.jpeg',
    alt: 'Newspaper Headline: Sarala Birla University team secured 2nd Prize at BIT Mesra Web3 Hackathon competing against MIT, NIT & IIIT.',
    publication: 'Dainik Jagran · Prabhat Khabar · Hindustan',
    headline: 'Statewide Press: 2nd Prize @ BIT Mesra Web3 Hackathon',
    date: 'May 2025',
    tag: 'Front Page Press',
    badge: 'Statewide Dailies',
    summary:
      'Featured prominently across top state dailies (Dainik Jagran, Prabhat Khabar, Hindustan) after Sarala Birla University team clinched 2nd Prize at the BIT Mesra Web3 National Hackathon competing against MIT, NIT, and IIIT finalists.',
  },
  {
    id: 'proof-vc',
    image: '/assets/akash/vc-praise.jpeg',
    alt: 'Honored & praised by Vice Chancellor Prof. Dr. Jeganathan Chockalingam at Sarala Birla University for hackathon victory.',
    publication: 'Vice-Chancellor’s Secretariat · SBU Official',
    headline: 'Executive Felicitation by SBU Vice-Chancellor',
    date: 'May 2025',
    tag: 'University Honor',
    badge: 'VC Commendation',
    summary:
      'Personally honored and commended by Vice-Chancellor Prof. Dr. Jeganathan Chockalingam in the executive council chamber for bringing institutional glory and academic recognition to Sarala Birla University.',
  },
  {
    id: 'proof-sbu-republic',
    image: '/assets/akash/sbu-academic-2026.png',
    alt: 'Certificate of Achievement in Academics conferred by Sarala Birla University on Republic Day, Jan 26, 2026.',
    publication: 'Sarala Birla University Republic Day Ceremony',
    headline: 'Certificate of Academic Excellence 2026',
    date: 'Jan 26, 2026',
    tag: 'Academic Distinction',
    badge: 'Republic Day Honors',
    summary:
      'Conferred the official Certificate of Achievement in Academics on Republic Day 2026 before faculty and university dignitaries in recognition of exceptional academic merit throughout the MCA program.',
  },
  {
    id: 'proof-yt-100k',
    image: '/assets/akash/youtube-100k-cert.jpeg',
    alt: 'Official YouTube 1 Lakh Subscribers milestone certificate alongside 400K+ total subscribers and 13.7M+ views.',
    publication: 'YouTube Creator Awards · Google LLC',
    headline: 'YouTube Silver Creator Award (100K+ → 400K+)',
    date: '2024',
    tag: 'Creator Accreditation',
    badge: '100K+ Milestone',
    summary:
      'Official creator certificate commemorating crossing 100,000 subscribers; part of Akash’s digital media ecosystem encompassing 400,000+ cumulative followers and over 13.7 Million video impressions.',
  },
  {
    id: 'proof-isro',
    image: '/assets/akash/isro-cert.jpeg',
    alt: 'Indian Space Research Organization (ISRO) National Hackathon official participation & achievement certificate.',
    publication: 'Indian Space Research Organisation (ISRO)',
    headline: 'ISRO National Space Hackathon Accreditation',
    date: '2024',
    tag: 'National Competition',
    badge: 'ISRO Certified',
    summary:
      'National innovation accreditation issued by the Indian Space Research Organisation (ISRO) for advanced algorithm design and geospatial computational research.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  paragraphs: SpeakerBioPart[][];
  hasTicketCta?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'education-certs',
    question: 'What is your education & certification record?',
    paragraphs: [
      [
        { text: 'Pursuing ' },
        { text: 'MCA (2024–2026)', strong: true },
        { text: ' at ' },
        { text: 'Sarala Birla University, Ranchi', strong: true },
        { text: ' (serving as Student Placement Coordinator), following a ' },
        { text: 'BCA with Distinction (2021–2024)', strong: true },
        { text: ' and schooling at ' },
        { text: 'Loyola Convent School (2009–2021)', strong: true },
        { text: ' as Elected Deputy Head Boy.' },
      ],
      [
        { text: 'Verified credentials include ' },
        { text: 'NPTEL IIT Kharagpur Java (86% Elite + Silver)', strong: true },
        { text: ', Prompt Engineering for GenAI (2025), NPTEL Cybersecurity & Privacy, ' },
        { text: 'Cisco Networking', strong: true },
        { text: ', AWS Cloud Computing, Google Ads Search, and HackerRank C# & CSS.' },
      ],
    ],
  },
  {
    id: 'tech-stack',
    question: 'What is your Full-Stack & AI/ML technical stack?',
    paragraphs: [
      [
        { text: 'Languages & Web: ' },
        { text: 'JavaScript, Python, Java, Kotlin, TypeScript, C#, HTML5, CSS3', strong: true },
        { text: ' across ' },
        { text: 'React, Next.js, Node.js, Express.js, FastAPI, Flutter, PostgreSQL, MongoDB, Firebase', strong: true },
        { text: ', Prisma ORM, Docker & Kubernetes.' },
      ],
      [
        { text: 'AI / ML & Vision: ' },
        { text: 'OpenAI, Google Gemini API, Hugging Face, PyTorch, TensorFlow, LangChain, OpenCV, MediaPipe', strong: true },
        { text: ', Physics-Informed Neural Networks (PINN) & Federated Learning.' },
      ],
    ],
  },
  {
    id: 'dilwado-aicte',
    question: 'How did Dilwado.com reach AICTE & 10,000+ students?',
    hasTicketCta: true,
    paragraphs: [
      [
        { text: 'Launched during ' },
        { text: '1st year of BCA in Feb 2020', strong: true },
        { text: ', Dilwado.com grew without paid ads to ' },
        { text: '10,000+ students served', strong: true },
        { text: ' across 8+ web apps (course management, certification tools, career portal & AI-personalized learning boosting completion by 35%).' },
      ],
      [
        { text: 'Formally ' },
        { text: 'verified by AICTE', strong: true },
        { text: ' with an official ' },
        { text: 'Ministry of MSME, Govt. of India', strong: true },
        { text: ' internship partnership.' },
      ],
    ],
  },
  {
    id: 'youtube-empire',
    question: 'How does the 400K+ YouTube content empire work?',
    paragraphs: [
      [
        { text: 'Four active, monetized ' },
        { text: 'YouTube Partner Program', strong: true },
        { text: ' channels totaling ' },
        { text: '400K+ subscribers and 13.7M+ views', strong: true },
        { text: ': Titanium Legends (370K+ Gaming & 5K+ Discord), Titanium Ji Technical (30K+ Dev & AI tutorials), Titanium OP (15K+ Shorts & Comedy), and Fact It (5K+ Curiosity).' },
      ],
    ],
  },
  {
    id: 'daily-rhythm',
    question: 'What is a typical day outside shipping code?',
    paragraphs: [
      [
        { text: '6:00 AM Morning Ritual: ' },
        { text: 'Chai, code reviews & 400K+ community check-in.', strong: true },
        { text: ' · ' },
        { text: '9:00 AM–6:00 PM Building Mode: ', strong: true },
        { text: 'Dilwado dev, AI experiments & video production.' },
      ],
      [
        { text: '8:00–10:00 PM Gaming Time: ' },
        { text: 'Valorant sessions with Akashवाणी lo-fi radio in the background', strong: true },
        { text: ' · ' },
        { text: '10:00 PM–12:00 AM Night Owl: ', strong: true },
        { text: 'Brainstorming, writing my first Prompt Engineering book, and crafting poetic AI prompts.' },
      ],
    ],
  },
  {
    id: 'seo-ai-identity',
    question: 'Why call yourself an SEO Specialist in the AI era?',
    paragraphs: [
      [
        { text: '“I didn’t just optimize a website — ' },
        { text: 'I optimized my identity.', strong: true },
        { text: '” Through technical SEO, JSON-LD structured data, and Entity SEO, ' },
        { text: 'Google Search, Gemini, Copilot, Perplexity, Grok & Meta AI', strong: true },
        { text: ' recognize Akash Kumar Singh accurately as a verified entity — sharpened during my paid SEO Specialist internship at ' },
        { text: 'Prabhat Khabar (+20% organic growth)', strong: true },
        { text: '.' },
      ],
    ],
  },
];
