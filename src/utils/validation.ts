export interface EnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  division: string;
  service: string;
  location: string;
  projectType?: string;
  description: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_MIN = 7;
const PHONE_ALLOWED_REGEX = /^[+\d\s\-()]+$/;

export function validateEnquiryForm(
  values: EnquiryFormValues,
  options: { requireProjectType?: boolean } = {}
): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.ae).';
  }

  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!PHONE_ALLOWED_REGEX.test(phone) || phoneDigits.length < PHONE_DIGITS_MIN) {
    errors.phone = 'Please enter a valid phone number with at least 7 digits.';
  }

  if (!values.division.trim()) {
    errors.division = 'Please select an engineering division.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select the required service.';
  }

  if (!values.location.trim()) {
    errors.location = 'Please select your project Emirate / location.';
  }

  if (options.requireProjectType && !values.projectType?.trim()) {
    errors.projectType = 'Please select a project type.';
  }

  if (!values.description.trim() || values.description.trim().length < 10) {
    errors.description = 'Please provide a brief project description (at least 10 characters).';
  }

  return errors;
}

export function hasFormErrors(errors: EnquiryFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
