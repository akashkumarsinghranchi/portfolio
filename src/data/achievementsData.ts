export type GalleryCategory =
  | 'All'
  | 'Events'
  | 'Awards'
  | 'Hackathons'
  | 'Leadership'
  | 'Business'
  | 'Work'
  | 'Certifications'
  | 'Milestones';

export interface AchievementGalleryItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<GalleryCategory, 'All'>;
  year: string;
  location?: string;
  type: 'image' | 'pdf';
  src: string;
  previewImage: string;
  highlight?: boolean;
  isDocument?: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Hackathons',
  'Awards',
  'Events',
  'Leadership',
  'Business',
  'Certifications',
  'Work',
  'Milestones',
];

export const FULL_ACHIEVEMENTS_GALLERY: AchievementGalleryItem[] = [
  {
    id: 'tech-pragati-2026',
    title: 'Hosted Tech Pragati 2026',
    description:
      'Hosted the biggest tech and cultural fest of Sarala Birla University, Ranchi (27–28 Feb 2026) welcoming 1,000+ students from 50+ institutions pan-India for hackathons, robo battles, tech talks, esports gaming, band battles & celebrity night.',
    category: 'Events',
    year: '2026',
    location: 'SBU, Ranchi',
    type: 'image',
    src: '/assets/akash/tech-pragati-2026.jpg',
    previewImage: '/assets/akash/tech-pragati-2026.jpg',
    highlight: true,
  },
  {
    id: 'sbu-academic-2026',
    title: 'Certificate of Achievement in Academics',
    description:
      'Honored with teammates Rakesh Kumar and Kunal Shahdeo on Republic Day (Jan 26, 2026) at Sarala Birla University, guided by Vice Chancellor Prof. Dr. Jeganathan Chockalingam, Dr. Pradeep Verma, Dr. Samantha, and Registrar Prof. Dr. S. B. Dandin.',
    category: 'Awards',
    year: '2026',
    location: 'SBU, Ranchi',
    type: 'image',
    src: '/assets/akash/sbu-academic-2026.png',
    previewImage: '/assets/akash/sbu-academic-2026.png',
    highlight: true,
    isDocument: true,
  },
  {
    id: 'silver-button',
    title: 'YouTube Silver Play Button (100K+ -> 400K+)',
    description:
      'Earned the official YouTube Silver Play Button for crossing 100K subscribers on Titanium Legends and scaling a 4-channel creator empire to 400K+ subscribers and 13.7M+ views.',
    category: 'Awards',
    year: '2024',
    location: 'YouTube Partner Program',
    type: 'image',
    src: '/assets/akash/silver-button.jpeg',
    previewImage: '/assets/akash/silver-button.jpeg',
    highlight: true,
  },
  {
    id: 'bit-hackathon-win',
    title: '2nd Prize — BIT Mesra Web3 Hackathon',
    description:
      'Won 2nd Prize at BIT Mesra Web3 Hackathon competing against teams from elite institutes including MIT, NITs, and IIITs.',
    category: 'Hackathons',
    year: '2024',
    location: 'BIT Mesra, Ranchi',
    type: 'image',
    src: '/assets/akash/bit-hackathon-win.jpeg',
    previewImage: '/assets/akash/bit-hackathon-win.jpeg',
    highlight: true,
  },
  {
    id: 'bit-hackathon-press',
    title: 'Newspaper Headline — BIT Mesra Victory',
    description:
      'Featured across newspaper headlines for securing 2nd Prize at BIT Mesra Web3 Hackathon while representing Sarala Birla University.',
    category: 'Hackathons',
    year: '2024',
    location: 'Ranchi Press',
    type: 'image',
    src: '/assets/akash/bit-hackathon-press.jpeg',
    previewImage: '/assets/akash/bit-hackathon-press.jpeg',
    isDocument: true,
  },
  {
    id: 'bit-hackathon-prize',
    title: 'BIT Mesra Hackathon — Trophy & Certificate',
    description:
      'Official prize trophy and certificate for winning 2nd place in BIT Mesra Web3 Hackathon.',
    category: 'Hackathons',
    year: '2024',
    location: 'BIT Mesra',
    type: 'image',
    src: '/assets/akash/bit-hackathon-prize.jpeg',
    previewImage: '/assets/akash/bit-hackathon-prize.jpeg',
  },
  {
    id: 'bit-hackathon-sbu',
    title: 'Team SBU — BIT Hackathon Web3 Podium',
    description:
      'Our team securing 2nd Prize representing Sarala Birla University at BIT Mesra Hackathon.',
    category: 'Hackathons',
    year: '2024',
    location: 'SBU / BIT Mesra',
    type: 'image',
    src: '/assets/akash/bit-hackathon-sbu.jpeg',
    previewImage: '/assets/akash/bit-hackathon-sbu.jpeg',
  },
  {
    id: 'vc-praise',
    title: 'Commended by Vice Chancellor — SBU',
    description:
      'Personally congratulated by Vice Chancellor Prof. Dr. Jeganathan Chockalingam for winning 2nd Prize at BIT Mesra Web3 Hackathon.',
    category: 'Hackathons',
    year: '2024',
    location: 'SBU Campus',
    type: 'image',
    src: '/assets/akash/vc-praise.jpeg',
    previewImage: '/assets/akash/vc-praise.jpeg',
  },
  {
    id: 'avishkaar-top10',
    title: 'Avishkaar Season 3 — Top 10 (Rank 6)',
    description:
      'Team AIRAVAT representing SBU Ranchi secured Rank 6 nationwide (Top 10) in the 24-hour national hackathon by AITAM, competing against 500+ teams, 1,200+ participants, and 200+ project submissions.',
    category: 'Hackathons',
    year: '2025',
    location: 'AITAM / National',
    type: 'image',
    src: '/assets/akash/avishkaar-top10.jpeg',
    previewImage: '/assets/akash/avishkaar-top10.jpeg',
    highlight: true,
    isDocument: true,
  },
  {
    id: 'anveshana-2025',
    title: 'Anveshana 2025-26 Semifinalist',
    description:
      'Selected among top few from 6,400+ ideas and 7,200+ participants in Agastya International Foundation competition (Team: Akash Kumar Singh & Chandra Bhushan Kr. Singh, guided by Dr. Biswarup Samanta & Dr. Priyanka Srivastava).',
    category: 'Hackathons',
    year: '2025',
    location: 'Agastya Intl. Foundation',
    type: 'image',
    src: '/assets/akash/anveshana.jpeg',
    previewImage: '/assets/akash/anveshana.jpeg',
    highlight: true,
    isDocument: true,
  },
  {
    id: 'sih-selected',
    title: 'Smart India Hackathon 2025 — Team Airavat',
    description:
      'Selected to represent Sarala Birla University at Smart India Hackathon (SIH) 2025 under Swadeshi Innovation.',
    category: 'Hackathons',
    year: '2025',
    location: 'SBU, Ranchi',
    type: 'image',
    src: '/assets/akash/sih-selected.jpeg',
    previewImage: '/assets/akash/sih-selected.jpeg',
    isDocument: true,
  },
  {
    id: 'sih-message',
    title: 'SIH 2025 Selection Confirmation',
    description:
      'Official confirmation message for getting shortlisted and selected for Smart India Hackathon 2025.',
    category: 'Hackathons',
    year: '2025',
    location: 'SIH 2025',
    type: 'image',
    src: '/assets/akash/sih-message.jpeg',
    previewImage: '/assets/akash/sih-message.jpeg',
    isDocument: true,
  },
  {
    id: 'isro-cert',
    title: 'ISRO National Hackathon Certificate',
    description:
      'Official certificate from Indian Space Research Organization (ISRO) for participating in national hackathon.',
    category: 'Hackathons',
    year: '2024',
    location: 'ISRO',
    type: 'image',
    src: '/assets/akash/isro-cert.jpeg',
    previewImage: '/assets/akash/isro-cert.jpeg',
    isDocument: true,
  },
  {
    id: 'happy-after-hackathon',
    title: 'Victory Celebration After BIT Hackathon',
    description:
      'Candid celebration right after winning 2nd Prize at the BIT Mesra Web3 Hackathon.',
    category: 'Hackathons',
    year: '2024',
    location: 'Ranchi',
    type: 'image',
    src: '/assets/akash/happy-after-hackathon.jpeg',
    previewImage: '/assets/akash/happy-after-hackathon.jpeg',
  },
  {
    id: 'aicte-approved',
    title: 'AICTE-Approved Internship Platform — Dilwado.com',
    description:
      'Dilwado.com earned AICTE approval and Govt. of India Ministry of MSME collaboration for student internships and skilling.',
    category: 'Business',
    year: '2024',
    location: 'AICTE / MSME',
    type: 'image',
    src: '/assets/akash/aicte-approved.jpeg',
    previewImage: '/assets/akash/aicte-approved.jpeg',
    highlight: true,
    isDocument: true,
  },
  {
    id: 'dilwado-10k',
    title: 'Dilwado.com Crossed 10,000+ Student Visits',
    description:
      'Major EdTech milestone: Dilwado.com surpassed 10,000+ visits with +20% organic traffic growth and 8+ web apps shipped.',
    category: 'Business',
    year: '2024',
    location: 'dilwado.com',
    type: 'image',
    src: '/assets/akash/dilwado-10k.jpeg',
    previewImage: '/assets/akash/dilwado-10k.jpeg',
    isDocument: true,
  },
  {
    id: 'dilwado-app-live',
    title: 'Dilwado.com Web & App Ecosystem Live',
    description:
      'Live launch showcase of the Dilwado.com EdTech learning & internship ecosystem.',
    category: 'Business',
    year: '2024',
    location: 'dilwado.com',
    type: 'image',
    src: '/assets/akash/dilwado-app-live.jpg',
    previewImage: '/assets/akash/dilwado-app-live.jpg',
    isDocument: true,
  },
  {
    id: 'uthoob-playstore',
    title: 'First Android App "Uthoob" on Play Store',
    description:
      'Published my first Android Java application on Google Play Store, followed later by Akash Dictionary, WallIT 4K Live, and YouPlay.',
    category: 'Business',
    year: '2023',
    location: 'Google Play Store',
    type: 'image',
    src: '/assets/akash/uthoob-playstore.jpeg',
    previewImage: '/assets/akash/uthoob-playstore.jpeg',
    isDocument: true,
  },
  {
    id: 'reel-31k-win',
    title: '1st Prize ₹31,000 Cash — Rejoice Reel Contest',
    description:
      'Won ₹31,000 cash 1st Prize for "Best of SBU Campus Life", selected from 150+ entries and awarded by the Vice Chancellor.',
    category: 'Awards',
    year: '2024',
    location: 'SBU, Ranchi',
    type: 'image',
    src: '/assets/akash/reel-31k-win.jpeg',
    previewImage: '/assets/akash/reel-31k-win.jpeg',
    highlight: true,
  },
  {
    id: 'reel-31k-cert',
    title: 'Official ₹31K Prize Certificate — SBU Rejoice',
    description:
      'Official award certificate for securing 1st Prize (₹31,000 cash) in the Rejoice Reel Making Competition.',
    category: 'Awards',
    year: '2024',
    location: 'SBU, Ranchi',
    type: 'image',
    src: '/assets/akash/reel-31k-cert.jpeg',
    previewImage: '/assets/akash/reel-31k-cert.jpeg',
    isDocument: true,
  },
  {
    id: 'youtube-100k-cert',
    title: 'YouTube 1 Lakh (100K+) Subscribers Letter',
    description:
      'Official congratulatory award letter from YouTube upon passing 100,000 subscribers on Titanium Legends.',
    category: 'Awards',
    year: '2024',
    location: 'YouTube',
    type: 'image',
    src: '/assets/akash/youtube-100k-cert.jpeg',
    previewImage: '/assets/akash/youtube-100k-cert.jpeg',
    isDocument: true,
  },
  {
    id: 'silver-button-closeup',
    title: 'Silver Play Button Plaque Closeup',
    description:
      'Framed YouTube Silver Creator Award plaque celebrating passing 100,000 subscribers.',
    category: 'Awards',
    year: '2024',
    location: 'YouTube',
    type: 'image',
    src: '/assets/akash/silver-button-closeup.jpg',
    previewImage: '/assets/akash/silver-button-closeup.jpg',
  },
  {
    id: 'youtube-5-years',
    title: '5+ Years YouTube Creator Journey (13.7M+ Views)',
    description:
      'Milestone marking 5+ years creating across Titanium Legends (370K+), Titanium Ji Technical (30K+), Titanium OP (15K+), and Fact It (5K+).',
    category: 'Milestones',
    year: '2020–2026',
    location: '4 YouTube Channels',
    type: 'image',
    src: '/assets/akash/youtube-5-years.jpeg',
    previewImage: '/assets/akash/youtube-5-years.jpeg',
    isDocument: true,
  },
  {
    id: 'google-ambassador-selected',
    title: 'Selected: Google Student Ambassador (SBU Lead)',
    description:
      'Selected as the sole Google Student Ambassador Lead for Sarala Birla University, organizing 12+ tech events and boosting engagement 40%.',
    category: 'Leadership',
    year: '2023–2024',
    location: 'Google · SBU',
    type: 'image',
    src: '/assets/akash/google-ambassador-selected.jpeg',
    previewImage: '/assets/akash/google-ambassador-selected.jpeg',
    highlight: true,
    isDocument: true,
  },
  {
    id: 'google-ambassador-top3',
    title: 'Google Student Ambassador — Top 3 in Jharkhand',
    description:
      'Ranked Top 3 in Jharkhand State leaderboard for Student Ambassador campus leadership performance.',
    category: 'Leadership',
    year: '2024',
    location: 'Jharkhand State',
    type: 'image',
    src: '/assets/akash/google-ambassador-top3.jpeg',
    previewImage: '/assets/akash/google-ambassador-top3.jpeg',
    isDocument: true,
  },
  {
    id: 'google-ambassador-rank',
    title: 'Jharkhand Leaderboard Recognition — Google',
    description:
      'Official state leaderboard recognition for campus impact and technical workshops.',
    category: 'Leadership',
    year: '2024',
    location: 'Google India',
    type: 'image',
    src: '/assets/akash/google-ambassador-rank.jpeg',
    previewImage: '/assets/akash/google-ambassador-rank.jpeg',
    isDocument: true,
  },
  {
    id: 'gdsc-outreach',
    title: 'GDSC Social Media Outreach Head (2023–2024)',
    description:
      'Served on the core Google Developer Student Clubs team as Social Media Outreach Head at SBU.',
    category: 'Leadership',
    year: '2023–2024',
    location: 'GDSC SBU',
    type: 'image',
    src: '/assets/akash/gdsc-outreach.jpeg',
    previewImage: '/assets/akash/gdsc-outreach.jpeg',
    isDocument: true,
  },
  {
    id: 'spc-mca',
    title: 'Student Placement Coordinator (SPC) — MCA',
    description:
      'Represented MCA cohorts for corporate relations, placement drives, and career workshops at SBU.',
    category: 'Leadership',
    year: '2024',
    location: 'SBU, Ranchi',
    type: 'image',
    src: '/assets/akash/spc-mca.jpeg',
    previewImage: '/assets/akash/spc-mca.jpeg',
  },
  {
    id: 'spc-mca-selected',
    title: 'Appointed SPC for MCA Program',
    description:
      'Official appointment as Student Placement Coordinator for Master of Computer Applications at Sarala Birla University.',
    category: 'Leadership',
    year: '2024',
    location: 'SBU, Ranchi',
    type: 'image',
    src: '/assets/akash/spc-mca-selected.jpeg',
    previewImage: '/assets/akash/spc-mca-selected.jpeg',
    isDocument: true,
  },
  {
    id: 'sbu-key-speaker-1',
    title: 'Key Speaker — From Idea to Impact (SBU ’26)',
    description:
      'Invited by the Department of Pharmacy, SBU to keynote "From Idea to Impact: Navigating the Startup Ecosystem."',
    category: 'Events',
    year: '2026',
    location: 'SBU, Ranchi',
    type: 'image',
    src: '/assets/akash/sbu-key-speaker-1.png',
    previewImage: '/assets/akash/sbu-key-speaker-1.png',
    highlight: true,
  },
  {
    id: 'sbu-key-speaker-2',
    title: 'Startup Ecosystem Session Highlights',
    description:
      'Guiding students through practical startup steps from ideation to product launch in Jharkhand.',
    category: 'Events',
    year: '2026',
    location: 'SBU, Ranchi',
    type: 'image',
    src: '/assets/akash/sbu-key-speaker-2.png',
    previewImage: '/assets/akash/sbu-key-speaker-2.png',
  },
  {
    id: 'invited-speaker',
    title: 'Invited Campus Guest Speaker — SBU',
    description:
      'Delivering practical advice on entrepreneurship, AI tools, and building products in college.',
    category: 'Events',
    year: '2024–2026',
    location: 'SBU Auditorium',
    type: 'image',
    src: '/assets/akash/invited-speaker.jpeg',
    previewImage: '/assets/akash/invited-speaker.jpeg',
  },
  {
    id: 'iic-motivational-talk',
    title: 'Motivational Talk — Institution’s Innovation Council',
    description:
      'Invited by IIC at Sarala Birla University to address students on building innovation mindset and careers.',
    category: 'Events',
    year: '2024',
    location: 'IIC SBU',
    type: 'image',
    src: '/assets/akash/iic-motivational-talk.jpeg',
    previewImage: '/assets/akash/iic-motivational-talk.jpeg',
  },
  {
    id: 'iic-talk-invite',
    title: 'IIC Speaker Invitation & Honor',
    description:
      'Invited as speaker by Sarala Birla University Institution’s Innovation Council (IIC) for entrepreneurship mentorship.',
    category: 'Events',
    year: '2024',
    location: 'IIC SBU',
    type: 'image',
    src: '/assets/akash/iic-talk-invite.jpeg',
    previewImage: '/assets/akash/iic-talk-invite.jpeg',
    isDocument: true,
  },
  {
    id: 'motivational-talk',
    title: 'Entrepreneurship & Career Mentorship Talk (300+)',
    description:
      'Addressed 300+ students sharing actionable playbooks on full-stack building and hackathons.',
    category: 'Events',
    year: '2024',
    location: 'SBU',
    type: 'image',
    src: '/assets/akash/motivational-talk.jpeg',
    previewImage: '/assets/akash/motivational-talk.jpeg',
  },
  {
    id: 'ai-session-mca',
    title: 'Hosted AI Business Session for MCA Batches',
    description:
      'Conducted hands-on session on building businesses using AI for MCA 1st-year & final-year students.',
    category: 'Events',
    year: '2024',
    location: 'SBU',
    type: 'image',
    src: '/assets/akash/ai-session-mca.jpeg',
    previewImage: '/assets/akash/ai-session-mca.jpeg',
  },
  {
    id: 'cybersecurity-workshop',
    title: 'Cybersecurity Workshop — 200+ Students Trained',
    description:
      'Hosted comprehensive campus cybersecurity workshop as Student Coordinator of SBU Coding Club.',
    category: 'Events',
    year: '2023',
    location: 'SBU',
    type: 'image',
    src: '/assets/akash/cybersecurity-workshop.jpeg',
    previewImage: '/assets/akash/cybersecurity-workshop.jpeg',
  },
  {
    id: 'valorant-campus-quest',
    title: 'Omen by HP Valorant Campus Quest (500+ Gamers)',
    description:
      'Organized large-scale campus esports tournament partnering with Omen by HP for 500+ participants.',
    category: 'Events',
    year: '2023',
    location: 'SBU Campus',
    type: 'image',
    src: '/assets/akash/valorant-campus-quest.jpeg',
    previewImage: '/assets/akash/valorant-campus-quest.jpeg',
    isDocument: true,
  },
  {
    id: 'sic-convener',
    title: 'Student Convener of SIC & First Workshop',
    description:
      'Served as Student Convener of Startup Innovation Cell and organized its inaugural campus workshop alongside NIT Jamshedpur sessions.',
    category: 'Events',
    year: '2024',
    location: 'SBU',
    type: 'image',
    src: '/assets/akash/sic-convener.jpeg',
    previewImage: '/assets/akash/sic-convener.jpeg',
    isDocument: true,
  },
  {
    id: 'fresher-host',
    title: 'Hosted Engineering Freshers Event — SBU',
    description:
      'Organized and hosted SBU Engineering department fresher event as Student Coordinator & PR Lead.',
    category: 'Events',
    year: '2023',
    location: 'SBU',
    type: 'image',
    src: '/assets/akash/fresher-host.jpeg',
    previewImage: '/assets/akash/fresher-host.jpeg',
  },
  {
    id: 'sih-coordinator-paper',
    title: 'SIH Coordinator Featured in Press',
    description:
      'Served as Student Coordinator for Smart India Hackathon with official press recognition.',
    category: 'Events',
    year: '2024',
    location: 'SBU',
    type: 'image',
    src: '/assets/akash/sih-coordinator-paper.jpeg',
    previewImage: '/assets/akash/sih-coordinator-paper.jpeg',
    isDocument: true,
  },
  {
    id: 'sih-internal-round',
    title: 'Coordinated SBU First Internal SIH Round (300+)',
    description:
      'Led first internal campus Smart India Hackathon screening round evaluating projects across 300+ student participants.',
    category: 'Events',
    year: '2024',
    location: 'SBU',
    type: 'image',
    src: '/assets/akash/sih-internal-round.jpeg',
    previewImage: '/assets/akash/sih-internal-round.jpeg',
  },
  {
    id: 'nptel-java-86',
    title: 'NPTEL Programming in Java — 86% (Elite + Silver)',
    description:
      'Achieved 86% Elite + Silver medal certification (Top 5% of candidates) in IIT Kharagpur NPTEL Java course.',
    category: 'Certifications',
    year: '2024',
    location: 'IIT Kharagpur / NPTEL',
    type: 'image',
    src: '/assets/akash/nptel-java-86.jpeg',
    previewImage: '/assets/akash/nptel-java-86.jpeg',
    isDocument: true,
  },
  {
    id: 'nptel-cyber-pdf',
    title: 'NPTEL Cybersecurity & Privacy Certificate (PDF)',
    description:
      'Completed NPTEL Elite certification in advanced Cybersecurity & Privacy concepts and methodologies.',
    category: 'Certifications',
    year: '2024',
    location: 'NPTEL / IIT-NIT',
    type: 'pdf',
    src: '/assets/akash/cert-nptel-cyber.pdf',
    previewImage: '/assets/akash/cybersecurity-cert.jpeg',
    highlight: true,
    isDocument: true,
  },
  {
    id: 'cisco-cert-pdf',
    title: 'Cisco Networking Basics Certificate (PDF)',
    description:
      'Official Cisco Networking Academy verification in networking infrastructure and security protocols.',
    category: 'Certifications',
    year: '2024',
    location: 'Cisco Networking Academy',
    type: 'pdf',
    src: '/assets/akash/cert-cisco.pdf',
    previewImage: '/assets/akash/cybersecurity-cert.jpeg',
    isDocument: true,
  },
  {
    id: 'cybersecurity-cert',
    title: 'Cybersecurity Training & Workshop Certificate',
    description:
      'Certificate recognizing technical cybersecurity training and student workshop leadership.',
    category: 'Certifications',
    year: '2023',
    location: 'SBU Coding Club',
    type: 'image',
    src: '/assets/akash/cybersecurity-cert.jpeg',
    previewImage: '/assets/akash/cybersecurity-cert.jpeg',
    isDocument: true,
  },
  {
    id: 'prabhat-khabar-offer',
    title: 'Paid SEO Specialist Offer — Prabhat Khabar',
    description:
      'Secured paid internship as SEO Specialist at Prabhat Khabar, driving +20% organic traffic via technical SEO & analytics.',
    category: 'Work',
    year: '2024',
    location: 'Prabhat Khabar',
    type: 'image',
    src: '/assets/akash/prabhat-khabar-offer.jpeg',
    previewImage: '/assets/akash/prabhat-khabar-offer.jpeg',
    isDocument: true,
  },
  {
    id: 'prabhat-khabar-work',
    title: 'On Duty at Prabhat Khabar Headquarters',
    description:
      'Implementing technical SEO improvements, JSON-LD entity signals, and content analytics workflows.',
    category: 'Work',
    year: '2024',
    location: 'Prabhat Khabar, Ranchi',
    type: 'image',
    src: '/assets/akash/prabhat-khabar-work.jpeg',
    previewImage: '/assets/akash/prabhat-khabar-work.jpeg',
  },
  {
    id: 'school-leadership',
    title: 'Monitor → Prefect → Elected Deputy Head Boy',
    description:
      'Foundation of leadership at Loyola Convent School (2009–2021): Class Monitor -> House Prefect -> Elected Deputy Head Boy.',
    category: 'Milestones',
    year: '2009–2021',
    location: 'Loyola Convent School',
    type: 'image',
    src: '/assets/akash/school-leadership.jpeg',
    previewImage: '/assets/akash/school-leadership.jpeg',
  },
];

export type ProjectCategory =
  | 'All'
  | 'AI & Machine Learning'
  | 'Web Applications'
  | 'Mobile Apps'
  | 'Tools & Education'
  | 'Certifications';

export interface DetailedProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: 'live' | 'active' | 'hackathon' | 'published' | 'forked' | 'certified';
  description: string;
  features: string[];
  tech: string;
  github?: string;
  live?: string;
  playstore?: string;
  accent: string;
  highlight?: boolean;
}

export const DETAILED_PROJECTS: DetailedProject[] = [
  {
    id: 'dilwado',
    title: 'Dilwado.com',
    subtitle: 'AICTE & MSME EdTech Platform',
    category: 'Web Applications',
    status: 'live',
    description:
      'Flagship AICTE-verified EdTech & career platform in partnership with Ministry of MSME, Govt. of India — serving 10,000+ students across 8+ web apps with AI personalized learning (+35% completion) and +20% organic growth.',
    features: [
      '🏛️ AICTE-Verified & Govt. of India MSME partner',
      '📚 8+ shipped web apps for courses, certs & careers',
      '⚡ AI-personalized learning (+35% completion)',
    ],
    tech: 'Next.js / React / PostgreSQL / Node.js / Firebase',
    live: 'https://dilwado.com',
    accent: '#f97028',
    highlight: true,
  },
  {
    id: 'endotwin',
    title: 'EndoTwin',
    subtitle: 'Distributed AI Platform',
    category: 'AI & Machine Learning',
    status: 'live',
    description:
      'Federated Learning and PINN-based Digital Twin System for Endometriosis research. A massive leap in privacy-preserving healthcare AI.',
    features: [
      '🧬 Physics-Informed Neural Networks (PINN)',
      '🤝 Federated Learning architecture',
      '☁️ Distributed cloud infrastructure (K8s)',
    ],
    tech: 'Python / FastAPI / React / Kubernetes',
    github: 'https://github.com/akashkumarsinghranchi/EndoTwin',
    accent: '#2ec4b6',
    highlight: true,
  },
  {
    id: 'fraudguard',
    title: 'FraudGuard Pro',
    subtitle: 'AI Fraud Prevention Ecosystem',
    category: 'AI & Machine Learning',
    status: 'active',
    description:
      'Intelligent ecosystem designed to detect and prevent complex fraudulent patterns using deep learning anomaly detection and real-time risk scoring.',
    features: [
      '🚨 Real-time threat detection',
      '🧠 Deep learning risk analysis',
      '🔐 Enterprise-grade FastAPI backend',
    ],
    tech: 'Python / AI / FastAPI / React',
    github: 'https://github.com/akashkumarsinghranchi/FraudGuard-Pro---AI-Powered-Fraud-Prevention-Ecosystem',
    accent: '#f3a20f',
  },
  {
    id: 'legalbuddy',
    title: 'LegalBuddy-AIRAVATA',
    subtitle: 'AI-Powered Legal Assistant',
    category: 'AI & Machine Learning',
    status: 'hackathon',
    description:
      'Voice-activated AI legal assistant unifying Indian law with NLP, Augmented Reality overlays, and regional language accessibility. Built for Cyfuture AI Hackathon.',
    features: [
      '🎤 Voice-activated legal guidance',
      '🌐 Regional Indian language support',
      '🥽 Augmented Reality integration',
    ],
    tech: 'JavaScript / NLP / AR',
    github: 'https://github.com/akashkumarsinghranchi/LegalBuddy-AIRAVATA',
    accent: '#f489a3',
  },
  {
    id: 'ghostpen',
    title: 'GhostPen AI',
    subtitle: '60fps Air Hand-Tracking Canvas',
    category: 'AI & Machine Learning',
    status: 'active',
    description:
      'Real-time computer vision air-drawing application powered by Python, OpenCV, and MediaPipe hand landmarks at 60fps.',
    features: [
      '🖐️ 60fps real-time hand landmark tracking',
      '🎨 Zero-touch spatial drawing canvas',
      '⚡ Low-latency OpenCV + MediaPipe pipeline',
    ],
    tech: 'Python / OpenCV / MediaPipe',
    github: 'https://github.com/akashkumarsinghranchi',
    accent: '#2ec4b6',
  },
  {
    id: 'repurpose-iq',
    title: 'Repurpose-IQ',
    subtitle: 'AI Content Engine',
    category: 'AI & Machine Learning',
    status: 'active',
    description:
      'Smart AI tool that analyzes long-form videos, automatically extracts high-retention highlights, generates summaries, and repurposes clips into short-form content.',
    features: [
      '🎬 Automated long-form video analysis',
      '✂️ Instant highlight clip extraction',
      '📈 Viral hook & retention optimization',
    ],
    tech: 'AI / Python / JavaScript',
    github: 'https://github.com/akashkumarsinghranchi/Repurpose-IQ',
    accent: '#f97028',
  },
  {
    id: 'krishi-palm',
    title: 'Krishi-Palm',
    subtitle: 'Agricultural AI Intelligence',
    category: 'AI & Machine Learning',
    status: 'active',
    description:
      'Computer vision models tuned specifically for agriculture, detecting leaf/crop diseases in palm ecosystems to safeguard farmer yields.',
    features: [
      '🌴 Multi-spectral agricultural image analysis',
      '🔍 Early disease pattern recognition',
      '📱 Edge-deployable lightweight models',
    ],
    tech: 'Computer Vision / Python',
    github: 'https://github.com/akashkumarsinghranchi/krishi-palm',
    accent: '#2ec4b6',
  },
  {
    id: 'chat-with-akash',
    title: 'Chat With Akash',
    subtitle: 'Gemini AI Studio Chatbot',
    category: 'AI & Machine Learning',
    status: 'live',
    description:
      'Next-generation conversational assistant featuring an OpenAI-inspired interface powered by Google Gemini AI Studio API.',
    features: [
      '🤖 Google Gemini AI API integration',
      '💬 Intelligent multi-turn contextual awareness',
      '🎨 Clean responsive React / Next.js UI',
    ],
    tech: 'React / Next.js / Gemini API',
    github: 'https://github.com/akashkumarsinghranchi/ChatWithAkash',
    live: 'https://chatwithakash.dilwado.com',
    accent: '#f3a20f',
  },
  {
    id: 'webllm-local',
    title: 'Browser WebLLM AI Chatbot',
    subtitle: 'Zero-Backend Local WebGPU LLM',
    category: 'AI & Machine Learning',
    status: 'live',
    description:
      'Runs Qwen2.5-1.5B-Instruct directly inside Chrome/Edge via WebGPU & MLC WebLLM Worker with streaming responses and complete privacy.',
    features: [
      '⚡ In-browser WebGPU inference (no server)',
      '🔄 Streaming chat completion tokens',
      '🔒 Private local session right inside this site',
    ],
    tech: 'WebGPU / @mlc-ai/web-llm / Qwen 2.5',
    live: '/webllm-chatbot/index.html',
    accent: '#2ec4b6',
  },
  {
    id: 'prompt-mastery',
    title: 'Prompt-Engineering-Mastery',
    subtitle: '15-Module Open Source AI Course',
    category: 'AI & Machine Learning',
    status: 'active',
    description:
      'Comprehensive 15-module open-source curriculum taking developers from beginner prompting to production AI system engineering on GitHub.',
    features: [
      '📚 15 structured beginner-to-expert modules',
      '💡 Real-world prompting patterns & evals',
      '🏗️ End-to-end AI project templates',
    ],
    tech: 'Python / Markdown / AI Systems',
    github: 'https://github.com/akashkumarsinghranchi/Prompt-Engineering-Mastery-Complete-AI-Course',
    accent: '#f489a3',
  },
  {
    id: 'raahi-ai',
    title: 'RAAHI-AI',
    subtitle: 'Intelligent AI Travel Companion',
    category: 'Web Applications',
    status: 'active',
    description:
      'AI-powered travel web app generating dynamic bespoke itineraries, analyzing trip budgets, and offering real-time geo-spatial recommendations.',
    features: [
      '🗺️ Dynamic AI itinerary generation',
      '💰 Smart budget analysis & breakdown',
      '📍 Real-time geo-spatial recommendations',
    ],
    tech: 'Next.js / AI',
    github: 'https://github.com/akashkumarsinghranchi/RAAHI-AI',
    accent: '#2ec4b6',
    highlight: true,
  },
  {
    id: 'aadhaar-suraksha',
    title: 'AADHAAR-Suraksha',
    subtitle: 'Identity Verification & Security',
    category: 'Web Applications',
    status: 'active',
    description:
      'Privacy-first security framework combining cryptographic hashing and AI anomaly detection to protect and verify sensitive identity records.',
    features: [
      '🛡️ Advanced cryptographic hashing',
      '👁️ Real-time anomaly detection',
      '🔒 Privacy-first record verification',
    ],
    tech: 'Security / AI / Cryptography',
    github: 'https://github.com/akashkumarsinghranchi/AADHAAR-Suraksha',
    accent: '#f97028',
  },
  {
    id: 'smart-search',
    title: 'Smart Google Search Tool',
    subtitle: 'AI-Assisted Precision Query Builder',
    category: 'Web Applications',
    status: 'live',
    description:
      'Transforms plain-language questions into laser-focused Google search operators with deep filters for GitHub repos, research PDFs, and datasets.',
    features: [
      '🎯 Natural-language to search operator translation',
      '📄 Deep filters for GitHub, docs & PDFs',
      '📊 Live utility hosted at smartsearch.dilwado.com',
    ],
    tech: 'JavaScript / HTML5 / Search Operators',
    github: 'https://github.com/akashkumarsinghranchi/SmartSearch',
    live: 'https://smartsearch.dilwado.com',
    accent: '#f3a20f',
  },
  {
    id: 'do-it-akash',
    title: 'DO-IT-AKASH',
    subtitle: 'Kanban Task Manager',
    category: 'Web Applications',
    status: 'live',
    description:
      'Clean, fast task management web app with persistent Kanban organization and modern glassmorphism UI.',
    features: [
      '✅ Multi-column Kanban task organization',
      '📝 Persistent browser state management',
      '🎨 Responsive CSS glassmorphism interface',
    ],
    tech: 'HTML / CSS / JavaScript',
    github: 'https://github.com/akashkumarsinghranchi/DO-IT-AKASH',
    accent: '#2ec4b6',
  },
  {
    id: 'ad-blocker',
    title: 'Universal-Ad-Blocker',
    subtitle: 'Lightweight Chrome Extension',
    category: 'Web Applications',
    status: 'live',
    description:
      'Minimal-memory Chrome extension background rule engine designed to block intrusive web ads and trackers cleanly across domains.',
    features: [
      '🛡️ Dynamic DNS & script rule blocking',
      '⚡ Minimal CPU & RAM overhead',
      '🌐 Universal domain filtering',
    ],
    tech: 'JavaScript / Chrome Extension API',
    github: 'https://github.com/akashkumarsinghranchi/Universal-Ad-Blocker---Chrome-Extension',
    accent: '#f489a3',
  },
  {
    id: 'akash-dictionary',
    title: 'Akash Dictionary',
    subtitle: 'Words with Soul (50K+ Entries)',
    category: 'Mobile Apps',
    status: 'published',
    description:
      'Native Android Kotlin dictionary with over 50,000 offline entries crafted to make definitions feel alive with history and emotional context.',
    features: [
      '💝 Context & etymology beyond dry definitions',
      '📚 Complete offline 50,000+ word index',
      '🎨 Fast pure Native Android UI',
    ],
    tech: 'Android (Kotlin)',
    github: 'https://github.com/akashkumarsinghranchi/AkashDictionary',
    accent: '#2ec4b6',
  },
  {
    id: 'wallit',
    title: 'WallIT — 4K Anime Live',
    subtitle: 'Google Play Published Android App',
    category: 'Mobile Apps',
    status: 'published',
    description:
      'Hardware-accelerated OpenGL 4K anime live wallpaper engine built in Native Android (Kotlin) with battery-aware background services.',
    features: [
      '🖼️ Fluid 4K OpenGL wallpaper rendering',
      '🎬 Battery-friendly background service',
      '📱 Published on Google Play Store',
    ],
    tech: 'Android / Kotlin / OpenGL',
    github: 'https://github.com/akashkumarsinghranchi/WallIT',
    playstore: 'https://play.google.com/store/apps/details?id=com.dilwado.wallit',
    accent: '#f3a20f',
  },
  {
    id: 'youplay',
    title: 'YouPlay',
    subtitle: 'Synced Watch Parties on Play Store',
    category: 'Mobile Apps',
    status: 'published',
    description:
      'Real-time WebSocket multiplayer video synchronization Android app with integrated room chat and distributed playback state.',
    features: [
      '👥 Millisecond WebSocket playback sync',
      '🎮 Live room chat integration',
      '📱 Published on Google Play Store',
    ],
    tech: 'Android / Node.js / WebSocket',
    github: 'https://github.com/akashkumarsinghranchi/YouPlay',
    playstore: 'https://play.google.com/store/apps/details?id=com.dilwado.youplay',
    accent: '#f97028',
  },
  {
    id: 'python-guide',
    title: 'python-terms-guide',
    subtitle: 'Algorithms & Metaprogramming Guide',
    category: 'Tools & Education',
    status: 'active',
    description:
      'Open-source technical reference covering Python data structures, metaprogramming patterns, and Big-O O(n) runtime complexity analysis.',
    features: [
      '📖 Advanced Python data structures',
      '💡 Decorators, metaclasses & generators',
      '🔍 O(n) runtime complexity breakdowns',
    ],
    tech: 'Python / Markdown',
    github: 'https://github.com/akashkumarsinghranchi/python-terms-guide',
    accent: '#2ec4b6',
  },
  {
    id: 'mdbook-fork',
    title: 'mdBook (rust-lang Fork)',
    subtitle: 'Rust Documentation & WASM Fork',
    category: 'Tools & Education',
    status: 'forked',
    description:
      'Open-source fork of rust-lang/mdBook exploring macro compilation extensions and WebAssembly targets for fast Markdown books.',
    features: [
      '📚 Rust compiler macro workflow enhancements',
      '⚡ Zero-cost abstractions',
      '🎨 WebAssembly build targets',
    ],
    tech: 'Rust / WebAssembly',
    github: 'https://github.com/akashkumarsinghranchi/mdBook',
    accent: '#f97028',
  },
  {
    id: 'cert-nptel-java',
    title: 'NPTEL Elite Certification — Java (86%)',
    subtitle: 'IIT Kharagpur Top 5% Candidate',
    category: 'Certifications',
    status: 'certified',
    description:
      'Earned 86% (Elite + Silver) certification in Programming in Java & Data Structures from IIT Kharagpur via NPTEL.',
    features: ['🏆 Top 5% Elite + Silver tier', '☕ Enterprise Java & OOP mastery', '🎓 IIT Kharagpur verified'],
    tech: 'Java / IIT Kharagpur NPTEL',
    github: 'https://github.com/akashkumarsinghranchi/NPTEL-Elite-Certification---Programming-in-Java',
    accent: '#f3a20f',
  },
  {
    id: 'cert-google-ads',
    title: 'Google Ads Search Certified',
    subtitle: 'SEM & Search Marketing Verification',
    category: 'Certifications',
    status: 'certified',
    description:
      'Google Skillshop verified certification in search engine marketing, algorithmic bidding, and conversion optimization.',
    features: ['📊 Data-driven SEM & ROAS', '🎯 Search intent campaign modeling', '✅ Official Google Skillshop'],
    tech: 'Marketing / Technical SEM',
    github: 'https://github.com/akashkumarsinghranchi/Google-Ads-Search-Certified',
    accent: '#2ec4b6',
  },
  {
    id: 'cert-hackerrank',
    title: 'HackerRank C# & CSS Verified',
    subtitle: 'Algorithmic & Frontend Credentials',
    category: 'Certifications',
    status: 'certified',
    description:
      'Verified skill assessments covering C# problem solving, LINQ patterns, and responsive CSS layout engines.',
    features: ['💻 C# algorithms & patterns', '🎨 Responsive CSS layout mastery', '📜 HackerRank verified'],
    tech: 'C# / CSS3',
    github: 'https://github.com/akashkumarsinghranchi/HackerRank-Certifications',
    accent: '#f489a3',
  },
];

export interface ExperienceRole {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  image: string;
  bullets: string[];
  tags: string[];
  accent: string;
}

export const FULL_EXPERIENCES: ExperienceRole[] = [
  {
    id: 'exp-dilwado',
    title: 'Founder & CEO / Tech Lead',
    company: 'Dilwado.com',
    period: 'Feb 2020 – Present',
    location: 'Ranchi, India (Remote-first)',
    image: '/assets/akash/dilwado-10k.jpeg',
    bullets: [
      'Built and scaled an AICTE-verified EdTech platform serving 10,000+ students across India',
      'Secured official Government of India Ministry of MSME internship partnership',
      'Architected 8+ web apps (courses, cert tools, career portal) with Next.js, PostgreSQL, Node.js & Firebase',
      'Integrated AI personalized learning boosting course completion by 35% & organic traffic by 20%',
    ],
    tags: ['AICTE-verified', 'MSME Partner', '10,000+ Students', '+35% Completion'],
    accent: '#f97028',
  },
  {
    id: 'exp-youtube',
    title: 'YouTube Creator & Community Builder',
    company: 'Titanium Legends · Titanium Ji Technical · Titanium OP · Fact It',
    period: 'Feb 2020 – Present',
    location: '4 Monetized Channels',
    image: '/assets/akash/silver-button.jpeg',
    bullets: [
      'Grew multi-channel network to 400K+ total subscribers and 13.7M+ views across tech & gaming',
      'Earned YouTube Silver Play Button (100K+) and maintained 4 years in the YouTube Partner Program',
      'Built and moderated a 5,000+ active Discord community alongside educational dev tutorials',
    ],
    tags: ['400K+ Subs', '13.7M+ Views', 'Silver Button', '5K+ Discord'],
    accent: '#f489a3',
  },
  {
    id: 'exp-gsa',
    title: 'Google Student Ambassador (GSC Lead)',
    company: 'Google · Sarala Birla University',
    period: 'Jul 2023 – May 2024',
    location: 'Ranchi, Jharkhand',
    image: '/assets/akash/google-ambassador-top3.jpeg',
    bullets: [
      'Selected as sole Google Student Ambassador Lead for Sarala Birla University; ranked Top 3 in Jharkhand',
      'Led a team of 5, organized 12+ tech events & workshops, and boosted campus engagement by 40%',
      'Coordinated university internal screening for Smart India Hackathon (SIH) across 300+ participants',
    ],
    tags: ['Top 3 Jharkhand', '12+ Events', '+40% Engagement', 'Team Lead'],
    accent: '#2ec4b6',
  },
  {
    id: 'exp-prabhat-khabar',
    title: 'SEO Specialist Intern',
    company: 'Prabhat Khabar',
    period: 'Jul 2024',
    location: 'Ranchi / Paid Internship',
    image: '/assets/akash/prabhat-khabar-work.jpeg',
    bullets: [
      'Drove +20% organic traffic growth via technical SEO audits and Core Web Vitals optimization',
      'Implemented entity-based SEO and JSON-LD schema markup strategies for AI-search visibility',
      'Built actionable search analytics reports directly alongside editorial & content teams',
    ],
    tags: ['+20% Organic Growth', 'Technical SEO', 'JSON-LD Entity SEO'],
    accent: '#f3a20f',
  },
  {
    id: 'exp-spc',
    title: 'Student Placement Coordinator (SPC)',
    company: 'Sarala Birla University — MCA Program',
    period: '2024 – 2026',
    location: 'SBU, Ranchi',
    image: '/assets/akash/spc-mca.jpeg',
    bullets: [
      'Leading campus placement operations & recruiter outreach for MCA batches',
      'Mentoring 100+ students on resumes, GitHub/LinkedIn SEO & technical interview readiness',
    ],
    tags: ['MCA Cohort Lead', 'Corporate Relations', '100+ Mentored'],
    accent: '#2ec4b6',
  },
  {
    id: 'exp-iic',
    title: 'Student Convener — IIC & SIC',
    company: 'Institution Innovation Council (SBU)',
    period: '2024',
    location: 'BK Birla Auditorium, SBU',
    image: '/assets/akash/sic-convener.jpeg',
    bullets: [
      'Organized Startup Funding Proposal Workshop with NIT Jamshedpur & industry mentors',
      'Delivered key motivational talks on entrepreneurship to 300+ engineering and pharmacy students',
    ],
    tags: ['Startup Workshops', 'NIT Jamshedpur Collab', 'Keynote Speaker'],
    accent: '#f97028',
  },
  {
    id: 'exp-cyber',
    title: 'Cyber Security Workshop Leader',
    company: 'SBU Coding Club',
    period: 'Oct 2023',
    location: 'SBU, Ranchi',
    image: '/assets/akash/cybersecurity-workshop.jpeg',
    bullets: [
      'Designed and led hands-on cybersecurity workshop training 200+ students in threat mitigation',
      'Covered network hygiene, phishing defense, privacy fundamentals & secure web habits',
    ],
    tags: ['200+ Trained', 'Workshop Lead', 'Cisco + NPTEL Cyber'],
    accent: '#f3a20f',
  },
  {
    id: 'exp-cr',
    title: 'Elected Class Representative & PR Team Lead',
    company: 'Sarala Birla University & Tech Pragati ’26',
    period: '2021 – 2026',
    location: 'SBU, Ranchi',
    image: '/assets/akash/tech-pragati-2026.jpg',
    bullets: [
      'Hosted Tech Pragati 2026 (1,000+ students, 50+ institutions) & Omen Valorant Campus Quest (500+ gamers)',
      'Elected Class Representative across BCA/MCA and GDSC Social Media Outreach Head (2023–24)',
    ],
    tags: ['Tech Pragati ’26 (1000+)', 'Valorant (500+)', 'GDSC Outreach'],
    accent: '#f489a3',
  },
];

export const SKILL_GROUPS: Array<{
  group: string;
  accent: string;
  items: Array<{ name: string; level: 'Expert' | 'Advanced' | 'Intermediate' }>;
}> = [
  {
    group: 'Languages',
    accent: '#2ec4b6',
    items: [
      { name: 'JavaScript', level: 'Expert' },
      { name: 'Python', level: 'Expert' },
      { name: 'HTML5 & CSS3', level: 'Expert' },
      { name: 'TypeScript', level: 'Advanced' },
      { name: 'Java', level: 'Advanced' },
      { name: 'Kotlin', level: 'Advanced' },
      { name: 'C#', level: 'Intermediate' },
    ],
  },
  {
    group: 'Frameworks, Mobile & DB',
    accent: '#f97028',
    items: [
      { name: 'React & Next.js', level: 'Expert' },
      { name: 'Node.js & Express', level: 'Advanced' },
      { name: 'FastAPI & GraphQL', level: 'Advanced' },
      { name: 'PostgreSQL & MongoDB', level: 'Advanced' },
      { name: 'Firebase & Prisma ORM', level: 'Advanced' },
      { name: 'Android (Kotlin/Java) & Flutter', level: 'Advanced' },
      { name: 'WordPress', level: 'Intermediate' },
    ],
  },
  {
    group: 'AI, ML & Computer Vision',
    accent: '#f489a3',
    items: [
      { name: 'OpenAI & Gemini AI', level: 'Expert' },
      { name: 'Prompt Engineering', level: 'Expert' },
      { name: 'OpenCV & MediaPipe', level: 'Advanced' },
      { name: 'Hugging Face & LangChain', level: 'Advanced' },
      { name: 'TensorFlow & PyTorch', level: 'Intermediate' },
    ],
  },
  {
    group: 'DevOps, SEO & Creative Tools',
    accent: '#f3a20f',
    items: [
      { name: 'Git, GitHub & Vercel', level: 'Expert' },
      { name: 'Technical & Entity SEO / JSON-LD', level: 'Expert' },
      { name: 'Docker, K8s & Linux', level: 'Advanced' },
      { name: 'Figma, Canva & Postman', level: 'Advanced' },
      { name: 'Cinema4D & Photoshop', level: 'Intermediate' },
    ],
  },
];

export const EDUCATION_RECORDS = [
  {
    degree: 'MCA — Master of Computer Applications',
    school: 'Sarala Birla University, Ranchi',
    period: '2024 – 2026',
    highlight: 'Certificate of Achievement in Academics (Republic Day Jan 26, 2026) · MCA Student Placement Coordinator · Hosted Tech Pragati 2026 (1,000+ students)',
  },
  {
    degree: 'BCA — Bachelor of Computer Applications',
    school: 'Sarala Birla University, Ranchi',
    period: '2021 – 2024 · Distinction',
    highlight: 'Launched Dilwado.com during 1st year · 2nd Prize BIT Mesra Web3 Hackathon · Google Student Ambassador (Top 3 Jharkhand)',
  },
  {
    degree: 'Intermediate & Schooling',
    school: 'Loyola Convent School, Ranchi',
    period: '2009 – 2021',
    highlight: 'Elected Class Monitor -> House Prefect -> Elected Deputy Head Boy leading the student body',
  },
];

export const CERTIFICATIONS_RECORDS = [
  { title: 'Programming in Java (86% Elite + Silver)', issuer: 'NPTEL IIT Kharagpur', year: '2024' },
  { title: 'Prompt Engineering for Generative AI', issuer: 'LinkedIn Learning', year: '2025' },
  { title: 'Cybersecurity & Privacy (Elite)', issuer: 'NPTEL (IIT/NIT)', year: '2024' },
  { title: 'Cisco Networking Basics', issuer: 'Cisco Networking Academy', year: '2024' },
  { title: 'Google Ads Search & Play Academy', issuer: 'Google Skillshop', year: '2024' },
  { title: 'C# & CSS Algorithmic Verification', issuer: 'HackerRank', year: '2023' },
  { title: 'AWS Cloud Computing', issuer: 'Amazon', year: '2023' },
];

export const DAILY_RHYTHM = [
  { time: '6:00 AM', label: 'Morning Ritual', detail: 'Chai, code reviews & checking 400K+ community comments' },
  { time: '9 AM – 6 PM', label: 'Building Mode', detail: 'Dilwado engineering, AI/ML experiments & YouTube production' },
  { time: '8 – 10 PM', label: 'Gaming & Lo-Fi', detail: 'Valorant + Akashवाणी lo-fi radio playing in the background' },
  { time: '10 PM – 12 AM', label: 'Night Owl', detail: 'Writing my first Prompt Engineering book, learning & planning next drop' },
];

export const FUN_FACTS = [
  { label: 'Chai Enthusiast', text: 'Morning ritual always begins with hot chai and PR reviews.' },
  { label: 'Poetic AI Prompts', text: 'Crafting system & creative prompts that feel genuinely alive.' },
  { label: 'Storyteller & Author', text: 'Writing my first book on Prompt Engineering alongside 45+ blog essays.' },
  { label: 'Aakashdeep Foundation', text: 'NGO launched on my birthday: “ज्ञान का प्रकाश हर दिशा में” — 2+ pilot projects, 10+ volunteers across Education, Health camps & Environment drives.' },
];

export const FEATURED_BLOGS = [
  {
    title: 'Building an AICTE-Verified EdTech Platform Before Graduation — The Dilwado Story',
    category: 'Entrepreneurship',
    readTime: '14 min',
    excerpt: 'How I scaled Dilwado.com to 10,000+ students and secured Govt. MSME collaboration while studying MCA in Ranchi.',
  },
  {
    title: 'How We Beat MIT & NIT Teams at the BIT Mesra Web3 Hackathon',
    category: 'Achievements',
    readTime: '13 min',
    excerpt: 'The architecture, strategy, and live demo pitch that won 2nd Prize against MIT, NITs, and IIITs.',
  },
  {
    title: 'From Code Blocks to 400K+ Subscribers: Developer Guide to YouTube Growth',
    category: 'Content Creation',
    readTime: '15 min',
    excerpt: 'Retention curves, community flywheels, and lessons from crossing 13.7M+ total views across 4 channels.',
  },
  {
    title: 'How I Became Searchable on Google, Gemini, Copilot & Grok',
    category: 'SEO & Branding',
    readTime: '11 min',
    excerpt: 'Entity-first SEO, JSON-LD knowledge graphs, and building digital authority in the era of AI search.',
  },
  {
    title: 'From Zero to Microservices: Architecting EndoTwin Digital Health AI',
    category: 'Technology',
    readTime: '12 min',
    excerpt: 'Combining Federated Learning, Physics-Informed Neural Networks (PINN), and Kubernetes for clinical research.',
  },
  {
    title: 'Mastering Real-Time AI: Building GhostPen with Python & MediaPipe',
    category: 'Technology',
    readTime: '9 min',
    excerpt: 'Engineering 60fps computer-vision air drawing using optical landmark stabilization.',
  },
];
