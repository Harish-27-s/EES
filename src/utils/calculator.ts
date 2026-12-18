import {
  CALCULATOR_ADDONS,
  CALCULATOR_LOCATIONS,
  POOL_SIZES,
  POOL_STYLES,
  PoolSizeId,
  PoolStyleId,
} from '../data/calculatorOptions';

export interface PoolCalculatorInput {
  styleId: PoolStyleId;
  sizeId: PoolSizeId;
  customLengthM: number;
  customWidthM: number;
  locationName: string;
  selectedAddonIds: string[];
}

export interface PoolEstimateResult {
  surfaceAreaSqm: number;
  estimatedVolumeCubicM: number;
  effectiveLengthM: number;
  effectiveWidthM: number;
  effectiveDepthM: number;
  styleLabel: string;
  styleFactor: number;
  locationFactor: number;
  indicativeBaseLowAED: number;
  indicativeBaseHighAED: number;
  addonsTotalAED: number;
  selectedAddons: { id: string; label: string; priceAED: number }[];
  indicativeTotalLowAED: number;
  indicativeTotalHighAED: number;
  formulaSummary: string;
}

/**
 * Pure illustrative cost-range model for swimming pool estimation.
 * Produces an indicative +/- 10% planning range rather than a fixed binding quote,
 * reflecting that excavation soil, access, structural steel, and finish selections
 * require an engineering site assessment.
 */
export function calculatePoolEstimate(input: PoolCalculatorInput): PoolEstimateResult {
  const style = POOL_STYLES.find((s) => s.id === input.styleId) ?? POOL_STYLES[0];
  const sizePreset = POOL_SIZES.find((z) => z.id === input.sizeId) ?? POOL_SIZES[1];
  const location =
    CALCULATOR_LOCATIONS.find((l) => l.name === input.locationName) ?? CALCULATOR_LOCATIONS[0];

  const effectiveLengthM =
    input.sizeId === 'custom'
      ? clampDimension(input.customLengthM, 3, 25)
      : sizePreset.lengthM;
  const effectiveWidthM =
    input.sizeId === 'custom'
      ? clampDimension(input.customWidthM, 2, 14)
      : sizePreset.widthM;
  const effectiveDepthM = sizePreset.depthM;

  const surfaceAreaSqm = roundTo(effectiveLengthM * effectiveWidthM, 1);
  const estimatedVolumeCubicM = roundTo(surfaceAreaSqm * effectiveDepthM, 1);

  // Illustrative indicative rate per sqm for civil shell + waterproofing + basic tiling + standard plant
  // Scaled smoothly so smaller plunge pools reflect fixed plant/mobilization overhead.
  const fixedPlantAllowanceAED = 24000;
  const indicativeSqmRateAED = 2450;
  const rawBaseMidAED =
    (fixedPlantAllowanceAED + surfaceAreaSqm * indicativeSqmRateAED) *
    style.styleFactor *
    location.locationFactor;

  const baseMidRounded = Math.round(rawBaseMidAED / 500) * 500;
  const indicativeBaseLowAED = Math.round((baseMidRounded * 0.9) / 500) * 500;
  const indicativeBaseHighAED = Math.round((baseMidRounded * 1.1) / 500) * 500;

  const selectedAddons = CALCULATOR_ADDONS.filter((addon) =>
    input.selectedAddonIds.includes(addon.id)
  ).map(({ id, label, priceAED }) => ({ id, label, priceAED }));

  const addonsTotalAED = selectedAddons.reduce((sum, item) => sum + item.priceAED, 0);

  return {
    surfaceAreaSqm,
    estimatedVolumeCubicM,
    effectiveLengthM,
    effectiveWidthM,
    effectiveDepthM,
    styleLabel: style.label,
    styleFactor: style.styleFactor,
    locationFactor: location.locationFactor,
    indicativeBaseLowAED,
    indicativeBaseHighAED,
    addonsTotalAED,
    selectedAddons,
    indicativeTotalLowAED: indicativeBaseLowAED + addonsTotalAED,
    indicativeTotalHighAED: indicativeBaseHighAED + addonsTotalAED,
    formulaSummary: `(${surfaceAreaSqm} m² × AED ${indicativeSqmRateAED.toLocaleString('en-US')}/m² + AED ${fixedPlantAllowanceAED.toLocaleString('en-US')} base plant allowance) × ${style.styleFactor.toFixed(2)} (${style.label}) × ${location.locationFactor.toFixed(2)} (${location.name}) ± 10% planning band + selected add-ons`,
  };
}

export interface AMCPriceBreakdown {
  monthlyDisplayAED: number | null;
  annualTotalAED: number | null;
  annualSavingsAED: number | null;
  discountPercent: number;
}

export function calculateAmcPrice(
  monthlyBaseAED: number | null,
  billingCycle: 'monthly' | 'annual'
): AMCPriceBreakdown {
  if (monthlyBaseAED === null) {
    return {
      monthlyDisplayAED: null,
      annualTotalAED: null,
      annualSavingsAED: null,
      discountPercent: 10,
    };
  }

  const discountPercent = 10;
  if (billingCycle === 'monthly') {
    return {
      monthlyDisplayAED: monthlyBaseAED,
      annualTotalAED: monthlyBaseAED * 12,
      annualSavingsAED: 0,
      discountPercent,
    };
  }

  const discountedMonthly = Math.round(monthlyBaseAED * (1 - discountPercent / 100));
  const fullAnnual = monthlyBaseAED * 12;
  const annualTotalAED = discountedMonthly * 12;

  return {
    monthlyDisplayAED: discountedMonthly,
    annualTotalAED,
    annualSavingsAED: fullAnnual - annualTotalAED,
    discountPercent,
  };
}

export function formatAED(amount: number): string {
  return `AED ${amount.toLocaleString('en-US')}`;
}

function clampDimension(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, Math.round(val * 10) / 10));
}

function roundTo(val: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}
