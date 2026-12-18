import test from 'node:test';
import assert from 'node:assert/strict';
import { hasFormErrors, validateEnquiryForm } from './validation';

test('validateEnquiryForm flags missing and invalid fields', () => {
  const errors = validateEnquiryForm(
    {
      fullName: 'A',
      email: 'not-an-email',
      phone: '123',
      division: '',
      service: '',
      location: '',
      projectType: '',
      description: 'short',
    },
    { requireProjectType: true }
  );

  assert.equal(hasFormErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.division);
  assert.ok(errors.service);
  assert.ok(errors.location);
  assert.ok(errors.projectType);
  assert.ok(errors.description);
});

test('validateEnquiryForm accepts valid UAE enquiry submission', () => {
  const errors = validateEnquiryForm(
    {
      fullName: 'Rashid Al Nuaimi',
      email: 'rashid@example.ae',
      phone: '+971 50 123 4567',
      companyName: 'Al Nuaimi Properties',
      division: 'Swimming Pool Engineering',
      service: 'Swimming Pool Construction',
      location: 'Dubai',
      projectType: 'Private Residential Villa',
      description: 'Looking to construct an 8m x 4m skimmer swimming pool with travertine deck.',
    },
    { requireProjectType: true }
  );

  assert.equal(hasFormErrors(errors), false);
});
