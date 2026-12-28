import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Copy, Info, ShieldCheck } from 'lucide-react';
import { GOVERNMENT_REGISTRATION, ORGANIZATION } from '../data/siteData';
import GovernmentVerificationBadge from '../components/GovernmentVerificationBadge';

const REGISTRATION_FIELDS = [
  { label: 'Enterprise Name', value: GOVERNMENT_REGISTRATION.enterpriseName },
  {
    label: 'Udyam Registration Number',
    value: GOVERNMENT_REGISTRATION.udyamNumber,
    copyable: true,
    mono: true,
  },
  { label: 'Registration Type', value: GOVERNMENT_REGISTRATION.registrationType },
  { label: 'Enterprise Category', value: GOVERNMENT_REGISTRATION.enterpriseCategory },
  { label: 'Major Activity', value: GOVERNMENT_REGISTRATION.majorActivity },
  { label: 'Registration Authority', value: GOVERNMENT_REGISTRATION.registrationAuthority },
  { label: 'Country', value: GOVERNMENT_REGISTRATION.country },
  { label: 'State', value: GOVERNMENT_REGISTRATION.state },
] as const;

export default function GovernmentRegistrationPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(GOVERNMENT_REGISTRATION.udyamNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="hero-grid-surface text-[#FFFFFF] border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <img
              src={ORGANIZATION.logoPath}
              alt={`${ORGANIZATION.name} logo`}
              width={40}
              height={40}
              className="w-10 h-10 rounded object-contain shrink-0"
            />
            <span className="font-display font-bold text-base sm:text-lg text-[#FFFFFF]">
              {GOVERNMENT_REGISTRATION.enterpriseName}
            </span>
          </div>

          <div className="mb-5">
            <GovernmentVerificationBadge variant="on-dark" />
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-[#FFFFFF] tracking-tight leading-[1.1] max-w-3xl mb-4">
            Official Government Registration
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
            Official Udyam Registration details for {GOVERNMENT_REGISTRATION.enterpriseName}, registered under the {GOVERNMENT_REGISTRATION.registrationAuthority}.
          </p>
        </div>
      </section>

      {/* Registration Details Card */}
      <section className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg overflow-hidden">
            <div className="px-6 sm:px-8 py-6 border-b border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#059669] shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl text-[#111827]">
                    Udyam Registration Record
                  </h2>
                  <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
                    Enterprise registration particulars as provided on the official Government of India portal.
                  </p>
                </div>
              </div>
            </div>

            <dl className="divide-y divide-[#E5E7EB]">
              {REGISTRATION_FIELDS.map((field) => (
                <div
                  key={field.label}
                  className="px-6 sm:px-8 py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-center"
                >
                  <dt className="sm:col-span-4 text-xs sm:text-sm font-semibold text-[#64748B]">
                    {field.label}
                  </dt>
                  <dd className="sm:col-span-8 flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`text-sm sm:text-[15px] font-semibold text-[#111827] ${
                        'mono' in field && field.mono ? 'font-mono-code tracking-tight' : ''
                      }`}
                    >
                      {field.value}
                    </span>

                    {'copyable' in field && field.copyable && (
                      <button
                        type="button"
                        onClick={handleCopy}
                        aria-label={`Copy Udyam Registration Number ${GOVERNMENT_REGISTRATION.udyamNumber}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] hover:bg-[#FFFFFF] text-xs font-semibold text-[#1F2937] transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#0866D9]" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Primary Verification Action */}
            <div className="px-6 sm:px-8 py-6 bg-[#F8FAFC] border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#64748B] max-w-xl">
                Confirm this registration record directly on the official Ministry of MSME Udyam verification portal.
              </p>

              <a
                href={GOVERNMENT_REGISTRATION.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold whitespace-nowrap transition-colors shrink-0"
              >
                <span>Verify on Official Government Portal</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Independent Verification Explanation */}
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-8 space-y-4">
            <h2 className="font-display font-bold text-xl text-[#111827]">
              How to Independently Verify This Registration
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              The official Government of India Udyam Registration portal is the primary and authoritative source for verifying enterprise registration details. Visitors, partners, and organizations do not need to rely solely on information published on this website.
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-[15px] text-[#1F2937]">
              <li>
                Select the <strong>Verify on Official Government Portal</strong> button above to open{' '}
                <span className="font-mono-code text-xs text-[#0866D9]">udyamregistration.gov.in</span>{' '}
                directly in a new browser tab.
              </li>
              <li>
                Confirm that the browser address bar displays the official Government of India domain ending in{' '}
                <span className="font-mono-code text-xs text-[#111827]">.gov.in</span> with a secure HTTPS connection.
              </li>
              <li>
                Cross-check the Enterprise Name (<strong>{GOVERNMENT_REGISTRATION.enterpriseName}</strong>), Udyam Registration Number (
                <span className="font-mono-code text-xs font-semibold">{GOVERNMENT_REGISTRATION.udyamNumber}</span>), category, and major activity against the official portal output.
              </li>
            </ol>
          </div>

          {/* Trust & Transparency Statements */}
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-8 space-y-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#0866D9] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed">
                <h2 className="font-display font-bold text-lg text-[#111827]">
                  Trust &amp; Transparency Notice
                </h2>
                <p className="text-[#1F2937]">
                  {GOVERNMENT_REGISTRATION.trustStatement}
                </p>
                <p className="text-[#64748B]">
                  {GOVERNMENT_REGISTRATION.disclaimerStatement}
                </p>
              </div>
            </div>
          </div>

          {/* Internal Site Navigation Links */}
          <nav
            aria-label="Related Pages"
            className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB]"
          >
            <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#64748B]">
              <Link to="/" className="hover:text-[#0866D9] transition-colors">
                Home
              </Link>
              <Link to="/about/" className="hover:text-[#0866D9] transition-colors">
                About Us
              </Link>
              <Link to="/projects/" className="hover:text-[#0866D9] transition-colors">
                Our Projects
              </Link>
              <Link to="/services/" className="hover:text-[#0866D9] transition-colors">
                Services
              </Link>
            </div>
            <Link
              to="/contact/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866D9] hover:text-[#0756B8] transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
