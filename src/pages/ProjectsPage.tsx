import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GOOGLE_PLAY_PROFILE, PROJECTS } from '../data/siteData';
import ProjectCard from '../components/ProjectCard';

const VEYRA_TECH_STACK = [
  { label: 'Rendering Engine', value: 'Mozilla GeckoView' },
  { label: 'Language & UI', value: 'Kotlin · Jetpack Compose · Material 3' },
  { label: 'Authentication', value: 'Android Credential Manager (Passkeys / WebAuthn)' },
  { label: 'Local Storage', value: 'Android Room Database · DataStore' },
] as const;

export default function ProjectsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#111827] text-[#FFFFFF] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
            Portfolio
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#FFFFFF] tracking-tight max-w-3xl mb-5">
            Our Projects
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
            Official showcase of VEYRA Browser, the privacy-focused Android web browser developed by Aura Community ACT.
          </p>
        </div>
      </section>

      {/* Featured Project Showcase */}
      <section className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
          <div className="space-y-6">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} detailed />
            ))}
          </div>

          {/* Official Technical Stack & Distribution Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-2">
                Architecture
              </p>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#111827] mb-5">
                Technology Stack
              </h2>
              <dl className="divide-y divide-[#E5E7EB]">
                {VEYRA_TECH_STACK.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                    <dt className="text-xs sm:text-sm font-semibold text-[#64748B]">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#111827] sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-2">
                  Distribution &amp; Beta
                </p>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#111827] mb-3">
                  Closed Beta Coming Soon
                </h2>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  Aura Community ACT is preparing to begin Closed Beta Testing for VEYRA Browser on Android. Follow our official Google Play Developer Profile and the VEYRA website for release updates.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href="https://veyra.auracommunityact.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold transition-colors"
                >
                  <span>Visit Official VEYRA Website</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={GOOGLE_PLAY_PROFILE.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#1F2937] text-sm font-semibold transition-colors"
                >
                  <span>View Google Play Developer Profile</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0866D9] shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="bg-[#111827] text-[#FFFFFF] rounded-lg p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#FFFFFF] mb-2">
                Interested in collaborating or building a custom product?
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1]">
                Tell us about your website, software, or application requirements and we will get back to you directly.
              </p>
            </div>
            <Link
              to="/contact/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold transition-colors shrink-0"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
