import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import { GOVERNMENT_REGISTRATION, NAV_LINKS, ORGANIZATION, PROJECTS } from '../../data/siteData';

export default function SiteFooter() {
  return (
    <footer className="bg-[#111827] text-[#FFFFFF] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Organization Intro */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={ORGANIZATION.logoPath}
                alt={`${ORGANIZATION.name} logo`}
                width={32}
                height={32}
                className="w-8 h-8 rounded object-contain shrink-0"
              />
              <span className="font-display font-bold text-lg tracking-tight text-[#FFFFFF]">
                {ORGANIZATION.name}
              </span>
            </Link>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              {ORGANIZATION.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              {ORGANIZATION.verifiedSocials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#E5E7EB] hover:text-[#FFFFFF] underline-offset-4 hover:underline transition-colors"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#E5E7EB] hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Projects */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
              Our Projects
            </h2>
            <ul className="space-y-2.5 text-sm">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  {project.isExternal ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#E5E7EB] hover:text-[#FFFFFF] transition-colors"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={project.url}
                      className="text-[#E5E7EB] hover:text-[#FFFFFF] transition-colors"
                    >
                      {project.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
              Contact
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${ORGANIZATION.email}`}
                  className="inline-flex items-start gap-2.5 text-[#E5E7EB] hover:text-[#FFFFFF] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-[#0866D9] shrink-0" aria-hidden="true" />
                  <span className="font-mono-code text-[13px]">{ORGANIZATION.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={ORGANIZATION.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[#E5E7EB] hover:text-[#FFFFFF] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0866D9] shrink-0" aria-hidden="true" />
                  <span className="font-mono-code text-[13px]">{ORGANIZATION.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={ORGANIZATION.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#E5E7EB] hover:text-[#FFFFFF] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#0866D9] shrink-0" aria-hidden="true" />
                  <span>WhatsApp: <span className="font-mono-code text-[13px]">{ORGANIZATION.whatsappDisplay}</span></span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            © 2026-27{' '}
            <a
              href={GOVERNMENT_REGISTRATION.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E5E7EB] hover:text-[#FFFFFF] underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
            >
              {ORGANIZATION.name}
            </a>
            . All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/government-registration/"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Government Registration
            </Link>
            <Link
              to="/privacy-policy/"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-use/"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
