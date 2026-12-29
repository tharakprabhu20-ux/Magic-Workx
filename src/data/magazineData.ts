const BASE = import.meta.env.BASE_URL;

export interface ServiceCardItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
  image: string;
  alt: string;
}

export type ConceptFilter =
  | 'All'
  | 'Cafe & Hospitality'
  | 'Branding & Craft'
  | 'Digital & Events';

export interface ConceptPhotoItem {
  id: string;
  title: string;
  category: Exclude<ConceptFilter, 'All'>;
  label: 'Concept work';
  caption: string;
  image: string;
  alt: string;
}

export interface ProcessPhotoStep {
  number: string;
  title: 'Talk' | 'Plan' | 'Create' | 'Grow';
  description: string;
  image: string;
  alt: string;
}

export const STUDIO_CONTACT = {
  email: 'magicworkxofficial@gmail.com',
  phoneDisplay: '+91 70934 32005',
  whatsappNumber: '917093432005',
  location: 'Srikakulam, Andhra Pradesh',
  country: 'India',
};

export const HERO_SLIDES = [
  {
    image: `${BASE}images/hero-1.webp`,
    alt: 'Sunlit minimalist creative studio desk with wooden table, notebook, and stoneware mug',
  },
  {
    image: `${BASE}images/hero-2.webp`,
    alt: 'Creative team collaborating around a warm wooden table with laptops and color swatches',
  },
  {
    image: `${BASE}images/hero-3.webp`,
    alt: 'Overhead view of a branding designer desk with paper samples, fabric swatches, and laptop',
  },
];

export const SERVICES_LIST: ServiceCardItem[] = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    tag: 'Visibility & Campaigns',
    summary: 'Intentional social storytelling, content shoots, and targeted campaigns.',
    deliverables: [
      'Monthly content calendars & creative direction',
      'Paid social & search campaign setup',
      'Clear performance check-ins',
    ],
    image: `${BASE}images/srv-marketing.webp`,
    alt: 'Creative director photographing a tabletop product setup on a smartphone in warm studio light',
  },
  {
    id: 'design-branding',
    title: 'Design & Branding',
    tag: 'Identity & Print',
    summary: 'Cohesive logos, typography, packaging, and tactile brand stationery.',
    deliverables: [
      'Visual identity & brand guidelines',
      'Packaging, menus & print collateral',
      'Social & presentation templates',
    ],
    image: `${BASE}images/srv-branding.webp`,
    alt: 'Design studio moodboard and desk with creative sketches and warm lighting',
  },
  {
    id: 'websites',
    title: 'Websites',
    tag: 'Digital Flagships',
    summary: 'Fast, responsive websites designed for editorial calm and enquiries.',
    deliverables: [
      'Mobile-first responsive design & build',
      'Focused service & product landing pages',
      'On-page SEO & WhatsApp integration',
    ],
    image: `${BASE}images/srv-websites.webp`,
    alt: 'Modern laptop on a clean studio desk displaying a structured digital workspace',
  },
  {
    id: 'career-development',
    title: 'Career Development',
    tag: 'Mentorship & Readiness',
    summary: 'Portfolio reviews, resume positioning, and calm interview preparation.',
    deliverables: [
      'Resume & LinkedIn profile structuring',
      'Portfolio presentation feedback',
      'One-on-one interview readiness',
    ],
    image: `${BASE}images/srv-career.webp`,
    alt: 'Two professionals in a calm mentoring and portfolio review conversation with a notebook and laptop',
  },
  {
    id: 'staffing',
    title: 'Staffing',
    tag: 'People & Teams',
    summary: 'Thoughtful talent sourcing and screening for growing businesses.',
    deliverables: [
      'Role scoping & candidate shortlisting',
      'Structured initial screening',
      'Coordinated interview scheduling',
    ],
    image: `${BASE}images/srv-staffing.webp`,
    alt: 'Studio team gathered around a warm wooden table for a hiring and collaboration discussion',
  },
  {
    id: 'events-gifts',
    title: 'Events & Gifts',
    tag: 'Curation & Moments',
    summary: 'Custom gift hampers, launch tablescapes, and branded keepsakes.',
    deliverables: [
      'Curated corporate & celebration hampers',
      'Launch & pop-up event styling',
      'Custom ribbons, cards & packaging',
    ],
    image: `${BASE}images/srv-events.webp`,
    alt: 'Curated luxury gift box tied with a dusty rose silk ribbon and dried botanicals on warm linen',
  },
];

export const CONCEPT_FILTERS: ConceptFilter[] = [
  'All',
  'Cafe & Hospitality',
  'Branding & Craft',
  'Digital & Events',
];

export const CONCEPT_GALLERY: ConceptPhotoItem[] = [
  {
    id: 'c-1',
    title: 'Verandah Roastery',
    category: 'Cafe & Hospitality',
    label: 'Concept work',
    caption: 'Cafe social-first identity, pour-over ritual photography & table menu cards.',
    image: `${BASE}images/concept-1.webp`,
    alt: 'Specialty coffee cafe table with ceramic pour-over carafe and minimalist menu card',
  },
  {
    id: 'c-2',
    title: 'Aurelia Botanicals',
    category: 'Branding & Craft',
    label: 'Concept work',
    caption: 'Frosted glass packaging direction & sunlit product styling on travertine.',
    image: `${BASE}images/concept-2.webp`,
    alt: 'Frosted glass skincare bottles with champagne caps on warm stone and blush linen',
  },
  {
    id: 'c-3',
    title: 'Solvay Advisory',
    category: 'Digital & Events',
    label: 'Concept work',
    caption: 'Calm boutique consultancy reception & service landing page direction.',
    image: `${BASE}images/concept-3.webp`,
    alt: 'Minimalist boutique studio reception desk with warm travertine and curved plaster walls',
  },
  {
    id: 'c-4',
    title: 'Kala Looms Studio',
    category: 'Branding & Craft',
    label: 'Concept work',
    caption: 'Handwoven textile lookbook & packaging direction in earth and rose tones.',
    image: `${BASE}images/concept-4.webp`,
    alt: 'Handwoven Indian cotton and raw silk textiles stacked in warm ivory and dusty rose tones',
  },
  {
    id: 'c-5',
    title: 'Editorial Web System',
    category: 'Digital & Events',
    label: 'Concept work',
    caption: 'Clean multi-device service showcase designed for effortless reading.',
    image: `${BASE}images/concept-5.webp`,
    alt: 'Two collaborators reviewing a clean editorial website layout on a laptop',
  },
  {
    id: 'c-6',
    title: 'Evening Table Curation',
    category: 'Cafe & Hospitality',
    label: 'Concept work',
    caption: 'Intimate floral centerpiece, taper candles & linen event stationery.',
    image: `${BASE}images/concept-6.webp`,
    alt: 'Elegant event tablescape with white floral arrangements and warm glowing candles',
  },
];

export const PROCESS_PHOTOS: ProcessPhotoStep[] = [
  {
    number: '01',
    title: 'Talk',
    description: 'We begin with an unhurried conversation to understand your goals and audience.',
    image: `${BASE}images/proc-talk.webp`,
    alt: 'Founders and creative director talking over coffee at a warm wooden cafe table',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'We map a clear scope, visual direction, and realistic timeline before building.',
    image: `${BASE}images/proc-plan.webp`,
    alt: 'Overhead flat-lay of wireframes, neutral notes, and a fountain pen on an ivory desk',
  },
  {
    number: '03',
    title: 'Create',
    description: 'Design, copy, code, or curation takes shape through focused iterative reviews.',
    image: `${BASE}images/proc-create.webp`,
    alt: 'Designer working intently on a laptop in a sunlit studio beside indoor greenery',
  },
  {
    number: '04',
    title: 'Grow',
    description: 'We launch cleanly and stay beside you as your brand and team expand.',
    image: `${BASE}images/proc-grow.webp`,
    alt: 'Team collaborating around laptops and planning next steps together on a wooden table',
  },
];
