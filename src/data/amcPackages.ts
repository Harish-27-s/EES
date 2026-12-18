export interface AMCPackage {
  id: 'basic' | 'standard' | 'premium' | 'commercial';
  name: string;
  subtitle: string;
  monthlyPriceAED: number | null;
  visitsLabel: string;
  recommended?: boolean;
  ctaLabel: string;
  highlights: string[];
  detailedScope: string[];
}

export const AMC_PACKAGES: AMCPackage[] = [
  {
    id: 'basic',
    name: 'Basic Pool AMC',
    subtitle: 'Essential weekly care for compact private villa pools',
    monthlyPriceAED: 499,
    visitsLabel: '1 visit per week · 4 visits / month',
    ctaLabel: 'Enquire About Basic',
    highlights: [
      '1 visit per week (4 visits per month)',
      'Water testing and chemical balancing',
      'Surface skimming and debris removal',
      'Filter basket cleaning',
      'Pump and filter operational inspection',
      'Routine chemicals included in reference package',
      'Emergency support access',
      'One pre-holiday deep cleaning offer',
    ],
    detailedScope: [
      'Testing pH, free chlorine, and total alkalinity levels at each visit',
      'Clearing skimmer and pump hair-lint baskets',
      'Checking pressure gauge readings and visible pipework joints',
      'Scheduling one complimentary pre-holiday basin refresh annually (illustrative)',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Pool AMC',
    subtitle: 'Balanced twice-weekly maintenance for active family villas',
    monthlyPriceAED: 799,
    visitsLabel: '2 visits per week · 8 visits / month',
    recommended: true,
    ctaLabel: 'Enquire About Standard',
    highlights: [
      '2 visits per week (8 visits per month)',
      'Routine cleaning and balancing chemicals included',
      'Deep manual vacuum cleaning',
      'Waterline tile scrubbing and brushing',
      'Filter backwashing and pressure checks',
      'Heater / chiller operational inspection',
      'Illustrative emergency response target',
      'Underwater LED lighting inspection',
      'One annual deep cleaning service',
    ],
    detailedScope: [
      'Twice-weekly visits ideal for dusty or high-usage outdoor UAE pools',
      'Full basin vacuuming, wall brushing, and tile waterline degreasing',
      'Backwashing sand/glass filters and checking thermal unit flow switches',
      'Visual verification of underwater LED operation and transformer safety',
    ],
  },
  {
    id: 'premium',
    name: 'Premium VIP AMC',
    subtitle: 'Comprehensive three-times-weekly care for estate & showcase pools',
    monthlyPriceAED: 1299,
    visitsLabel: '3 visits per week · 12 visits / month',
    ctaLabel: 'Enquire About Premium',
    highlights: [
      '3 visits per week (12 visits per month)',
      'Premium maintenance chemicals included',
      'Specialist engineering supervision',
      'Equipment servicing and seal/valve lubrication',
      'Water feature, cascade, and hydro-jet inspections',
      'Priority emergency support dispatch',
      'Chlorinator and automation calibration checks',
      'Two event pre-cleaning visits per year',
    ],
    detailedScope: [
      'High-frequency care suited for infinity pools, spas, and complex water features',
      'Scheduled valve lubrication, O-ring inspection, and dosing probe checks',
      'Pre-event deep cleaning and polish visits twice annually upon advance notice',
      'Supervisory engineering reviews for preventive asset longevity',
    ],
  },
  {
    id: 'commercial',
    name: 'Commercial & Resort AMC',
    subtitle: 'Tailored programmes for hotels, compounds & community pools',
    monthlyPriceAED: null,
    visitsLabel: 'Custom schedule · Tailored frequency',
    ctaLabel: 'Request Custom Quote',
    highlights: [
      'Custom maintenance schedules aligned to bather load',
      'Dedicated technician assignment options',
      'Structured chemical inventory management',
      'Documented maintenance and chemistry logs',
      'Commercial pump and filtration servicing',
      'Dedicated account coordination',
      'Routine water-testing arrangements',
      'Safety and operational inspection coordination',
    ],
    detailedScope: [
      'Site-assessed programme scoped to total water volume and commercial plant layout',
      'Coordination with facility management teams for off-peak servicing windows',
      'Clear reporting logs and preventive maintenance scheduling (subject to contract scope)',
    ],
  },
];

export interface AMCComparisonRow {
  feature: string;
  basic: string;
  standard: string;
  premium: string;
  commercial: string;
}

export const AMC_COMPARISON_ROWS: AMCComparisonRow[] = [
  {
    feature: 'Visit Frequency',
    basic: '1× / week (4/mo)',
    standard: '2× / week (8/mo)',
    premium: '3× / week (12/mo)',
    commercial: 'Custom Schedule',
  },
  {
    feature: 'Water Testing & Balancing',
    basic: 'Included',
    standard: 'Included',
    premium: 'Included + Logs',
    commercial: 'Custom Logging',
  },
  {
    feature: 'Deep Vacuum & Tile Scrubbing',
    basic: 'Skimming & Baskets',
    standard: 'Included',
    premium: 'Included',
    commercial: 'Included',
  },
  {
    feature: 'Heater / Chiller Inspection',
    basic: 'Visual Check',
    standard: 'Included',
    premium: 'Full Servicing Check',
    commercial: 'Plant-Room Scope',
  },
  {
    feature: 'Automation & Chlorinator Calibration',
    basic: '—',
    standard: 'Basic Check',
    premium: 'Included',
    commercial: 'Included',
  },
  {
    feature: 'Pre-Holiday / Event Deep Cleans',
    basic: '1× Pre-Holiday',
    standard: '1× Annual Deep Clean',
    premium: '2× Event Visits / Year',
    commercial: 'By Arrangement',
  },
];

export const AMC_FAQS = [
  {
    question: 'Are the AED prices and 10% annual discount final binding quotes?',
    answer:
      'No. All AMC figures, visit inclusions, response targets, and the 10% annual billing discount displayed on this page are illustrative reference packages for demonstration. Final EES pricing is confirmed following a site inspection of pool size, plant-room accessibility, and water features.',
  },
  {
    question: 'Are routine pool maintenance chemicals included in the residential packages?',
    answer:
      'In the illustrative Basic, Standard, and Premium packages, routine water-balancing chemicals (chlorine/salt top-ups, pH regulators, and algaecides as applicable) are outlined as part of the reference package. Specialised remediation treatments or major equipment replacements are quoted separately.',
  },
  {
    question: 'Can I upgrade or adjust my visit frequency seasonally?',
    answer:
      'Yes. Many UAE residential properties see heavier dust exposure and thermal load during summer months. Visit schedules and transition between Basic, Standard, and Premium tiers can be discussed during contract confirmation.',
  },
  {
    question: 'Do you service pools that were not constructed by EES?',
    answer:
      'Yes. Following an initial technical assessment of the pool basin, filtration system, and electrical controls, EES can propose an AMC schedule for existing residential, villa, and commercial pools across the UAE.',
  },
];
