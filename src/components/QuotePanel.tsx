import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { DivisionId, SERVICE_DIVISIONS } from '../data/services';
import { UAE_EMIRATES } from '../data/navigation';
import { EnquiryFormErrors, hasFormErrors, validateEnquiryForm } from '../utils/validation';

export interface QuotePrefill {
  divisionId?: DivisionId;
  serviceName?: string;
  location?: string;
  notes?: string;
}

interface QuotePanelProps {
  isOpen: boolean;
  prefill?: QuotePrefill;
  onClose: () => void;
}

export const QuotePanel: React.FC<QuotePanelProps> = ({ isOpen, prefill, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [division, setDivision] = useState<string>(SERVICE_DIVISIONS[0].name);
  const [service, setService] = useState<string>(SERVICE_DIVISIONS[0].services[0].name);
  const [location, setLocation] = useState<string>(UAE_EMIRATES[0]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setErrors({});

    if (prefill?.divisionId) {
      const div = SERVICE_DIVISIONS.find((d) => d.id === prefill.divisionId);
      if (div) {
        setDivision(div.name);
        if (prefill.serviceName) {
          setService(prefill.serviceName);
        } else {
          setService(div.services[0].name);
        }
      }
    } else if (prefill?.serviceName) {
      setService(prefill.serviceName);
    }

    if (prefill?.location) {
      setLocation(prefill.location);
    }
    if (prefill?.notes) {
      setDescription(prefill.notes);
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeDivisionObj =
    SERVICE_DIVISIONS.find((d) => d.name === division) ?? SERVICE_DIVISIONS[0];
  const serviceOptions = activeDivisionObj.services.map((s) => s.name);
  const allServiceChoices = serviceOptions.includes(service)
    ? serviceOptions
    : [service, ...serviceOptions];

  const handleDivisionChange = (nextDivisionName: string) => {
    setDivision(nextDivisionName);
    const matched = SERVICE_DIVISIONS.find((d) => d.name === nextDivisionName);
    if (matched && matched.services.length > 0) {
      setService(matched.services[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm({
      fullName,
      email,
      phone,
      division,
      service,
      location,
      description,
    });
    setErrors(validationErrors);
    if (hasFormErrors(validationErrors)) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setDescription('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end bg-[#20252B]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-panel-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[92vh] sm:max-h-none sm:h-full bg-[#FFFFFF] border-t sm:border-t-0 sm:border-l border-[#DAD5CF] rounded-t-md sm:rounded-none shadow-2xl flex flex-col animate-panel-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#DAD5CF] bg-[#701B38] text-white shrink-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7B472]">
              Emirates Engineering Services
            </p>
            <h2 id="quote-panel-title" className="font-serif text-xl font-semibold">
              Request a Quotation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation panel"
            className="w-11 h-11 inline-flex items-center justify-center border border-white/25 rounded-sm text-white hover:border-[#D7B472] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {submitted ? (
            <div className="py-6 space-y-5 animate-panel-enter">
              <div className="p-5 bg-[#F5F2EE] border border-[#B18A45] rounded-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#701B38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#20252B]">
                      Demo Enquiry Recorded
                    </h3>
                    <p className="mt-2 text-sm text-[#58616B] leading-relaxed">
                      Thank you, <strong className="text-[#20252B]">{fullName}</strong>. Your
                      project brief for <strong className="text-[#20252B]">{service}</strong> in{' '}
                      <strong className="text-[#20252B]">{location}</strong> passed frontend
                      validation successfully.
                    </p>
                    <p className="mt-3 text-xs text-[#58616B]">
                      Demonstration Notice: This website runs in frontend-only demo mode—no email
                      was dispatched or saved to a server.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] flex-1 px-4 py-2.5 border border-[#DAD5CF] text-sm font-semibold text-[#20252B] rounded-sm hover:border-[#701B38] hover:text-[#701B38] transition-colors"
                >
                  Prepare Another Enquiry
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] flex-1 px-4 py-2.5 bg-[#701B38] text-white text-sm font-semibold rounded-sm hover:bg-[#56132A] transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-xs text-[#58616B] leading-relaxed">
                Share your engineering requirements below. Required fields are marked with *.
              </p>

              <div>
                <label htmlFor="quote-name" className="block text-xs font-semibold text-[#20252B] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Tariq Al Mansoori"
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm text-[#20252B] focus:outline-none focus:border-[#701B38]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#701B38] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-email" className="block text-xs font-semibold text-[#20252B] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.ae"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm text-[#20252B] focus:outline-none focus:border-[#701B38]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#701B38] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#20252B] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 50 000 0000"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm text-[#20252B] focus:outline-none focus:border-[#701B38]"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#701B38] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="quote-division" className="block text-xs font-semibold text-[#20252B] mb-1.5">
                  Service Division *
                </label>
                <select
                  id="quote-division"
                  value={division}
                  onChange={(e) => handleDivisionChange(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm text-[#20252B] focus:outline-none focus:border-[#701B38]"
                >
                  {SERVICE_DIVISIONS.map((div) => (
                    <option key={div.id} value={div.name}>
                      {div.number} — {div.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="quote-service" className="block text-xs font-semibold text-[#20252B] mb-1.5">
                    Required Service *
                  </label>
                  <select
                    id="quote-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm text-[#20252B] focus:outline-none focus:border-[#701B38]"
                  >
                    {allServiceChoices.map((svcName) => (
                      <option key={svcName} value={svcName}>
                        {svcName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="quote-location" className="block text-xs font-semibold text-[#20252B] mb-1.5">
                    Project Location *
                  </label>
                  <select
                    id="quote-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm text-[#20252B] focus:outline-none focus:border-[#701B38]"
                  >
                    {UAE_EMIRATES.map((em) => (
                      <option key={em} value={em}>
                        {em}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="quote-details" className="block text-xs font-semibold text-[#20252B] mb-1.5">
                  Project Details *
                </label>
                <textarea
                  id="quote-details"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe dimensions, site readiness, civil scope, or maintenance requirements..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#DAD5CF] rounded-sm text-[#20252B] focus:outline-none focus:border-[#701B38]"
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-[#701B38] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.description}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] px-6 py-3 bg-[#701B38] text-white text-sm font-semibold tracking-wide rounded-sm hover:bg-[#56132A] transition-colors"
              >
                Submit Quotation Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
