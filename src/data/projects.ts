import { DivisionId } from './services';

export type ProjectCategory = 'All Projects' | 'Swimming Pool Projects' | 'Civil Works' | 'Pavement & External Works';

export type PoolSubcategory =
  | 'All Pool Types'
  | 'Villa Pools'
  | 'Hotel Pools'
  | 'Infinity Pools'
  | 'Pool Renovation'
  | 'Night Lighting'
  | 'Water Features';

export interface ProjectItem {
  id: string;
  title: string;
  divisionId: DivisionId;
  category: Exclude<ProjectCategory, 'All Projects'>;
  poolSubcategory?: Exclude<PoolSubcategory, 'All Pool Types'>;
  location: string;
  shortDescription: string;
  overview: string;
  scopeOfWork: string[];
  specifications: { label: string; value: string }[];
  image: string;
  gallery: { image: string; caption: string }[];
  isIllustrativeDemo: true;
  featuredOnHome?: boolean;
}

export const POOL_SUBCATEGORIES: PoolSubcategory[] = [
  'All Pool Types',
  'Villa Pools',
  'Hotel Pools',
  'Infinity Pools',
  'Pool Renovation',
  'Night Lighting',
  'Water Features',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'palm-jumeirah-infinity',
    title: 'Luxury Infinity Villa Pool',
    divisionId: 'pool',
    category: 'Swimming Pool Projects',
    poolSubcategory: 'Infinity Pools',
    location: 'Palm Jumeirah, Dubai',
    shortDescription:
      'Cantilevered infinity-edge private villa pool with travertine deck integration and balanced perimeter surge channel.',
    overview:
      'An illustrative example showcasing coastal infinity-edge swimming pool engineering, combining an architectural horizon weir with concealed plant-room hydraulics and natural stone coping.',
    scopeOfWork: [
      'Structural pool shell & infinity weir construction',
      'Concealed balance tank & waterproofing coordination',
      'Glass mosaic interior tiling & travertine surround',
      'Variable-speed filtration, chiller integration & LED lighting',
    ],
    specifications: [
      { label: 'Pool Type', value: 'Infinity Edge / Overflow' },
      { label: 'Illustrative Dimensions', value: '12.0 m × 5.0 m' },
      { label: 'Finish', value: 'Glass Mosaic & Travertine Coping' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/hero_infinity_pool_1797582645106.jpg',
    gallery: [
      {
        image: '/src/assets/images/hero_infinity_pool_1797582645106.jpg',
        caption: 'Golden hour infinity edge perspective and travertine deck',
      },
      {
        image: '/src/assets/images/pool_mep_equipment_1797582648820.jpg',
        caption: 'Illustrative plant-room manifold and filtration layout',
      },
    ],
    isIllustrativeDemo: true,
    featuredOnHome: true,
  },
  {
    id: 'al-marjan-resort-waterfalls',
    title: 'Resort Swimming Pool & Waterfalls',
    divisionId: 'pool',
    category: 'Swimming Pool Projects',
    poolSubcategory: 'Hotel Pools',
    location: 'Al Marjan Island, Ras Al Khaimah',
    shortDescription:
      'Hospitality-grade swimming pool featuring dual stainless steel water curtains, dark slate perimeter coping, and night lighting.',
    overview:
      'An illustrative hospitality showcase demonstrating high-capacity circulation design paired with architectural sheer cascades and multi-zone underwater illumination.',
    scopeOfWork: [
      'Commercial-grade filtration and circulation piping',
      'Stainless steel sheer waterfall blade installation',
      'Dark basalt/slate perimeter coping & anti-slip steps',
      'Submersible RGBW lighting & plant automation',
    ],
    specifications: [
      { label: 'Pool Type', value: 'Hospitality Overflow & Water Feature' },
      { label: 'Illustrative Dimensions', value: '18.0 m × 7.5 m' },
      { label: 'Feature', value: 'Stainless Steel Cascade Blade' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/division_pool_engineering_1797582646069.jpg',
    gallery: [
      {
        image: '/src/assets/images/division_pool_engineering_1797582646069.jpg',
        caption: 'Twilight resort basin with sheer cascade and underwater LEDs',
      },
      {
        image: '/src/assets/images/pool_mep_equipment_1797582648820.jpg',
        caption: 'Dual commercial sand filtration and automated dosing panel',
      },
    ],
    isIllustrativeDemo: true,
    featuredOnHome: true,
  },
  {
    id: 'saadiyat-estate-pool-spa',
    title: 'Private Estate Villa Pool & Spa',
    divisionId: 'pool',
    category: 'Swimming Pool Projects',
    poolSubcategory: 'Villa Pools',
    location: 'Saadiyat Island, Abu Dhabi',
    shortDescription:
      'Courtyard residence swimming pool with integrated raised hydro-spa, natural mosaic finish, and timber-stone terrace.',
    overview:
      'An illustrative private residence example highlighting compact courtyard integration with a dedicated spa zone, thermal heating/cooling, and low-glare travertine decking.',
    scopeOfWork: [
      'Integrated main basin and raised spa structural shell',
      'Dedicated spa air-blower & hydro-jet plumbing',
      'Natural mosaic tiling and teak/travertine surround',
      'Inverter heater/chiller installation & commissioning',
    ],
    specifications: [
      { label: 'Pool Type', value: 'Skimmer Pool + Integrated Spa' },
      { label: 'Illustrative Dimensions', value: '9.5 m × 4.5 m' },
      { label: 'Finish', value: 'Natural Stone Mosaic & Teak Deck' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/project_villa_pool_1797582646175.jpg',
    gallery: [
      {
        image: '/src/assets/images/project_villa_pool_1797582646175.jpg',
        caption: 'Courtyard villa pool with integrated raised mosaic spa',
      },
    ],
    isIllustrativeDemo: true,
    featuredOnHome: true,
  },
  {
    id: 'al-zahia-renovation',
    title: 'Modern Pool Renovation',
    divisionId: 'pool',
    category: 'Swimming Pool Projects',
    poolSubcategory: 'Pool Renovation',
    location: 'Al Zahia, Sharjah',
    shortDescription:
      'Complete interior surface restoration, waterproofing remediation, coping replacement, and plant-room equipment upgrade.',
    overview:
      'An illustrative refurbishment example demonstrating how older residential pools can be restored with fresh waterproofing, contemporary mosaics, and energy-efficient plant hardware.',
    scopeOfWork: [
      'Removal of aged tiles and hollow screed pockets',
      'Two-coat cementitious waterproofing & flood testing',
      'Full re-tiling, epoxy grouting & coping refurbishment',
      'Pump, sand filter & salt chlorinator upgrade',
    ],
    specifications: [
      { label: 'Pool Type', value: 'Refurbished Villa Skimmer Pool' },
      { label: 'Illustrative Dimensions', value: '8.0 m × 4.0 m' },
      { label: 'Scope', value: 'Waterproofing, Re-Tiling & MEP Upgrade' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/pool_mep_equipment_1797582648820.jpg',
    gallery: [
      {
        image: '/src/assets/images/pool_mep_equipment_1797582648820.jpg',
        caption: 'Upgraded Schedule-80 PVC manifold, pumps, and sand filters',
      },
      {
        image: '/src/assets/images/project_villa_pool_1797582646175.jpg',
        caption: 'Restored mosaic finish and clean terrace perimeter',
      },
    ],
    isIllustrativeDemo: true,
  },
  {
    id: 'business-bay-night-lighting',
    title: 'Boutique Hotel Pool with Night Lighting',
    divisionId: 'pool',
    category: 'Swimming Pool Projects',
    poolSubcategory: 'Night Lighting',
    location: 'Business Bay, Dubai',
    shortDescription:
      'Architectural twilight pool installation focused on low-voltage LED luminaire placement and perimeter deck illumination.',
    overview:
      'An illustrative hospitality lighting showcase demonstrating balanced underwater beam angles, step-edge visibility, and automated dusk-to-dawn scene control.',
    scopeOfWork: [
      'Submersible IP68 LED fixture & niche layout',
      'Low-voltage transformer & control relay integration',
      'Perimeter coping & step-tread safety illumination',
      'Commissioning & night-time luminance verification',
    ],
    specifications: [
      { label: 'Pool Type', value: 'Hospitality Deck Pool' },
      { label: 'Lighting System', value: '12V DC IP68 Architectural LED' },
      { label: 'Control', value: 'Programmable Scene Timer' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/division_pool_engineering_1797582646069.jpg',
    gallery: [
      {
        image: '/src/assets/images/division_pool_engineering_1797582646069.jpg',
        caption: 'Even underwater illumination and dark slate deck framing',
      },
    ],
    isIllustrativeDemo: true,
  },
  {
    id: 'al-jurf-waterfall',
    title: 'Modern Courtyard Pool & Sheer Waterfall',
    divisionId: 'pool',
    category: 'Swimming Pool Projects',
    poolSubcategory: 'Water Features',
    location: 'Al Jurf, Ajman',
    shortDescription:
      'Private residential pool with cantilevered sheer waterfall blade, dedicated feature booster pump, and tranquil courtyard finish.',
    overview:
      'An illustrative residential water-feature example pairing clean geometric pool lines with a smooth sheet-flow cascade and concealed valve control.',
    scopeOfWork: [
      'Feature wall civil blockwork & waterproofing',
      'Stainless steel sheer waterfall blade installation',
      'Dedicated hydraulic supply with flow-tuning valve',
      'Surface finishing and operational commissioning',
    ],
    specifications: [
      { label: 'Pool Type', value: 'Courtyard Pool + Sheer Cascade' },
      { label: 'Illustrative Dimensions', value: '7.5 m × 3.8 m' },
      { label: 'Feature', value: '900 mm Sheer Descent Waterfall' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/project_villa_pool_1797582646175.jpg',
    gallery: [
      {
        image: '/src/assets/images/project_villa_pool_1797582646175.jpg',
        caption: 'Minimalist courtyard geometry and warm travertine perimeter',
      },
    ],
    isIllustrativeDemo: true,
  },
  {
    id: 'civil-subcontracting-commercial',
    title: 'Commercial Podium Blockwork & Waterproofing Package',
    divisionId: 'civil',
    category: 'Civil Works',
    location: 'Jumeirah Village Circle, Dubai',
    shortDescription:
      'Subcontracting package covering structural masonry partitions, wet-area waterproofing, and MEP first-fix wall coordination.',
    overview:
      'An illustrative civil subcontracting package highlighting coordinated masonry blockwork, continuous basement/podium waterproofing protection, and clean site logistics.',
    scopeOfWork: [
      'Hollow & solid concrete blockwork installation',
      'Bituminous & cementitious waterproofing application',
      'Protection board & screed preparation works',
      'MEP sleeve, conduit & riser coordination',
    ],
    specifications: [
      { label: 'Division', value: 'Civil & Subcontracting Works' },
      { label: 'Scope Focus', value: 'Blockwork, Waterproofing & MEP Support' },
      { label: 'Sector', value: 'Commercial & Multi-Unit Residential' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/division_civil_works_1797582646641.jpg',
    gallery: [
      {
        image: '/src/assets/images/division_civil_works_1797582646641.jpg',
        caption: 'Masonry blockwork courses and slab waterproofing detailing',
      },
    ],
    isIllustrativeDemo: true,
    featuredOnHome: true,
  },
  {
    id: 'civil-mep-villa-cluster',
    title: 'Residential Cluster MEP & Associated Civil Works',
    divisionId: 'civil',
    category: 'Civil Works',
    location: 'Khalifa City, Abu Dhabi',
    shortDescription:
      'Coordinated plumbing, electrical containment, equipment plinth construction, and drainage chamber works for multi-villa plots.',
    overview:
      'An illustrative civil and MEP subcontracting case showing clean pipe manifolds, concrete equipment pads, and coordinated utility duct banks.',
    scopeOfWork: [
      'Reinforced concrete plant pads and drainage chambers',
      'First-fix and second-fix plumbing & electrical containment',
      'Hydrostatic pressure testing and continuity checks',
      'Civil patching, screeding, and finishing handback',
    ],
    specifications: [
      { label: 'Division', value: 'Civil & Subcontracting Works' },
      { label: 'Scope Focus', value: 'MEP Subcontracting & Civil Support' },
      { label: 'Sector', value: 'Residential Villas' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/pool_mep_equipment_1797582648820.jpg',
    gallery: [
      {
        image: '/src/assets/images/pool_mep_equipment_1797582648820.jpg',
        caption: 'Precision mechanical piping and electrical panel mounting',
      },
    ],
    isIllustrativeDemo: true,
  },
  {
    id: 'pavement-boulevard-interlock',
    title: 'Residential Community Driveway & Interlock Boulevard',
    divisionId: 'pavement',
    category: 'Pavement & External Works',
    location: 'Dubai Hills, Dubai',
    shortDescription:
      'Two-tone charcoal and sand interlocking concrete pavers with curved granite kerbstones and precision surface drainage gradients.',
    overview:
      'An illustrative pavement and external works showcase demonstrating heavy-duty sub-base preparation, curved kerbstone setting, and tight-joint architectural interlocking pavers.',
    scopeOfWork: [
      'Sub-grade excavation & road-base compaction',
      'Precast/granite kerbstone setting & concrete haunching',
      'Two-tone interlocking paver laying & perimeter cuts',
      'Plate compaction, joint sand brushing & level inspection',
    ],
    specifications: [
      { label: 'Division', value: 'Pavement & External Works' },
      { label: 'Scope Focus', value: 'Interlocking Tiles & Kerbstones' },
      { label: 'Application', value: 'Villa Driveways & Community Walkways' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/division_pavement_works_1797582646912.jpg',
    gallery: [
      {
        image: '/src/assets/images/division_pavement_works_1797582646912.jpg',
        caption: 'Curved kerbstone edge restraint and patterned interlock pavers',
      },
    ],
    isIllustrativeDemo: true,
    featuredOnHome: true,
  },
  {
    id: 'pavement-courtyard-hardscape',
    title: 'External Courtyard Paving & Kerbstone Perimeter',
    divisionId: 'pavement',
    category: 'Pavement & External Works',
    location: 'Al Hamra, Ras Al Khaimah',
    shortDescription:
      'Coordinated external paving, perimeter kerb edging, and stormwater channel grading across residential terraces.',
    overview:
      'An illustrative external development project integrating clean slab paving, pedestrian thresholds, and storm-drain falls around landscaped villa grounds.',
    scopeOfWork: [
      'External sub-base grading and stormwater slope setting',
      'Kerbstone perimeter alignment & concrete haunching',
      'External stone & concrete slab paving installation',
      'Joint grouting and final surface drainage inspection',
    ],
    specifications: [
      { label: 'Division', value: 'Pavement & External Works' },
      { label: 'Scope Focus', value: 'External Paving & Kerbstone Edging' },
      { label: 'Application', value: 'Villa Courtyards & Pedestrian Promenades' },
      { label: 'Status Label', value: 'Illustrative Demo Project' },
    ],
    image: '/src/assets/images/division_pavement_works_1797582646912.jpg',
    gallery: [
      {
        image: '/src/assets/images/division_pavement_works_1797582646912.jpg',
        caption: 'Finished external walkway paving and landscaped kerb borders',
      },
    ],
    isIllustrativeDemo: true,
  },
];

export const ILLUSTRATIVE_CLIENT_SCENARIOS = [
  {
    id: 'scenario-1',
    quote:
      'Coordinating the villa pool shell, waterproofing, and courtyard interlocking paving under a single engineering team kept site interfaces clear from excavation through handover.',
    attribution: 'Illustrative Villa Owner Scenario — Residential Development',
    division: 'Pool & External Works',
  },
  {
    id: 'scenario-2',
    quote:
      'Structured weekly AMC inspections and documented water-chemistry logs gave our property team predictable plant-room upkeep across peak summer temperatures.',
    attribution: 'Illustrative Hospitality Facility Scenario — Resort Operations',
    division: 'Annual Maintenance Contract',
  },
  {
    id: 'scenario-3',
    quote:
      'Having dependable subcontracting support for blockwork, waterproofing, and kerbstone alignment helped keep our external civil schedule on track.',
    attribution: 'Illustrative Main Contractor Scenario — Commercial Site',
    division: 'Civil & Pavement Works',
  },
];
