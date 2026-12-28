import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { GOVERNMENT_REGISTRATION } from '../data/siteData';
import GovernmentVerificationBadge from './GovernmentVerificationBadge';

const SUMMARY_ITEMS = [
  {
    label: 'Registration Type',
    value: GOVERNMENT_REGISTRATION.registrationType,
  },
  {
    label: 'Udyam Number',
    value: GOVERNMENT_REGISTRATION.udyamNumber,
    mono: true,
  },
  {
    label: 'Enterprise Category',
    value: `${GOVERNMENT_REGISTRATION.enterpriseCategory} Enterprise`,
  },
  {
    label: 'Authority',
    value: 'Ministry of MSME, Government of India',
  },
] as const;

export default function GovernmentRegistrationSection() {
  return (
    <section
      id="government-registration"
      aria-labelledby="government-registration-heading"
      className="bg-[#FFFFFF] border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Heading, Badge & Description */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#059669] shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <GovernmentVerificationBadge />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-2">
                  Official Enterprise Registration
                </p>
                <h2
                  id="government-registration-heading"
                  className="font-display font-bold text-2xl sm:text-3xl text-[#111827] tracking-tight"
                >
                  Government-Registered Micro Enterprise
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed max-w-2xl">
                {GOVERNMENT_REGISTRATION.trustStatement}
              </p>

              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to={GOVERNMENT_REGISTRATION.pagePath}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold whitespace-nowrap transition-colors"
                >
                  <span>View Registration Details</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>

                <a
                  href={GOVERNMENT_REGISTRATION.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F8FAFC] hover:border-[#0866D9]/40 text-[#1F2937] text-sm font-semibold whitespace-nowrap transition-colors"
                >
                  <span>Verify on Official Portal</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0866D9] shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Key Facts Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-7">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B] mb-4">
                  Verified Registration Summary
                </h3>
                <dl className="divide-y divide-[#E5E7EB]">
                  {SUMMARY_ITEMS.map((item) => (
                    <div key={item.label} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                      <dt className="text-xs font-medium text-[#64748B]">
                        {item.label}
                      </dt>
                      <dd
                        className={`text-sm font-semibold text-[#111827] sm:text-right ${
                          'mono' in item && item.mono ? 'font-mono-code text-[13px]' : ''
                        }`}
                      >
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
