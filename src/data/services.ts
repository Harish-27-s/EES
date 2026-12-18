export type DivisionId = 'pool' | 'civil' | 'pavement';

export type ServiceVisualKey =
  | 'photo-hero-pool'
  | 'photo-resort-pool'
  | 'photo-villa-pool'
  | 'photo-mep-plant'
  | 'photo-civil-site'
  | 'photo-pavement-site'
  | 'svg-pool-design'
  | 'svg-pool-maintenance'
  | 'svg-pool-cleaning'
  | 'svg-pool-renovation'
  | 'svg-pool-lighting'
  | 'svg-pool-water-features'
  | 'svg-pool-automation'
  | 'svg-pool-leak'
  | 'svg-pool-commissioning'
  | 'svg-pool-amc'
  | 'svg-civil-waterproofing'
  | 'svg-civil-blockwork'
  | 'svg-civil-mep'
  | 'svg-civil-general'
  | 'svg-pavement-interlock'
  | 'svg-pavement-kerbstone'
  | 'svg-pavement-external';

export interface EngineeringService {
  id: string;
  code: string;
  name: string;
  divisionId: DivisionId;
  shortIntro: string;
  detailedDescription: string;
  scopeOfWork: string[];
  keyActivities: string[];
  deliverables: string[];
  visual: ServiceVisualKey;
  featured?: boolean;
}

export interface ServiceDivision {
  id: DivisionId;
  number: string;
  name: string;
  shortLabel: string;
  themeName: string;
  circleImage: string;
  circleImageAlt: string;
  summary: string;
  accentHex: string;
  accentSoftBg: string;
  accentBorder: string;
  accentText: string;
  ringClass: string;
  services: EngineeringService[];
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'pool',
    number: '01',
    name: 'Swimming Pool Engineering',
    shortLabel: 'Pool Engineering',
    themeName: 'Blue / Slate',
    circleImage: '/src/assets/images/division_pool_engineering_1797582646069.jpg',
    circleImageAlt: 'Illuminated resort swimming pool with sheer water feature at dusk',
    summary:
      'End-to-end swimming pool design coordination, structural construction, MEP systems, water features, automation, renovation, and scheduled annual maintenance.',
    accentHex: '#287FA3',
    accentSoftBg: 'bg-[#EAF3F7]',
    accentBorder: 'border-[#287FA3]/25',
    accentText: 'text-[#287FA3]',
    ringClass: 'ring-[#287FA3]',
    services: [
      {
        id: 'pool-design',
        code: 'A',
        name: 'Swimming Pool Design',
        divisionId: 'pool',
        shortIntro:
          'Concept development, spatial layout planning, and technical design coordination tailored to site geometry and client requirements.',
        detailedDescription:
          'Structured pool design engineering bridging architectural intent with hydraulic and structural buildability across skimmer, overflow, infinity-edge, and plunge configurations.',
        scopeOfWork: [
          'Concept development and architectural integration',
          'Pool layout planning and circulation zoning',
          'Multi-discipline design coordination',
          'Technical specifications and equipment scheduling',
        ],
        keyActivities: [
          'Site footprint assessment and elevation profiling',
          'Hydraulic turnover and filtration sizing calculations',
          'Preparation of coordinated concept layouts and finishes schedules',
        ],
        deliverables: [
          'Concept layout & dimensional drawings',
          'Preliminary MEP & hydraulic specifications',
          'Material and finish coordination schedule',
        ],
        visual: 'svg-pool-design',
      },
      {
        id: 'pool-construction',
        code: 'B',
        name: 'Swimming Pool Construction',
        divisionId: 'pool',
        shortIntro:
          'Full-scope pool construction encompassing structural shell coordination, waterproofing, tiling finishes, and final commissioning.',
        detailedDescription:
          'Disciplined execution of residential, villa, and hospitality swimming pools built for structural durability, watertight integrity, and refined architectural finishes.',
        scopeOfWork: [
          'Pool construction and excavation coordination',
          'Structural shell and associated civil works',
          'Waterproofing coordination and water-retention checks',
          'Surface finishing, mosaic/ceramic tiling, and coping',
          'System testing and handover commissioning',
        ],
        keyActivities: [
          'Setting out, formwork, reinforcement, and concrete shell works',
          'First-fix hydraulic pipework and embedded fitting installation',
          'Multi-coat waterproofing coordination and flood testing',
        ],
        deliverables: [
          'Completed watertight structural pool shell',
          'Installed circulation plant & tiled finishes',
          'Commissioned pool ready for operation',
        ],
        visual: 'photo-hero-pool',
        featured: true,
      },
      {
        id: 'pool-maintenance',
        code: 'C',
        name: 'Swimming Pool Maintenance',
        divisionId: 'pool',
        shortIntro:
          'Scheduled routine maintenance, water-quality monitoring, chemical balancing, and proactive plant-room equipment inspections.',
        detailedDescription:
          'Consistent operational care designed to keep water chemistry balanced, circulation systems responsive, and pool surfaces protected across seasonal temperature swings.',
        scopeOfWork: [
          'Scheduled routine maintenance visits',
          'Water-quality monitoring and parameter logging',
          'Chemical balancing (pH, chlorine, alkalinity)',
          'Pump, filter, and valve inspections',
        ],
        keyActivities: [
          'On-site water chemistry testing and controlled dosing',
          'Inspection of mechanical seals, pressure gauges, and strainers',
          'Early detection of wear or circulation anomalies',
        ],
        deliverables: [
          'Routine visit service checklist',
          'Balanced, clear, safe swimming water',
          'Equipment condition advisories',
        ],
        visual: 'svg-pool-maintenance',
      },
      {
        id: 'pool-cleaning',
        code: 'D',
        name: 'Pool Cleaning',
        divisionId: 'pool',
        shortIntro:
          'Thorough manual vacuuming, wall and tile brushing, surface skimming, filter media cleaning, and targeted algae treatment.',
        detailedDescription:
          'Dedicated physical cleaning routines tailored for UAE outdoor exposure, keeping basins free of windborne dust, organic debris, and waterline scaling.',
        scopeOfWork: [
          'Manual and assisted vacuum cleaning',
          'Wall, step, and waterline tile brushing',
          'Surface skimming and skimmer basket clearing',
          'Filter backwashing / cartridge cleaning',
          'Algae treatment and shock recovery',
        ],
        keyActivities: [
          'Debris removal from basin floor, steps, and balance tanks',
          'Scrubbing waterline tiles and overflow channels',
          'Backwashing media filters to restore design flow rates',
        ],
        deliverables: [
          'Debris-free basin and clear surface water',
          'Cleaned baskets and flushed filter media',
          'Algae-cleared and brushed interior surfaces',
        ],
        visual: 'svg-pool-cleaning',
      },
      {
        id: 'pool-renovation',
        code: 'E',
        name: 'Pool Renovation and Repair',
        divisionId: 'pool',
        shortIntro:
          'Targeted tile replacement, structural and surface repairs, waterproofing-related remediation, and plant equipment upgrades.',
        detailedDescription:
          'Practical refurbishment of ageing or damaged swimming pools to restore watertight performance, refresh finishes, and improve mechanical reliability.',
        scopeOfWork: [
          'Damaged or debonded tile replacement',
          'Minor structural and coping repairs',
          'Waterproofing-related remedial works',
          'Interior surface and grout restoration',
          'Outdated circulation equipment replacement',
        ],
        keyActivities: [
          'Draining, surface stripping, and substrate soundness checks',
          'Re-grouting, tile replacement, and waterproofing remediation',
          'Upgrading inefficient pumps, filters, or pipework manifolds',
        ],
        deliverables: [
          'Restored interior finish and coping alignment',
          'Remediated waterproofing zones',
          'Refreshed, reliable mechanical equipment',
        ],
        visual: 'photo-villa-pool',
        featured: true,
      },
      {
        id: 'pool-equipment',
        code: 'F',
        name: 'Pool Equipment Installation',
        divisionId: 'pool',
        shortIntro:
          'Installation and integration of circulation pumps, filtration units, chlorination systems, and pool heating/cooling units.',
        detailedDescription:
          'Clean mechanical plant-room execution with properly sized manifolds, isolation valves, and weather-rated equipment suited for demanding summer ambient conditions.',
        scopeOfWork: [
          'Circulation and booster pumps installation',
          'Sand, glass-media, or cartridge filters',
          'Chlorination and dosing systems',
          'Inverter heating and cooling equipment',
          'Associated manifold piping and electrical connections',
        ],
        keyActivities: [
          'Plant-room layout and Schedule-80 PVC manifold fabrication',
          'Installation of isolation valves, non-return valves, and gauges',
          'Alignment and electrical coordination for pumps and chillers',
        ],
        deliverables: [
          'Neatly piped mechanical plant room',
          'Installed filtration and thermal control units',
          'Operational flow verification',
        ],
        visual: 'photo-mep-plant',
      },
      {
        id: 'pool-lighting',
        code: 'G',
        name: 'Pool Lighting and Accessories',
        divisionId: 'pool',
        shortIntro:
          'Underwater LED lighting installation, fixture replacement, safety handrails, ladders, and deck accessory upgrades.',
        detailedDescription:
          'Safe low-voltage architectural pool illumination and functional stainless-steel accessories that enhance night-time usability and pool ergonomics.',
        scopeOfWork: [
          'Underwater LED lighting installation',
          'Existing luminaire and transformer replacement',
          'Pool ladders, handrails, and deck accessories',
          'Skimmer, return, and fitting upgrades',
        ],
        keyActivities: [
          'Niche and conduit sealing coordination',
          'Low-voltage transformer sizing and IP68 connection checks',
          'Anchoring stainless-steel ladders and rails cleanly into coping',
        ],
        deliverables: [
          'Even, safe underwater illumination',
          'Properly bonded transformers and junction boxes',
          'Securely anchored pool accessories',
        ],
        visual: 'svg-pool-lighting',
      },
      {
        id: 'pool-water-features',
        code: 'H',
        name: 'Water Features',
        divisionId: 'pool',
        shortIntro:
          'Engineering and installation of architectural waterfalls, water curtains, sheer cascades, and dedicated booster circuits.',
        detailedDescription:
          'Custom hydraulic water features engineered for smooth laminar flow, balanced acoustic presence, and seamless visual integration with pool surrounds.',
        scopeOfWork: [
          'Architectural waterfalls and rock/stone cascades',
          'Stainless steel sheer water curtains',
          'Deck jets and laminar cascades',
          'Dedicated feature pumps and control valves',
        ],
        keyActivities: [
          'Hydraulic head and flow-rate balancing for uniform sheet flow',
          'Waterproofed weir wall and blade housing installation',
          'Independent valve control for adjustable cascade profiles',
        ],
        deliverables: [
          'Integrated water feature assembly',
          'Dedicated hydraulic feed and control valving',
          'Balanced flow commissioning',
        ],
        visual: 'photo-resort-pool',
      },
      {
        id: 'pool-automation',
        code: 'I',
        name: 'Pool Automation',
        divisionId: 'pool',
        shortIntro:
          'Smart automation controllers, scheduled filtration timers, dosing integration, and unified feature switching.',
        detailedDescription:
          'Practical control panels and automation modules enabling predictable filtration schedules, lighting scenes, and coordinated thermal management.',
        scopeOfWork: [
          'Automation control panels and relays',
          'Programmable filtration and lighting control systems',
          'Pump, heater/chiller, and chlorinator integration',
        ],
        keyActivities: [
          'Panel wiring and relay channel mapping',
          'Sensor calibration and timer programming',
          'User handover demonstration of control modes',
        ],
        deliverables: [
          'Configured automation control panel',
          'Integrated schedules for plant and lighting',
          'Operator guide at handover',
        ],
        visual: 'svg-pool-automation',
      },
      {
        id: 'pool-leak-detection',
        code: 'J',
        name: 'Leak Detection',
        divisionId: 'pool',
        shortIntro:
          'Systematic pool inspection, line pressure-testing coordination, and targeted leak identification and repair planning.',
        detailedDescription:
          'Methodical diagnostic evaluation distinguishing normal evaporation from structural shell seepage or underground hydraulic line losses.',
        scopeOfWork: [
          'Visual and structural pool basin inspection',
          'Underground pipework pressure-testing coordination',
          'Fitting, light niche, and joint leak identification',
          'Targeted repair coordination',
        ],
        keyActivities: [
          'Static water-loss isolation checks (shell vs. circulation)',
          'Pressure gauging on suction, return, and main drain lines',
          'Remedial scope definition with minimal surface disruption',
        ],
        deliverables: [
          'Diagnostic inspection findings',
          'Isolated fault zone identification',
          'Practical remediation plan',
        ],
        visual: 'svg-pool-leak',
      },
      {
        id: 'pool-commissioning',
        code: 'K',
        name: 'Testing and Commissioning',
        divisionId: 'pool',
        shortIntro:
          'Comprehensive system testing, equipment safety checks, operational verification, and structured client handover.',
        detailedDescription:
          'Pre-handover engineering verification ensuring every pump, filter, valve, underwater light, and water-chemistry baseline performs reliably under load.',
        scopeOfWork: [
          'Hydraulic and pressure system testing',
          'Mechanical and electrical equipment checks',
          'Operational and safety verification',
          'Client orientation and formal handover',
        ],
        keyActivities: [
          'Verification of flow rates, filter differential pressure, and amp draw',
          'Testing emergency shut-offs, RCD protection, and lighting circuits',
          'Compiling handover documentation and maintenance orientation',
        ],
        deliverables: [
          'Commissioning check sheet',
          'Verified operational water-chemistry baseline',
          'Structured system handover',
        ],
        visual: 'svg-pool-commissioning',
      },
      {
        id: 'pool-amc',
        code: 'L',
        name: 'Annual Maintenance Contracts',
        divisionId: 'pool',
        shortIntro:
          'Structured annual maintenance plans covering routine visits, water treatment, cleaning, and preventive plant inspections.',
        detailedDescription:
          'Tailored residential and hospitality maintenance contracts protecting pool finishes and mechanical assets year-round with predictable scheduled care.',
        scopeOfWork: [
          'Scheduled weekly maintenance visits',
          'Preventive plant-room equipment inspections',
          'Basin cleaning and balanced water treatment',
          'Seasonal thermal and filter servicing',
        ],
        keyActivities: [
          'Consistent weekly or multi-weekly technician visits',
          'Water-quality logging and chemical replenishment',
          'Preventive servicing before minor wear escalates',
        ],
        deliverables: [
          'Scheduled maintenance programme',
          'Regular service and chemistry logs',
          'Priority technical support access',
        ],
        visual: 'svg-pool-amc',
      },
    ],
  },
  {
    id: 'civil',
    number: '02',
    name: 'Civil & Subcontracting Works',
    shortLabel: 'Civil & Subcontracting',
    themeName: 'Grey / Stone',
    circleImage: '/src/assets/images/division_civil_works_1797582646641.jpg',
    circleImageAlt: 'Civil construction site showing reinforced concrete slab and blockwork masonry',
    summary:
      'Reliable civil and subcontracting execution covering waterproofing works, masonry blockwork, MEP subcontracting coordination, and supporting site civil packages.',
    accentHex: '#737B83',
    accentSoftBg: 'bg-[#E8E8E5]',
    accentBorder: 'border-[#737B83]/25',
    accentText: 'text-[#343A40]',
    ringClass: 'ring-[#737B83]',
    services: [
      {
        id: 'civil-waterproofing',
        code: 'A',
        name: 'Waterproofing Works',
        divisionId: 'civil',
        shortIntro:
          'Surface preparation, membrane or cementitious waterproofing application, protection layers, and flood-test coordination.',
        detailedDescription:
          'Carefully executed waterproofing systems for wet areas, roofs, basements, planter boxes, and water-retaining structures to prevent moisture ingress.',
        scopeOfWork: [
          'Substrate cleaning and surface preparation',
          'Waterproofing system application (membrane / liquid / cementitious)',
          'Associated screed and protection board works',
          'Field inspection and water-test coordination',
        ],
        keyActivities: [
          'Crack preparation, angle fillets, and corner detailing',
          'Multi-layer application to specified wet-film thickness',
          'Protection board installation prior to backfilling or screed',
        ],
        deliverables: [
          'Prepared and treated structural substrates',
          'Protected continuous waterproofing barrier',
          'Inspection sign-off readiness',
        ],
        visual: 'svg-civil-waterproofing',
        featured: true,
      },
      {
        id: 'civil-blockwork',
        code: 'B',
        name: 'Block Works',
        divisionId: 'civil',
        shortIntro:
          'Precision blockwork installation, structural and partition masonry, boundary walls, and finishing coordination.',
        detailedDescription:
          'Cleanly aligned hollow, solid, and thermal masonry blockwork delivered to tight plumb, level, and mortar-joint tolerances for residential and commercial builds.',
        scopeOfWork: [
          'Internal and external blockwork installation',
          'Structural and non-load-bearing masonry works',
          'Boundary and retaining wall construction',
          'Lintel, stiffener, and plaster-prep coordination',
        ],
        keyActivities: [
          'Setting out wall lines, openings, and damp-proof courses',
          'Laying courses with wall ties, bed-joint reinforcement, and lintels',
          'Coordinating MEP chases and plastering readiness',
        ],
        deliverables: [
          'Plumb, true masonry walls to drawing lines',
          'Coordinated openings and structural stiffeners',
          'Clean surfaces ready for plastering or cladding',
        ],
        visual: 'photo-civil-site',
        featured: true,
      },
      {
        id: 'civil-mep',
        code: 'C',
        name: 'MEP Subcontracting Works',
        divisionId: 'civil',
        shortIntro:
          'Coordinated mechanical, electrical, and plumbing installation packages aligned seamlessly with civil construction schedules.',
        detailedDescription:
          'Integrated first-fix and second-fix MEP subcontracting supporting residential villas, commercial fit-outs, and external utility connections.',
        scopeOfWork: [
          'Mechanical installation and ducting/piping support',
          'Electrical containment, cabling, and distribution works',
          'Plumbing water supply and drainage networks',
          'Interface coordination with civil and finishing trades',
        ],
        keyActivities: [
          'First-fix sleeving, conduit routing, and pressure testing',
          'Second-fix equipment mounting, terminations, and fixtures',
          'Testing, continuity checks, and snag resolution',
        ],
        deliverables: [
          'Tested first-fix concealed services',
          'Installed second-fix MEP fixtures and panels',
          'Coordinated handback to main contractor',
        ],
        visual: 'svg-civil-mep',
      },
      {
        id: 'civil-associated',
        code: 'D',
        name: 'Associated Civil Works',
        divisionId: 'civil',
        shortIntro:
          'Site preparation, civil construction support, structural repair and finishing works, and related subcontracting packages.',
        detailedDescription:
          'Flexible, dependable civil contracting support for villa extensions, equipment plinths, drainage chambers, and concrete remedial works.',
        scopeOfWork: [
          'Civil construction support and concrete works',
          'Site preparation, grading, and setting out',
          'Concrete repair, screeding, and finishing works',
          'Related civil subcontracting activities',
        ],
        keyActivities: [
          'Excavation, blinding concrete, and equipment pad construction',
          'Inspection chambers, duct banks, and surface drainage',
          'Plastering, screeding, and targeted structural repairs',
        ],
        deliverables: [
          'Prepared site areas and cast civil foundations',
          'Completed drainage and utility civil structures',
          'Clean finished civil handover',
        ],
        visual: 'svg-civil-general',
      },
    ],
  },
  {
    id: 'pavement',
    number: '03',
    name: 'Pavement & External Works',
    shortLabel: 'Pavement & External',
    themeName: 'Green / Landscape',
    circleImage: '/src/assets/images/division_pavement_works_1797582646912.jpg',
    circleImageAlt: 'Interlocking concrete pavers and granite kerbstones along a residential UAE driveway',
    summary:
      'Durable external hardscaping and civil paving packages including interlocking tile installation, kerbstone setting, and complete external surface development.',
    accentHex: '#527B59',
    accentSoftBg: 'bg-[#E7EEE5]',
    accentBorder: 'border-[#527B59]/25',
    accentText: 'text-[#294B35]',
    ringClass: 'ring-[#527B59]',
    services: [
      {
        id: 'pavement-interlock',
        code: 'A',
        name: 'Interlocking Tile Installation',
        divisionId: 'pavement',
        shortIntro:
          'Sub-base compaction, bedding sand screed, interlocking concrete paver laying, accurate levelling, and joint sand finishing.',
        detailedDescription:
          'Heavy-duty and architectural interlocking paver installations engineered to resist rutting, ponding, and edge creep across driveways, walkways, and plazas.',
        scopeOfWork: [
          'Sub-grade and surface preparation',
          'Road-base compaction and bedding sand preparation',
          'Interlocking paver installation to pattern',
          'Alignment, edge cutting, and gradient levelling',
          'Plate compaction and joint sand finishing',
        ],
        keyActivities: [
          'Layer compaction and laser-checked drainage slopes',
          'Precision pattern laying and clean perimeter cuts',
          'Vibratory plate compaction and polymer/silica jointing',
        ],
        deliverables: [
          'Compacted, well-drained sub-base',
          'Level, tightly locked paver surface',
          'Cleanly cut edges and filled joints',
        ],
        visual: 'photo-pavement-site',
        featured: true,
      },
      {
        id: 'pavement-kerbstone',
        code: 'B',
        name: 'Kerbstone Installation',
        divisionId: 'pavement',
        shortIntro:
          'Accurate setting out, concrete haunching and base preparation, precast/granite kerbstone alignment, and joint pointing.',
        detailedDescription:
          'Crisp perimeter restraint and road-edge definition with properly bedded and haunched kerbstones ensuring long-term pavement stability.',
        scopeOfWork: [
          'Survey setting out and radius alignment',
          'Concrete bed base preparation',
          'Kerbstone installation and haunching',
          'Line, level, and curve alignment',
          'Mortar jointing and clean finishing',
        ],
        keyActivities: [
          'String-line and level setting along straight runs and curves',
          'Pouring lean-mix concrete bedding and rear haunch support',
          'Tooling uniform mortar joints and cleaning exposed faces',
        ],
        deliverables: [
          'Structurally haunched kerbstone line',
          'Smooth radial transitions and drop kerbs',
          'Clean mortar joints ready for adjacent paving',
        ],
        visual: 'svg-pavement-kerbstone',
        featured: true,
      },
      {
        id: 'pavement-external',
        code: 'C',
        name: 'External Paving Works',
        divisionId: 'pavement',
        shortIntro:
          'Comprehensive external surface preparation, stone or concrete paving installation, gradient levelling, and final inspection.',
        detailedDescription:
          'Coordinated external hardscape packages uniting walkways, villa courtyards, pool surrounds, parking bays, and perimeter thresholds into a cohesive finish.',
        scopeOfWork: [
          'External ground and sub-base preparation',
          'Natural stone, porcelain, or concrete paving installation',
          'Stormwater fall levelling and channel integration',
          'Expansion joints, finishing, and final inspection',
        ],
        keyActivities: [
          'Coordinating threshold levels with villa doorways and drains',
          'Laying natural stone or heavy-duty slab paving on mortar/screed',
          'Cleaning, joint grouting, and drainage flow verification',
        ],
        deliverables: [
          'Coordinated external paved zones',
          'Verified surface drainage slopes',
          'Clean, inspected hardscape handover',
        ],
        visual: 'svg-pavement-external',
      },
    ],
  },
];

export const ALL_SERVICES: EngineeringService[] = SERVICE_DIVISIONS.flatMap(
  (division) => division.services
);

export const FEATURED_SERVICES: EngineeringService[] = ALL_SERVICES.filter(
  (service) => service.featured
);
