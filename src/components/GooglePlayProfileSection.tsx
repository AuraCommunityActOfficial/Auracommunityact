import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GOOGLE_PLAY_PROFILE, VEYRA_BROWSER } from '../data/siteData';

function GooglePlayIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z"
      />
      <path
        fill="#34A853"
        d="M17.245 8.546L13.792 12l3.453 3.454 3.898-2.212c.78-.443.78-1.561 0-2.004l-3.898-2.692z"
      />
      <path
        fill="#FBBC05"
        d="M3.609 1.814L13.792 12l3.453-3.454L4.773 1.448a1.05 1.05 0 0 0-1.164.366z"
      />
      <path
        fill="#EA4335"
        d="M17.245 15.454L13.792 12 3.61 22.186c.336.22.78.268 1.164.05l12.471-6.782z"
      />
    </svg>
  );
}

export default function GooglePlayProfileSection() {
  return (
    <section
      id="google-play-developer"
      aria-labelledby="google-play-heading"
      className="bg-[#F8FAFC] border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#0866D9]/40 rounded-lg p-7 sm:p-10 lg:p-12 transition-colors duration-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
            {/* Left Identity & Description */}
            <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-6 max-w-3xl">
              <div className="w-16 h-16 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] flex items-center justify-center shrink-0">
                <GooglePlayIcon className="w-9 h-9" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#64748B] mb-2">
                  <span className="text-[#0866D9] uppercase tracking-[0.12em]">
                    Google Play
                  </span>
                  <span className="text-[#E5E7EB]" aria-hidden="true">·</span>
                  <span>Official Developer Profile</span>
                </div>

                <h2
                  id="google-play-heading"
                  className="font-display font-bold text-2xl sm:text-3xl text-[#111827] tracking-tight mb-2"
                >
                  {GOOGLE_PLAY_PROFILE.heading}
                </h2>

                <p className="text-sm font-semibold text-[#1F2937] mb-3">
                  Developer: {GOOGLE_PLAY_PROFILE.developerName}
                </p>

                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                  {GOOGLE_PLAY_PROFILE.description}
                </p>

                <p className="mt-4 text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  Home to our Android applications and upcoming releases, including{' '}
                  <a
                    href={VEYRA_BROWSER.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0866D9] hover:text-[#0756B8] hover:underline underline-offset-4 transition-colors"
                  >
                    {VEYRA_BROWSER.name}
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Right Action CTA */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0 lg:min-w-[230px]">
              <a
                href={GOOGLE_PLAY_PROFILE.url}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-4 h-4 shrink-0 fill-current"
                  aria-hidden="true"
                >
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z" />
                  <path d="M17.245 8.546L13.792 12l3.453 3.454 3.898-2.212c.78-.443.78-1.561 0-2.004l-3.898-2.692z" />
                  <path d="M3.609 1.814L13.792 12l3.453-3.454L4.773 1.448a1.05 1.05 0 0 0-1.164.366z" />
                  <path d="M17.245 15.454L13.792 12 3.61 22.186c.336.22.78.268 1.164.05l12.471-6.782z" />
                </svg>
                <span>{GOOGLE_PLAY_PROFILE.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <span className="font-mono-code text-[11px] text-[#64748B] text-center lg:text-right">
                {GOOGLE_PLAY_PROFILE.urlLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
