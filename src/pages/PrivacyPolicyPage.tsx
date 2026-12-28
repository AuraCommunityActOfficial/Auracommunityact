import React from 'react';
import { Link } from 'react-router-dom';
import { ORGANIZATION, SITE_URL } from '../data/siteData';

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#111827] text-[#FFFFFF] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
            Legal Documentation
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#FFFFFF] tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#CBD5E1]">
            Effective Date: April 2026 · Official Website:{' '}
            <span className="font-mono-code text-xs text-[#FFFFFF]">{SITE_URL}</span>
          </p>
        </div>
      </section>

      {/* Policy Body */}
      <section className="bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="space-y-10 text-sm sm:text-[15px] text-[#1F2937] leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                1. Introduction &amp; Organization Identity
              </h2>
              <p className="text-[#64748B]">
                This Privacy Policy explains how <strong className="text-[#111827]">{ORGANIZATION.name}</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects, uses, stores, and protects information when you visit our official website at{' '}
                <a href={SITE_URL} className="text-[#0866D9] hover:underline">
                  {SITE_URL}
                </a>{' '}
                or contact us through our published communication channels.
              </p>
              <p className="text-[#64748B]">
                We aim to keep data collection minimal, transparent, and directly tied to responding to your inquiries and maintaining a secure, reliable website.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                2. Information We Collect
              </h2>
              <p className="text-[#64748B]">
                You can browse the public pages of this website without creating an account or providing personal information. We only collect personal information when you voluntarily provide it:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[#64748B]">
                <li>
                  <strong className="text-[#111827]">Contact Form Submissions:</strong> When you submit our contact form, we collect the name, email address, subject, and message text you enter, along with the submission timestamp.
                </li>
                <li>
                  <strong className="text-[#111827]">Direct Communications:</strong> If you email us at{' '}
                  <span className="font-mono-code text-xs text-[#1F2937]">{ORGANIZATION.email}</span>, call{' '}
                  <span className="font-mono-code text-xs text-[#1F2937]">{ORGANIZATION.phoneDisplay}</span>, or message us on WhatsApp, we receive the contact details and content you choose to share.
                </li>
                <li>
                  <strong className="text-[#111827]">Standard Technical &amp; Hosting Logs:</strong> Like most websites, our static hosting infrastructure (GitHub Pages and DNS/CDN providers) may process standard technical request data such as IP address, browser user-agent, requested URL, and timestamp for security, reliability, and abuse prevention.
                </li>
              </ul>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                3. How We Use Information
              </h2>
              <p className="text-[#64748B]">
                Information collected through this website is used strictly for the following purposes:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[#64748B]">
                <li>Responding to your inquiries, project discussions, or support requests.</li>
                <li>Maintaining communication regarding services or collaborations you request.</li>
                <li>Preventing spam, abuse, and unauthorized activity on our website and contact form.</li>
                <li>Complying with applicable legal obligations if required.</li>
              </ul>
              <p className="text-[#64748B]">
                We do not sell, rent, or trade your personal contact information to third parties.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                4. Contact Form Data Handling &amp; Storage
              </h2>
              <p className="text-[#64748B]">
                Messages submitted through the contact form on{' '}
                <Link to="/contact/" className="text-[#0866D9] hover:underline">
                  /contact/
                </Link>{' '}
                are transmitted over HTTPS and stored in our project&apos;s Google Firebase Cloud Firestore database (<span className="font-mono-code text-xs text-[#1F2937]">contact_messages</span> collection) so our team can review and respond to your inquiry. Access to stored inquiries is restricted to authorized administrators of {ORGANIZATION.name}.
              </p>
              <p className="text-[#64748B]">
                If you prefer not to use the web form, you may contact us directly by email at{' '}
                <a href={`mailto:${ORGANIZATION.email}`} className="text-[#0866D9] hover:underline">
                  {ORGANIZATION.email}
                </a>
                .
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                5. Cookies &amp; Local Browser Storage
              </h2>
              <p className="text-[#64748B]">
                Our public website does not require user accounts and does not set proprietary advertising or cross-site tracking cookies. Your browser may store standard temporary cache files to load pages faster.
              </p>
              <p className="text-[#64748B]">
                If we introduce third-party analytics or advertising services in the future that use cookies or similar technologies, this section will be updated prior to or upon activation to explain what cookies are used and how you can manage them.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                6. Analytics, Hosting &amp; Third-Party Infrastructure
              </h2>
              <p className="text-[#64748B]">
                This website is hosted as a static site via GitHub Pages and uses Google Fonts for typography and Google Firebase Cloud Firestore solely when you submit a contact form inquiry. We do not currently run invasive behavioral tracking scripts on this website.
              </p>
              <p className="text-[#64748B]">
                Note: Our domain includes standard ownership verification tags for Google Search Console and Google AdSense account verification. If advertising or analytics scripts are enabled on this domain in the future, their respective privacy policies and opt-out controls will be clearly disclosed here.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                7. Third-Party Links &amp; External Platforms
              </h2>
              <p className="text-[#64748B]">
                Our website contains links to external platforms and project destinations, including VEYRA Browser, Google Play, Discord, GitHub, and WhatsApp. Once you leave{' '}
                <span className="font-mono-code text-xs text-[#1F2937]">auracommunityact.me</span>, those external services operate under their own privacy policies and terms. We encourage you to review the privacy practices of any third-party platform you visit.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                8. Data Retention &amp; Security
              </h2>
              <p className="text-[#64748B]">
                We retain contact inquiries only for as long as reasonably necessary to respond to your message, manage ongoing project discussions, or maintain basic administrative records. We apply HTTPS encryption in transit and role-restricted database security rules to protect submitted contact data, though no method of internet transmission or electronic storage is completely immune to risk.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                9. User Rights &amp; Data Deletion Requests
              </h2>
              <p className="text-[#64748B]">
                Depending on your location, you may have the right to request access to, correction of, or deletion of personal information you have submitted to us through our contact channels. To make a privacy request, email{' '}
                <a href={`mailto:${ORGANIZATION.email}`} className="text-[#0866D9] hover:underline">
                  {ORGANIZATION.email}
                </a>{' '}
                with the subject line &ldquo;Privacy Request&rdquo; and the email address used in your original message. We will review and act on verified requests within a reasonable timeframe.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                10. Changes to This Privacy Policy
              </h2>
              <p className="text-[#64748B]">
                We may update this Privacy Policy periodically to reflect changes in our website, services, or legal requirements. When changes are made, we will update the Effective Date at the top of this page. Continued use of the website after updates indicates your acknowledgment of the revised policy.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E5E7EB]">
              <h2 className="font-display font-bold text-xl text-[#111827]">
                11. Contact Information for Privacy Requests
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
                <p>
                  <strong className="text-[#111827]">Mailing Address / Entity Registration:</strong>{' '}
                  <span className="text-[#64748B]">
                    [Editable Placeholder: Add official business address or registration details if applicable]
                  </span>
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
