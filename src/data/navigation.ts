export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'amc'
  | 'projects'
  | 'calculators'
  | 'contact';

export interface NavItem {
  id: PageRoute;
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About Us', path: '/about' },
  { id: 'services', label: 'Services', path: '/services' },
  { id: 'amc', label: 'AMC Packages', path: '/amc' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'calculators', label: 'Calculators', path: '/calculators' },
  { id: 'contact', label: 'Contact Us', path: '/contact' },
];

export const UAE_EMIRATES = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
] as const;

export type UAEEmirate = (typeof UAE_EMIRATES)[number];

export const PLACEHOLDER_CONTACT = {
  phone: '+971 4 000 0000 (Demo Placeholder)',
  email: 'enquiries@ees-engineering-demo.ae',
  coverage: 'Serving developments across all seven Emirates of the UAE',
  hours: 'Monday – Saturday · 08:00 AM – 06:00 PM GST (Illustrative Placeholder)',
  note: 'Contact details shown above are placeholders for demonstration purposes.',
};
