export type ServiceCategory =
  | 'Website Development'
  | 'E-commerce Websites'
  | 'Google Business Profile Setup'
  | 'WhatsApp Business Integration'
  | 'Digital Business Growth & Automation';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: ServiceCategory;
  description: string;
  icon: 'globe' | 'store' | 'map' | 'whatsapp' | 'automation';
  highlights: string[];
}

export interface AudienceItem {
  id: string;
  title: string;
  description: string;
  icon: 'retail' | 'restaurant' | 'salon' | 'clinic' | 'coaching' | 'realestate' | 'startup';
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'palette' | 'smartphone' | 'code' | 'trending';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const BRAND_INFO = {
  fullName: 'Prashant Gautam — Digital Growth',
  name: 'Prashant Gautam',
  role: 'Website Developer & Digital Growth Partner',
  badge: 'Digital Growth Partner',
  tagline: 'Helping Local Businesses Grow Online.',
  heroSubheadline:
    "I'm Prashant Gautam. I build fast, modern websites and digital growth systems for local businesses to bring real customers.",
  phoneDisplay: '+91 8573939506',
  phoneHref: 'tel:+918573939506',
  whatsappUrl: 'https://wa.me/918573939506',
  email: 'goluji8812@gmail.com',
  emailHref: 'mailto:goluji8812@gmail.com',
  linkedinLabel: 'linkedin.com/in/prashantcode',
  linkedinUrl: 'https://linkedin.com/in/prashantcode',
  githubLabel: 'github.com/prashantgautamdev',
  githubUrl: 'https://github.com/prashantgautamdev',
  copyright: '© 2026 Prashant Gautam. All rights reserved.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'who-we-help', label: 'Who We Help', href: '/who-we-help' },
  { id: 'process', label: 'Process', href: '/process' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    description:
      'Fast, mobile-friendly, and modern websites built to earn customer trust and beat the competition.',
    icon: 'globe',
    highlights: [
      'Custom responsive design',
      'Fast loading & SEO-ready',
      'Clear call-to-action layout',
    ],
  },
  {
    id: 'ecommerce-websites',
    number: '02',
    title: 'E-commerce Websites',
    description:
      'Turn your shop into a 24/7 online store with an easy product catalog and smooth checkout.',
    icon: 'store',
    highlights: [
      'Simple product catalog management',
      'Smooth mobile checkout flow',
      'Order & payment integrations',
    ],
  },
  {
    id: 'google-business-profile',
    number: '03',
    title: 'Google Business Profile Setup',
    description:
      'Rank higher on Google Maps and local search with optimized listings and review setups.',
    icon: 'map',
    highlights: [
      'Google Maps ranking optimization',
      'Complete photos & service listing',
      'Customer review collection setup',
    ],
  },
  {
    id: 'whatsapp-business-integration',
    number: '04',
    title: 'WhatsApp Business Integration',
    description:
      'Direct customer connection with automated greetings, catalogs, and click-to-chat website buttons.',
    icon: 'whatsapp',
    highlights: [
      'One-tap click-to-chat buttons',
      'Automated greeting & quick replies',
      'Shareable WhatsApp product catalog',
    ],
  },
  {
    id: 'digital-growth-automation',
    number: '05',
    title: 'Digital Business Growth & Automation',
    description:
      'Smart inquiry forms, automated replies, and booking systems to save time and boost sales.',
    icon: 'automation',
    highlights: [
      'Smart lead capture & inquiry forms',
      'Automated follow-up replies',
      'Appointment & booking systems',
    ],
  },
];

export const TARGET_AUDIENCE: AudienceItem[] = [
  {
    id: 'retail-shops',
    title: 'Retail Shops & Showrooms',
    description: 'Showcase collections online and drive local store visits.',
    icon: 'retail',
  },
  {
    id: 'restaurants-cafes',
    title: 'Restaurants & Cafes',
    description: 'Digital menus, Google Maps visibility, and quick table bookings.',
    icon: 'restaurant',
  },
  {
    id: 'salons-spas',
    title: 'Salons & Spas',
    description: 'Service catalogs, appointment booking, and WhatsApp reminders.',
    icon: 'salon',
  },
  {
    id: 'clinics-doctors',
    title: 'Clinics & Doctors',
    description: 'Trustworthy clinic profiles, timings, and easy patient inquiries.',
    icon: 'clinic',
  },
  {
    id: 'coaching-centres',
    title: 'Coaching Centres & Small Businesses',
    description: 'Course pages, lead capture forms, and automated student follow-ups.',
    icon: 'coaching',
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    description: 'Present properties, capture buyer enquiries and make it easy to arrange a viewing.',
    icon: 'realestate',
  },
  {
    id: 'startups',
    title: 'Startups & Founders',
    description: 'Explain your product clearly, build credibility and give early customers a way to connect.',
    icon: 'startup',
  },
];

export const WHY_CHOOSE_ME: WhyChooseItem[] = [
  {
    id: 'custom-modern-design',
    title: 'Custom Modern Design',
    description: 'Clean, brand-matched layouts built to earn instant trust.',
    icon: 'palette',
  },
  {
    id: 'mobile-first',
    title: 'Mobile-First Approach',
    description: 'Built primarily for smartphone visitors who browse on the go.',
    icon: 'smartphone',
  },
  {
    id: 'direct-support',
    title: 'Direct Developer Support',
    description: 'Work directly with me—clear communication, no middlemen.',
    icon: 'code',
  },
  {
    id: 'result-focused',
    title: 'Result-Focused',
    description: 'Every section is designed to turn visitors into real inquiries.',
    icon: 'trending',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  { number: '01', title: 'Discovery & conversation', description: 'Understand your business, audience, goals and the challenge the project needs to solve.' },
  { number: '02', title: 'Strategy & scope', description: 'Agree on priorities, pages, features, content needs and a practical project scope.' },
  { number: '03', title: 'Structure & wireframes', description: 'Map the user journey and page structure before moving into visual design.' },
  { number: '04', title: 'Visual design', description: 'Shape the brand-led interface, responsive layouts and key interaction patterns.' },
  { number: '05', title: 'Development & integration', description: 'Build the experience and connect the agreed forms, links and business tools.' },
  { number: '06', title: 'Review, testing & launch', description: 'Check key flows across screen sizes, refine details and prepare the site for launch.' },
  { number: '07', title: 'Ongoing support', description: 'Discuss updates, improvements and the next useful steps after the website goes live.' },
];
