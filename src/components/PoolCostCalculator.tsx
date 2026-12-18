import React, { useMemo, useState } from 'react';
import { RotateCcw, ArrowUpRight, Check, Info } from 'lucide-react';
import {
  CALCULATOR_ADDONS,
  CALCULATOR_LOCATIONS,
  POOL_SIZES,
  POOL_STYLES,
  PoolSizeId,
  PoolStyleId,
} from '../data/calculatorOptions';
import { calculatePoolEstimate, formatAED } from '../utils/calculator';
import { DivisionId } from '../data/services';

interface PoolCostCalculatorProps {
  onRequestDetailedQuote: (prefill: {
    divisionId: DivisionId;
    serviceName: string;
    location: string;
    notes: string;
  }) => void;
}

export const PoolCostCalculator: React.FC<PoolCostCalculatorProps> = ({
  onRequestDetailedQuote,
}) => {
  const [styleId, setStyleId] = useState<PoolStyleId>('skimmer');
  const [sizeId, setSizeId] = useState<PoolSizeId>('medium');
  const [customLengthM, setCustomLengthM] = useState<number>(9);
  const [customWidthM, setCustomWidthM] = useState<number>(4.5);
  const [locationName, setLocationName] = useState<string>('Dubai');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(1);

  const estimate = useMemo(
    () =>
      calculatePoolEstimate({
        styleId,
        sizeId,
        customLengthM,
        customWidthM,
        locationName,
        selectedAddonIds,
      }),
    [styleId, sizeId, customLengthM, customWidthM, locationName, selectedAddonIds]
  );

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
    setCurrentStep(4);
  };

  const handleReset = () => {
    setStyleId('skimmer');
    setSizeId('medium');
    setCustomLengthM(9);
    setCustomWidthM(4.5);
    setLocationName('Dubai');
    setSelectedAddonIds([]);
    setCurrentStep(1);
  };

  const handleQuoteRequest = () => {
    const addonsList =
      estimate.selectedAddons.length > 0
        ? estimate.selectedAddons.map((a) => `${a.label} (${formatAED(a.priceAED)})`).join(', ')
        : 'None selected';

    onRequestDetailedQuote({
      divisionId: 'pool',
      serviceName: 'Swimming Pool Construction',
      location: locationName === 'Other Emirates' ? 'Fujairah' : locationName,
      notes: `Illustrative Calculator Brief: ${estimate.styleLabel}, ${estimate.effectiveLengthM}m × ${estimate.effectiveWidthM}m (${estimate.surfaceAreaSqm} m²), Location: ${locationName}. Selected demo add-ons: ${addonsList}. Indicative planning band shown: ${formatAED(estimate.indicativeTotalLowAED)} – ${formatAED(estimate.indicativeTotalHighAED)}.`,
    });
  };

  const steps = [
    { num: 1, label: 'Pool Style' },
    { num: 2, label: 'Dimensions' },
    { num: 3, label: 'Location' },
    { num: 4, label: 'Add-ons' },
  ];

  return (
    <div className="space-y-6">
      {/* Progress indicator */}
      <div className="bg-[#FFFFFF] border border-[#DAD5CF] p-4 sm:p-5 rounded-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#701B38]">
            Illustrative Estimation Steps · Step {currentStep} of 4
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#20252B] border border-[#DAD5CF] rounded-sm hover:border-[#701B38] hover:text-[#701B38] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Calculator</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {steps.map((s) => {
            const active = currentStep >= s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setCurrentStep(s.num)}
                className={`min-h-[40px] px-3 py-2 text-left rounded-sm border text-xs transition-colors ${
                  active
                    ? 'border-[#701B38] bg-[#701B38]/5 text-[#20252B] font-semibold'
                    : 'border-[#DAD5CF] text-[#58616B]'
                }`}
              >
                <span className="text-[#B18A45] mr-1.5 tabular-nums">0{s.num}</span>
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left column: Step-by-step inputs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Pool Style */}
          <section
            aria-labelledby="calc-step-1"
            className="bg-[#FFFFFF] border border-[#DAD5CF] p-5 sm:p-6 rounded-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B18A45]">
              Step 01
            </p>
            <h3 id="calc-step-1" className="mt-1 font-serif text-xl font-semibold text-[#20252B]">
              Select Pool Style
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {POOL_STYLES.map((style) => {
                const selected = styleId === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => {
                      setStyleId(style.id);
                      setCurrentStep(1);
                    }}
                    aria-pressed={selected}
                    className={`min-h-[84px] p-4 text-left rounded-sm border transition-colors ${
                      selected
                        ? 'border-[#701B38] bg-[#701B38]/5'
                        : 'border-[#DAD5CF] hover:border-[#B18A45]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-[#20252B]">{style.label}</span>
                      <span className="text-xs font-medium text-[#701B38] tabular-nums">
                        ×{style.styleFactor.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#58616B] leading-relaxed">
                      {style.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Pool Size */}
          <section
            aria-labelledby="calc-step-2"
            className="bg-[#FFFFFF] border border-[#DAD5CF] p-5 sm:p-6 rounded-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B18A45]">
              Step 02
            </p>
            <h3 id="calc-step-2" className="mt-1 font-serif text-xl font-semibold text-[#20252B]">
              Choose Pool Size
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {POOL_SIZES.map((size) => {
                const selected = sizeId === size.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => {
                      setSizeId(size.id);
                      setCurrentStep(2);
                    }}
                    aria-pressed={selected}
                    className={`min-h-[64px] p-4 text-left rounded-sm border transition-colors ${
                      selected
                        ? 'border-[#701B38] bg-[#701B38]/5'
                        : 'border-[#DAD5CF] hover:border-[#B18A45]'
                    }`}
                  >
                    <div className="font-semibold text-sm text-[#20252B]">{size.label}</div>
                    <div className="mt-1 text-xs text-[#58616B] tabular-nums">
                      {size.dimensionsLabel}
                    </div>
                  </button>
                );
              })}
            </div>

            {sizeId === 'custom' && (
              <div className="mt-4 pt-4 border-t border-[#DAD5CF] grid grid-cols-1 sm:grid-cols-2 gap-4 animate-panel-enter">
                <div>
                  <label
                    htmlFor="custom-length"
                    className="block text-xs font-semibold text-[#20252B] mb-1.5"
                  >
                    Custom Length (metres, 3–25 m)
                  </label>
                  <input
                    id="custom-length"
                    type="number"
                    min={3}
                    max={25}
                    step={0.5}
                    value={customLengthM}
                    onChange={(e) => setCustomLengthM(Number(e.target.value) || 3)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm border border-[#DAD5CF] rounded-sm tabular-nums focus:outline-none focus:border-[#701B38]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-width"
                    className="block text-xs font-semibold text-[#20252B] mb-1.5"
                  >
                    Custom Width (metres, 2–14 m)
                  </label>
                  <input
                    id="custom-width"
                    type="number"
                    min={2}
                    max={14}
                    step={0.5}
                    value={customWidthM}
                    onChange={(e) => setCustomWidthM(Number(e.target.value) || 2)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm border border-[#DAD5CF] rounded-sm tabular-nums focus:outline-none focus:border-[#701B38]"
                  />
                </div>
              </div>
            )}
          </section>

          {/* Step 3: Project Location */}
          <section
            aria-labelledby="calc-step-3"
            className="bg-[#FFFFFF] border border-[#DAD5CF] p-5 sm:p-6 rounded-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B18A45]">
              Step 03
            </p>
            <h3 id="calc-step-3" className="mt-1 font-serif text-xl font-semibold text-[#20252B]">
              Project Location (UAE)
            </h3>
            <div className="mt-4">
              <label htmlFor="calc-location" className="block text-xs font-semibold text-[#20252B] mb-1.5">
                Select Emirate
              </label>
              <select
                id="calc-location"
                value={locationName}
                onChange={(e) => {
                  setLocationName(e.target.value);
                  setCurrentStep(3);
                }}
                className="w-full min-h-[46px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm text-[#20252B] focus:outline-none focus:border-[#701B38]"
              >
                {CALCULATOR_LOCATIONS.map((loc) => (
                  <option key={loc.name} value={loc.name}>
                    {loc.name} — {loc.note}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Step 4: Optional Add-ons */}
          <section
            aria-labelledby="calc-step-4"
            className="bg-[#FFFFFF] border border-[#DAD5CF] p-5 sm:p-6 rounded-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B18A45]">
              Step 04
            </p>
            <h3 id="calc-step-4" className="mt-1 font-serif text-xl font-semibold text-[#20252B]">
              Optional Features &amp; Add-ons
            </h3>
            <p className="mt-1 text-xs text-[#58616B]">
              Add-on figures below are demo reference values subject to technical confirmation.
            </p>

            <div className="mt-4 space-y-3">
              {CALCULATOR_ADDONS.map((addon) => {
                const checked = selectedAddonIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={checked}
                    className={`w-full min-h-[56px] p-4 text-left rounded-sm border flex items-start justify-between gap-4 transition-colors ${
                      checked
                        ? 'border-[#701B38] bg-[#701B38]/5'
                        : 'border-[#DAD5CF] hover:border-[#B18A45]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-5 h-5 shrink-0 rounded-sm border flex items-center justify-center ${
                          checked
                            ? 'bg-[#701B38] border-[#701B38] text-white'
                            : 'border-[#DAD5CF] bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                      <div>
                        <span className="block text-sm font-semibold text-[#20252B]">
                          {addon.label}
                        </span>
                        <span className="block mt-0.5 text-xs text-[#58616B]">
                          {addon.description}
                        </span>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[#701B38] whitespace-nowrap tabular-nums">
                      {formatAED(addon.priceAED)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right column: Sticky Estimate Result Panel */}
        <aside
          aria-label="Indicative Pool Cost Estimate"
          className="lg:col-span-5 lg:sticky lg:top-22 bg-[#FFFFFF] border-2 border-[#701B38] p-5 sm:p-6 rounded-sm space-y-4"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#701B38]">
              Illustrative Indicative Model
            </p>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#20252B]">
              Estimated Planning Range
            </h3>
            <div className="mt-2.5 p-3.5 bg-[#F5F2EE] border border-[#DAD5CF] rounded-sm">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#701B38] tabular-nums">
                {formatAED(estimate.indicativeTotalLowAED)} –{' '}
                {formatAED(estimate.indicativeTotalHighAED)}
              </p>
              <p className="mt-1 text-xs text-[#58616B]">
                Non-binding planning range · Subject to engineering site assessment
              </p>
            </div>
          </div>

          {/* Selected Configuration Summary */}
          <dl className="space-y-2 text-sm border-t border-[#DAD5CF] pt-3.5">
            <div className="flex justify-between gap-3">
              <dt className="text-[#58616B]">Pool Style</dt>
              <dd className="font-medium text-[#20252B] text-right">{estimate.styleLabel}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#58616B]">Dimensions &amp; Area</dt>
              <dd className="font-medium text-[#20252B] text-right tabular-nums">
                {estimate.effectiveLengthM} × {estimate.effectiveWidthM} m ({estimate.surfaceAreaSqm}{' '}
                m²)
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#58616B]">Est. Water Volume</dt>
              <dd className="font-medium text-[#20252B] text-right tabular-nums">
                ~{estimate.estimatedVolumeCubicM} m³
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#58616B]">Location</dt>
              <dd className="font-medium text-[#20252B] text-right">{locationName}</dd>
            </div>
            <div className="flex justify-between gap-3 pt-2 border-t border-[#DAD5CF]/70">
              <dt className="text-[#58616B]">Indicative Base Scope</dt>
              <dd className="font-semibold text-[#20252B] text-right tabular-nums">
                {formatAED(estimate.indicativeBaseLowAED)} –{' '}
                {formatAED(estimate.indicativeBaseHighAED)}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#58616B]">
                Selected Demo Add-ons ({estimate.selectedAddons.length})
              </dt>
              <dd className="font-semibold text-[#20252B] text-right tabular-nums">
                {formatAED(estimate.addonsTotalAED)}
              </dd>
            </div>
          </dl>

          {estimate.selectedAddons.length > 0 && (
            <div className="pt-3 border-t border-[#DAD5CF]/70">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#58616B] mb-2">
                Included Demo Add-ons
              </p>
              <ul className="space-y-1 text-xs text-[#20252B]">
                {estimate.selectedAddons.map((addon) => (
                  <li key={addon.id} className="flex justify-between gap-2">
                    <span>{addon.label}</span>
                    <span className="tabular-nums font-medium">{formatAED(addon.priceAED)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Methodology explanation */}
          <div className="p-3.5 bg-[#F5F2EE] border border-[#DAD5CF] rounded-sm text-xs text-[#58616B] leading-relaxed">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-[#701B38] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#20252B] mb-1">How This Estimate Is Modelled</p>
                <p className="tabular-nums">{estimate.formulaSummary}.</p>
                <p className="mt-1.5">
                  This is an illustrative budgeting model, not a formal EES quotation. Soil
                  conditions, dewatering, boundary access, and selected finishes determine final
                  project pricing.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleQuoteRequest}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#701B38] text-white text-sm font-semibold rounded-sm hover:bg-[#56132A] transition-colors"
            >
              <span>Request a Detailed Quotation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
