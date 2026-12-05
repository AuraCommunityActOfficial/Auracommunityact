import React from 'react';
import { Link } from 'react-router-dom';
import { ORGANIZATION, SITE_URL } from '../data/siteData';

export default function TermsOfUsePage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#111827] text-[#FFFFFF] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
            Legal Documentation
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#FFFFFF] tracking-tight mb-4">
            Terms of Use
          </h1>
          <p className="text-sm text-[#CBD5E1]">
            Effective Date: April 2026 · Official Website:{' '}
            <span className="font-mono-code text-xs text-[#FFFFFF]">{SITE_URL}</span>
          </p>
        </div>
      </section>

      {/* Terms Body */}
      <section className="bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="space-y-10 text-sm sm:text-[15px] text-[#1F2937] leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                1. Acceptance of Terms
              </h2>
              <p className="text-[#64748B]">
                By accessing or using the official website of <strong className="text-[#111827]">{ORGANIZATION.name}</strong> at{' '}
                <a href={SITE_URL} className="text-[#0866D9] hover:underline">
                  {SITE_URL}
                </a>
                , you agree to be bound by these Terms of Use and our{' '}
                <Link to="/privacy-policy/" className="text-[#0866D9] hover:underline">
                  Privacy Policy
                </Link>
                . If you do not agree with these terms, please discontinue use of the website.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                2. Website Usage Rules
              </h2>
              <p className="text-[#64748B]">
                This website is provided for informational purposes about {ORGANIZATION.name}, our verified technology projects, and our software and digital product development services. You agree to use this website lawfully and in a manner that does not disrupt, damage, or impair access for other visitors.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                3. Intellectual Property Rights
              </h2>
              <p className="text-[#64748B]">
                Unless otherwise stated, the organization name &ldquo;{ORGANIZATION.name}&rdquo;, website design, original written copy, custom graphics, and logos published on this website belong to {ORGANIZATION.name} or their respective creators and licensors. You may view and share links to our public pages for non-commercial informational reference, but you may not reproduce, republish, or commercially exploit our brand assets or content without prior written permission.
              </p>
              <p className="text-[#64748B]">
                Any third-party names, platforms, or software referenced in connection with technical research or community projects remain the property of their respective trademark or copyright owners.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                4. Project Information Disclaimer
              </h2>
              <p className="text-[#64748B]">
                Descriptions of projects (including Aura Learning, Aura Studio, ACode, Mission GTA Mobile, and Aura Play) and services listed on this website are provided for general overview. Active and in-development projects may change in scope, availability, or technical specifications over time without prior notice. Specific client or custom development engagements are governed by separate written agreements detailing scope, deliverables, and timelines.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                5. External Links Disclaimer
              </h2>
              <p className="text-[#64748B]">
                This website links to external services and platforms hosted outside{' '}
                <span className="font-mono-code text-xs text-[#1F2937]">auracommunityact.me</span> (such as GitHub, Discord, WhatsApp, Aura Learning, and file-hosting pages). {ORGANIZATION.name} does not control the uptime, policies, or third-party content of external websites and is not responsible for damages or issues arising from your use of external platforms.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                6. Prohibited Activities
              </h2>
              <p className="text-[#64748B]">When using this website, you agree not to:</p>
              <ul className="list-disc pl-5 space-y-2 text-[#64748B]">
                <li>Submit automated spam, fraudulent inquiries, malicious code, or abusive content through our contact form.</li>
                <li>Attempt to probe, scan, or bypass the security controls of our website, hosting infrastructure, or connected database services.</li>
                <li>Impersonate {ORGANIZATION.name}, its team members, or misrepresent an affiliation with our organization.</li>
                <li>Scrape or copy website content in a manner that violates applicable laws or degrades service availability.</li>
              </ul>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                7. Limitation of Liability
              </h2>
              <p className="text-[#64748B]">
                This website and its content are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, whether express or implied. To the fullest extent permitted by applicable law, {ORGANIZATION.name} shall not be liable for any indirect, incidental, consequential, or special damages arising from your access to, use of, or inability to access this website or any linked external resource.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                8. Changes to These Terms
              </h2>
              <p className="text-[#64748B]">
                We reserve the right to update or modify these Terms of Use at any time to reflect updates to our website, projects, or legal requirements. Revised terms become effective upon posting to this page with an updated Effective Date.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                9. Governing Law &amp; Jurisdiction
              </h2>
              <p className="text-[#64748B]">
                These Terms of Use shall be governed by and interpreted in accordance with applicable laws of{' '}
                <span className="text-[#1F2937] font-medium">
                  [Editable Placeholder: Insert Governing Jurisdiction, e.g., India / applicable local jurisdiction]
                </span>
                , without regard to conflict-of-law principles.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                10. Contact Information
              </h2>
              <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg p-6 space-y-2 text-sm text-[#1F2937]">
                <p>
                  <strong className="text-[#111827]">Organization:</strong> {ORGANIZATION.name}
                </p>
                <p>
                  <strong className="text-[#111827]">Email:</strong>{' '}
                  <a href={`mailto:${ORGANIZATION.email}`} className="font-mono-code text-xs text-[#0866D9] hover:underline">
                    {ORGANIZATION.email}
                  </a>
                </p>
                <p>
                  <strong className="text-[#111827]">Mobile:</strong>{' '}
                  <a href={ORGANIZATION.phoneHref} className="font-mono-code text-xs text-[#0866D9] hover:underline">
                    {ORGANIZATION.phoneDisplay}
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
