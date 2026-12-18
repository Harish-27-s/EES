import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { SERVICE_DIVISIONS } from '../data/services';
import { UAE_EMIRATES } from '../data/navigation';
import { EnquiryFormErrors, hasFormErrors, validateEnquiryForm } from '../utils/validation';

const PROJECT_TYPES = [
  'Private Residential Villa',
  'Hospitality / Resort Property',
  'Commercial Development',
  'Residential Community / Compound',
  'Main Contractor Subcontract Package',
];

export const ContactForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [division, setDivision] = useState<string>(SERVICE_DIVISIONS[0].name);
  const [service, setService] = useState<string>(SERVICE_DIVISIONS[0].services[0].name);
  const [location, setLocation] = useState<string>(UAE_EMIRATES[0]);
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const activeDivision =
    SERVICE_DIVISIONS.find((d) => d.name === division) ?? SERVICE_DIVISIONS[0];

  const handleDivisionChange = (nextDivisionName: string) => {
    setDivision(nextDivisionName);
    const matched = SERVICE_DIVISIONS.find((d) => d.name === nextDivisionName);
    if (matched && matched.services.length > 0) {
      setService(matched.services[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(
      {
        fullName,
        email,
        phone,
        companyName,
        division,
        service,
        location,
        projectType,
        description,
      },
      { requireProjectType: true }
    );
    setErrors(validationErrors);
    if (hasFormErrors(validationErrors)) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 350);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setCompanyName('');
    setDescription('');
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="bg-[#FFFFFF] border border-[#B18A45] p-6 sm:p-8 rounded-sm animate-panel-enter">
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-7 h-7 text-[#701B38] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#20252B]">
              Enquiry Validated (Demo Mode)
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#58616B] leading-relaxed">
              Thank you, <strong className="text-[#20252B]">{fullName}</strong>. Your enquiry for{' '}
              <strong className="text-[#20252B]">{service}</strong> ({division}) in{' '}
              <strong className="text-[#20252B]">{location}</strong> has been validated on the
              frontend.
            </p>
            <p className="mt-3 text-xs text-[#58616B]">
              Demonstration Notice: This site operates purely in the browser for review purposes—no
              emails were sent or stored in a CRM database.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 min-h-[44px] px-5 py-2.5 bg-[#701B38] text-white text-sm font-semibold rounded-sm hover:bg-[#56132A] transition-colors"
            >
              Send Another Demo Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] border border-[#DAD5CF] p-5 sm:p-8 rounded-sm space-y-5"
    >
      <div>
        <h3 className="font-serif text-2xl font-semibold text-[#20252B]">Project Enquiry Form</h3>
        <p className="mt-1.5 text-xs sm:text-sm text-[#58616B]">
          Complete the fields below to validate a sample project enquiry. Fields marked * are
          required.
        </p>
      </div>

      {hasFormErrors(errors) && (
        <div
          role="alert"
          className="p-3.5 bg-[#701B38]/5 border border-[#701B38]/30 rounded-sm text-xs text-[#701B38] flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Please review the highlighted fields before submitting your enquiry.</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#20252B] mb-1.5">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm border border-[#DAD5CF] rounded-sm focus:outline-none focus:border-[#701B38]"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#701B38]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#20252B] mb-1.5">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.ae"
            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm border border-[#DAD5CF] rounded-sm focus:outline-none focus:border-[#701B38]"
          />
          {errors.email && <p className="mt-1 text-xs text-[#701B38]">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#20252B] mb-1.5">
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 50 000 0000"
            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm border border-[#DAD5CF] rounded-sm focus:outline-none focus:border-[#701B38]"
          />
          {errors.phone && <p className="mt-1 text-xs text-[#701B38]">{errors.phone}</p>}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold text-[#20252B] mb-1.5"
          >
            Company Name (Optional)
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Developer, contractor, or private client"
            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm border border-[#DAD5CF] rounded-sm focus:outline-none focus:border-[#701B38]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-division"
            className="block text-xs font-semibold text-[#20252B] mb-1.5"
          >
            Service Division *
          </label>
          <select
            id="contact-division"
            value={division}
            onChange={(e) => handleDivisionChange(e.target.value)}
            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm focus:outline-none focus:border-[#701B38]"
          >
            {SERVICE_DIVISIONS.map((div) => (
              <option key={div.id} value={div.name}>
                {div.number} — {div.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold text-[#20252B] mb-1.5"
          >
            Required Service *
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm focus:outline-none focus:border-[#701B38]"
          >
            {activeDivision.services.map((svc) => (
              <option key={svc.id} value={svc.name}>
                {svc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-location"
            className="block text-xs font-semibold text-[#20252B] mb-1.5"
          >
            Project Location (Emirate) *
          </label>
          <select
            id="contact-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm focus:outline-none focus:border-[#701B38]"
          >
            {UAE_EMIRATES.map((em) => (
              <option key={em} value={em}>
                {em}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-type" className="block text-xs font-semibold text-[#20252B] mb-1.5">
            Project Type *
          </label>
          <select
            id="contact-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm focus:outline-none focus:border-[#701B38]"
          >
            {PROJECT_TYPES.map((pt) => (
              <option key={pt} value={pt}>
                {pt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-description"
          className="block text-xs font-semibold text-[#20252B] mb-1.5"
        >
          Project Description *
        </label>
        <textarea
          id="contact-description"
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Outline your site location, approximate dimensions or scope, and desired schedule..."
          className="w-full px-3.5 py-2.5 text-sm border border-[#DAD5CF] rounded-sm focus:outline-none focus:border-[#701B38]"
        />
        {errors.description && (
          <p className="mt-1 text-xs text-[#701B38]">{errors.description}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#701B38] text-white text-sm font-semibold tracking-wide rounded-sm hover:bg-[#56132A] disabled:opacity-70 transition-colors"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Validating Enquiry...</span>
          </>
        ) : (
          <span>Submit Enquiry</span>
        )}
      </button>
    </form>
  );
};
