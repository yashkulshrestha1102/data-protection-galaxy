// data/authors.ts

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Path to a profile photo; empty string shows initials instead */
  image: string;
  credentials: string[];
  /** Topics shown on the profile and in Person schema */
  knowsAbout?: string[];
  linkedin?: string;
  publications?: string[];
  speakingEngagements?: string[];
}

export const authors: Record<string, Author> = {
  'shilpi-kulshrestha': {
    id: 'shilpi-kulshrestha',
    name: 'Shilpi Kulshrestha',
    role: 'Founder & Corporate Law Expert, BusinezExcellence',
    bio: 'Shilpi is a corporate lawyer with over a decade of experience in data protection, company law, and regulatory compliance. She has advised 50+ startups and enterprises on DPDPA readiness, privacy governance, and AI compliance. She is a Company Secretary and holds an LLB degree, and writes regularly on India\'s evolving data protection landscape.',
    image: '/images/profileoffounder.jpeg',
    credentials: ['Company Secretary (CS)', 'LLB', 'DPDPA Specialist'],
    linkedin: 'https://www.linkedin.com/company/businezexcellence-com/',
    publications: [
      'DPDPA 2023 Director Liability — Analysis of Board Responsibilities',
      'Data Breach Response under DPDP Rules 2025 — 72-Hour Playbook',
      'GDPR vs DPDPA — Consent Frameworks Compared',
    ],
    speakingEngagements: [
      'WSP-3.0 MOOC — Privacy Awareness Program',
      'Corporate Law Workshops — DPDPA Readiness for Enterprises',
    ],
  },
  'rojalin-panda': {
    id: 'rojalin-panda',
    name: 'Rojalin Panda',
    role: 'Author, Legal Galaxy',
    bio: 'Rojalin Panda writes for Legal Galaxy on putting the Digital Personal Data Protection Act, 2023 into practice. Articles by Rojalin cover DPDP compliance programmes for businesses and for startups and small businesses, the rights of Data Principals and how Data Fiduciaries should handle them, records of processing, grievance redressal roles, and consent for SMS, WhatsApp and email marketing.',
    image: '',
    credentials: [],
    knowsAbout: ['DPDP Act compliance', 'Data Principal rights', 'Grievance redressal', 'Records of processing', 'Marketing consent'],
    linkedin: 'https://www.linkedin.com/in/rojalin-panda-423bb9134/',
  },
  'vaibhav-pasrija': {
    id: 'vaibhav-pasrija',
    name: 'Vaibhav Pasrija',
    role: 'Author, Legal Galaxy',
    bio: 'Vaibhav Pasrija writes for Legal Galaxy on governance and the wider legal framework around the Digital Personal Data Protection Act, 2023. Articles by Vaibhav cover director liability and board responsibilities, Data Protection Officer services, Consent Managers, data processing agreements, employee data, the move from the IT Act SPDI Rules to the DPDP Act, and global data protection laws compared.',
    image: '',
    credentials: [],
    knowsAbout: ['DPDP Act governance', 'Director liability', 'Data Protection Officers', 'Consent Managers', 'Data processing agreements', 'Global data protection laws'],
    linkedin: 'https://www.linkedin.com/in/vaibhav-pasrija/',
  },
};

export const getAuthorById = (id: string): Author | undefined => {
  return authors[id];
};

/** Find an author profile from the display name used on insights */
export const getAuthorByName = (name: string): Author | undefined => {
  const n = name.trim().toLowerCase();
  return Object.values(authors).find((a) => a.name.toLowerCase() === n);
};

/** Initials for profiles without a photo */
export const authorInitials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');

export const defaultAuthor = authors['shilpi-kulshrestha'];
