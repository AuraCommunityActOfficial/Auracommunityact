import React from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { GOOGLE_PLAY_PROFILE, VEYRA_BROWSER } from '../data/siteData';

export default function VeyraAnnouncementSection() {
  return (
    <section
      id="veyra-closed-beta"
      aria-labelledby="veyra-announcement-heading"
      className="bg-[#FFFFFF] border-b border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          {/* Announcement Copy & Actions */}
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center px-3 py-1 rounded bg-[#EFF6FF] border border-[#0866D9]/20 text-xs font-semibold text-[#0866D9] whitespace-nowrap">
                {VEYRA_BROWSER.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#F8FAFC] border border-[#E5E7EB] text-xs font-semibold text-[#1F2937] whitespace-nowrap">
                <Clock className="w-3.5 h-3.5 text-[#0866D9]" aria-hidden="true" />
                <span>{VEYRA_BROWSER.status}</span>
              </span>
            </div>

            <h2
              id="veyra-announcement-heading"
              className="font-display font-bold text-3xl sm:text-4xl text-[#111827] tracking-tight leading-[1.15] mb-6"
            >
              {VEYRA_BROWSER.heading}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#64748B] leading-relaxed max-w-2xl">
              {VEYRA_BROWSER.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={VEYRA_BROWSER.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{VEYRA_BROWSER.primaryCtaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={VEYRA_BROWSER.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#FFFFFF] hover:bg-[#F8FAFC] border border-[#E5E7EB] hover:border-[#0866D9]/40 text-[#1F2937] text-sm font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{VEYRA_BROWSER.secondaryCtaLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-[#0866D9] shrink-0" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-xs text-[#64748B]">
              Status: Closed Beta registration is <strong className="font-semibold text-[#111827]">coming soon</strong>. Visit{' '}
              <a
                href={VEYRA_BROWSER.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-code text-[#0866D9] hover:text-[#0756B8] hover:underline"
              >
                veyra.auracommunityact.me
              </a>{' '}
              for official updates.
            </p>

            {/* Relationship to Google Play Developer Profile */}
            <div className="mt-8 pt-6 border-t border-[#E5E7EB] max-w-2xl">
              <p className="text-sm text-[#1F2937] leading-relaxed">
                {VEYRA_BROWSER.relationshipNote}{' '}
                <a
                  href={GOOGLE_PLAY_PROFILE.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0866D9] hover:text-[#0756B8] hover:underline underline-offset-4 whitespace-nowrap transition-colors"
                >
                  <span>Google Play Developer Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
