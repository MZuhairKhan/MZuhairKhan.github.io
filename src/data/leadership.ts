export type LeadershipLink = {
  label: string;
  url: string;
};

export type LeadershipImage = {
  /** Public path, e.g. '/leadership/aqjc-session.jpg' — drop the file in public/leadership/. */
  src: string;
  alt: string;
  caption?: string;
};

export type LeadershipEntry = {
  role: string;
  org: string;
  orgUrl?: string;
  period: string;
  bullets: string[];
  logo?: string;
  /** URL slug for the dedicated detail page (/leadership/<slug>). Omit for no page. */
  slug?: string;
  /** Lead write-up on the detail page. Separate paragraphs with a blank line. */
  detail?: string;
  /** Full-width image at the top of the detail page. */
  heroImage?: LeadershipImage;
  /** Photographs shown on the detail page. */
  images?: LeadershipImage[];
  /** Related on-site or external links shown on the detail page. */
  links?: LeadershipLink[];
};

export const leadership: LeadershipEntry[] = [
  {
    role: 'Vice Chair',
    org: 'AaltoAI',
    orgUrl: 'https://www.aaltoai.com',
    period: 'Jun 2026 – Dec 2026',
    logo: '/logos/aaltoai.png',
    slug: 'aaltoai-vice-chair',
    heroImage: {
      src: '/leadership/aaltoai-event.jpg',
      alt: 'People laughing in the audience at an AaltoAI event',
      caption: 'At an AaltoAI event.',
    },
    bullets: [
      'Vice Chair of AaltoAI, an AI-focused student community at Aalto University.',
      'Worked on events, workshops and hackathons, brought in partners and speakers, and helped run the association.',
    ],
    images: [],
    links: [{ label: 'AaltoAI', url: 'https://www.aaltoai.com' }],
  },
  {
    role: 'Founder & Organiser',
    org: 'Aalto Quantum Journal Club',
    orgUrl: 'https://www.linkedin.com/company/aqjc/',
    period: 'Oct 2024 – Dec 2026',
    logo: '/logos/aqjc.png',
    slug: 'aalto-quantum-journal-club',
    heroImage: {
      src: '/leadership/aqjc-session.jpg',
      alt: 'A journal club session: a presenter beside a screen showing a paper, with members seated around the tables',
      caption: 'A journal club session.',
    },
    bullets: [
      'Founded the Aalto Quantum Journal Club, a student-focused reading group at Aalto University exploring quantum technology fundamentals, and ran it single-handedly.',
      'Curated the papers, facilitated the discussions and grew participation.',
    ],
    detail:
      'I founded the Aalto Quantum Journal Club, a student-focused reading group at Aalto University for exploring the fundamentals of quantum technology, and ran it single-handedly from October 2024 to December 2026. For each session I curated the paper selection and facilitated the discussion, and I grew participation from the ground up. I handed it over at the end of 2026, and others are continuing it.',
    images: [],
    links: [{ label: 'AQJC on LinkedIn', url: 'https://www.linkedin.com/company/aqjc/' }],
  },
];
