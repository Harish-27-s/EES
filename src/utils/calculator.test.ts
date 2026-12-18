import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateAmcPrice, calculatePoolEstimate } from './calculator';

test('calculatePoolEstimate computes standard medium skimmer pool accurately', () => {
  const result = calculatePoolEstimate({
    styleId: 'skimmer',
    sizeId: 'medium',
    customLengthM: 9,
    customWidthM: 4.5,
    locationName: 'Dubai',
    selectedAddonIds: [],
  });

  assert.equal(result.surfaceAreaSqm, 32);
  assert.equal(result.styleFactor, 1.0);
  assert.equal(result.locationFactor, 1.0);
  assert.equal(result.addonsTotalAED, 0);
  assert.ok(result.indicativeTotalLowAED < result.indicativeTotalHighAED);
  assert.equal(result.indicativeBaseLowAED, result.indicativeTotalLowAED);
});

test('calculatePoolEstimate applies add-ons and infinity style factor', () => {
  const result = calculatePoolEstimate({
    styleId: 'infinity',
    sizeId: 'large',
    customLengthM: 12,
    customWidthM: 6,
    locationName: 'Abu Dhabi',
    selectedAddonIds: ['heater-chiller', 'rgb-led'],
  });

  assert.equal(result.surfaceAreaSqm, 72);
  assert.equal(result.addonsTotalAED, 15500);
  assert.equal(result.selectedAddons.length, 2);
  assert.equal(
    result.indicativeTotalLowAED,
    result.indicativeBaseLowAED + result.addonsTotalAED
  );
  assert.equal(
    result.indicativeTotalHighAED,
    result.indicativeBaseHighAED + result.addonsTotalAED
  );
});

test('calculatePoolEstimate clamps custom dimensions safely', () => {
  const result = calculatePoolEstimate({
    styleId: 'jacuzzi',
    sizeId: 'custom',
    customLengthM: 1,
    customWidthM: 30,
    locationName: 'Sharjah',
    selectedAddonIds: [],
  });

  assert.equal(result.effectiveLengthM, 3);
  assert.equal(result.effectiveWidthM, 14);
  assert.equal(result.surfaceAreaSqm, 42);
});

test('calculateAmcPrice applies 10% illustrative annual discount and handles custom tier', () => {
  const monthlyBasic = calculateAmcPrice(499, 'monthly');
  assert.equal(monthlyBasic.monthlyDisplayAED, 499);
  assert.equal(monthlyBasic.annualSavingsAED, 0);

  const annualBasic = calculateAmcPrice(499, 'annual');
  assert.equal(annualBasic.monthlyDisplayAED, 449);
  assert.equal(annualBasic.annualTotalAED, 449 * 12);
  assert.equal(annualBasic.annualSavingsAED, 499 * 12 - 449 * 12);

  const commercial = calculateAmcPrice(null, 'annual');
  assert.equal(commercial.monthlyDisplayAED, null);
  assert.equal(commercial.annualTotalAED, null);
});
