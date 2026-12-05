import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Code2, Globe, Layers, Smartphone } from 'lucide-react';
import { SERVICES } from '../data/siteData';

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  'website-development': Globe,
  'software-development': Code2,
  'application-development': Smartphone,
  'digital-product-development': Layers,
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#111827] text-[#FFFFFF] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
            Capabilities
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#FFFFFF] tracking-tight max-w-3xl mb-5">
            Our Services
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
            Focused software engineering and digital product services delivered with clean architecture, responsive design, and direct communication.
          </p>

          {/* Quick Jump Anchors */}
          <nav aria-label="Services Quick Navigation" className="mt-8 flex flex-wrap gap-2.5">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="px-3.5 py-2 rounded-md border border-white/20 text-xs sm:text-sm font-medium text-[#E5E7EB] hover:bg-white/10 hover:text-[#FFFFFF] transition-colors"
              >
                {service.number}. {service.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-[#E5E7EB]">
        {SERVICES.map((service, index) => {
          const Icon = SERVICE_ICONS[service.id] || Code2;
          const isAlt = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 ${isAlt ? 'bg-[#F8FAFC]' : 'bg-[#FFFFFF]'}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-md bg-[#EFF6FF] border border-[#E5E7EB] flex items-center justify-center text-[#0866D9]">
                        <Icon className="w-5 h-5" aria-hidden={true} />
                      </div>
                      <span className="font-mono-code text-sm font-semibold text-[#0866D9]">
                        Service {service.number}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] tracking-tight mb-4">
                      {service.title}
                    </h2>
                    <p className="text-base text-[#64748B] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-8">
                      <h3 className="font-display font-semibold text-sm uppercase tracking-[0.12em] text-[#64748B] mb-5">
                        What&apos;s Included
                      </h3>
                      <ul className="space-y-3.5 mb-6">
                        {service.includes.map((point) => (
                          <li key={point} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#1F2937]">
                            <Check className="w-4 h-4 mt-1 text-[#0866D9] shrink-0" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-5 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-xs sm:text-sm text-[#64748B]">
                          <strong className="font-semibold text-[#111827]">Typical output:</strong>{' '}
                          {service.deliverables}
                        </p>
                        <Link
                          to="/contact/"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866D9] hover:text-[#0756B8] whitespace-nowrap transition-colors shrink-0"
                        >
                          <span>Discuss this service</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <section className="bg-[#111827] text-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-3xl text-[#FFFFFF] mb-2">
                Ready to discuss your project requirements?
              </h2>
              <p className="text-base text-[#CBD5E1]">
                Share your goals and timeline with Aura Community ACT for a clear, straightforward technical discussion.
              </p>
            </div>
            <Link
              to="/contact/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold transition-colors shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
