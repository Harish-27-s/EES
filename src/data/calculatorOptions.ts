import { UAE_EMIRATES, UAEEmirate } from './navigation';

export type PoolStyleId = 'skimmer' | 'overflow' | 'infinity' | 'jacuzzi';
export type PoolSizeId = 'small' | 'medium' | 'large' | 'custom';

export interface PoolStyleOption {
  id: PoolStyleId;
  label: string;
  description: string;
  /** Indicative multiplier on base structural/hydraulic complexity (illustrative model) */
  styleFactor: number;
}

export interface PoolSizeOption {
  id: PoolSizeId;
  label: string;
  dimensionsLabel: string;
  lengthM: number;
  widthM: number;
  depthM: number;
}

export interface LocationOption {
  name: UAEEmirate | 'Other Emirates';
  /** Illustrative regional mobilization/logistics factor */
  locationFactor: number;
  note: string;
}

export interface CalculatorAddon {
  id: string;
  label: string;
  priceAED: number;
  description: string;
}

export const POOL_STYLES: PoolStyleOption[] = [
  {
    id: 'skimmer',
    label: 'Skimmer Pool',
    description: 'Classic recessed waterline with wall skimmers and straightforward hydraulic circulation.',
    styleFactor: 1.0,
  },
  {
    id: 'overflow',
    label: 'Overflow Pool',
    description: 'Flush deck-level water mirror with perimeter grating channel and concealed balance tank.',
    styleFactor: 1.24,
  },
  {
    id: 'infinity',
    label: 'Infinity Edge',
    description: 'Architectural cantilevered weir wall creating a continuous horizon water effect and surge basin.',
    styleFactor: 1.32,
  },
  {
    id: 'jacuzzi',
    label: 'Jacuzzi / Plunge Pool',
    description: 'Compact therapeutic or courtyard plunge basin with seating ledges and hydro-jet provisions.',
    styleFactor: 1.12,
  },
];

export const POOL_SIZES: PoolSizeOption[] = [
  {
    id: 'small',
    label: 'Small',
    dimensionsLabel: '6 × 3 metres',
    lengthM: 6,
    widthM: 3,
    depthM: 1.35,
  },
  {
    id: 'medium',
    label: 'Medium',
    dimensionsLabel: '8 × 4 metres',
    lengthM: 8,
    widthM: 4,
    depthM: 1.45,
  },
  {
    id: 'large',
    label: 'Large',
    dimensionsLabel: '12 × 6 metres',
    lengthM: 12,
    widthM: 6,
    depthM: 1.5,
  },
  {
    id: 'custom',
    label: 'Custom Dimensions',
    dimensionsLabel: 'Set length × width',
    lengthM: 9,
    widthM: 4.5,
    depthM: 1.45,
  },
];

export const CALCULATOR_LOCATIONS: LocationOption[] = [
  { name: 'Dubai', locationFactor: 1.0, note: 'Baseline indicative model' },
  { name: 'Ras Al Khaimah', locationFactor: 1.03, note: 'Includes Northern Emirates mobilization allowance' },
  { name: 'Abu Dhabi', locationFactor: 1.04, note: 'Includes Abu Dhabi logistics & site coordination allowance' },
  { name: 'Sharjah', locationFactor: 1.0, note: 'Baseline indicative model' },
  { name: 'Ajman', locationFactor: 1.0, note: 'Baseline indicative model' },
  { name: 'Other Emirates', locationFactor: 1.05, note: 'Includes Fujairah / UAQ regional mobilization allowance' },
];

export const CALCULATOR_ADDONS: CalculatorAddon[] = [
  {
    id: 'heater-chiller',
    label: 'Inverter Heater / Chiller',
    priceAED: 12000,
    description: 'Year-round thermal comfort for both winter warming and summer water cooling.',
  },
  {
    id: 'rgb-led',
    label: 'RGB LED Underwater Lights',
    priceAED: 3500,
    description: 'Low-voltage IP68 architectural underwater lighting package.',
  },
  {
    id: 'water-blade',
    label: 'Stainless Steel Water Blade Cascade',
    priceAED: 6500,
    description: 'Sheer laminar cascade feature with dedicated valve integration.',
  },
  {
    id: 'salt-chlorinator',
    label: 'Automated Salt Chlorinator',
    priceAED: 7500,
    description: 'Automated inline salt-water sanitation system for gentler water balance.',
  },
  {
    id: 'travertine-decking',
    label: 'Non-slip Travertine Decking',
    priceAED: 15000,
    description: 'Natural stone perimeter coping and poolside terrace paving allowance.',
  },
];

export const PLANNED_CALCULATORS = [
  {
    title: 'Pool Volume & Turnover Calculator',
    status: 'Planned Feature',
    description:
      'Calculate cubic-metre water capacity, filtration turnover cycles, and circulation pump flow targets based on basin geometry.',
  },
  {
    title: 'Chemical Dosage & Water Balance Guide',
    status: 'Planned Feature',
    description:
      'Estimate chlorine, pH reducer/increaser, and alkalinity adjustments according to measured water volume and test readings.',
  },
  {
    title: 'Interlocking Paver Area Estimator',
    status: 'Planned Feature',
    description:
      'Indicative paver quantities, kerbstone linear metres, and bedding sand allowance for driveways and courtyards.',
  },
];

export { UAE_EMIRATES };
