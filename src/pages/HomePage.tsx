import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Globe, Layers, Smartphone, Check } from 'lucide-react';
import { ORGANIZATION, PROJECTS, SERVICES, WHY_CHOOSE_US } from '../data/siteData';
import ProjectCard from '../components/ProjectCard';

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  'website-development': Globe,
  'software-development': Code2,
  'application-development': Smartphone,
  'digital-product-development': Layers,
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="hero-grid-surface text-[#FFFFFF] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA] mb-4">
                {ORGANIZATION.name} · Technology &amp; Software Development
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] tracking-tight text-[#FFFFFF] leading-[1.08] mb-6">
                Building Technology. Creating Possibilities.
              </h1>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl mb-9">
                Aura Community ACT is a technology and software development organization focused on building digital products, useful applications, and innovative technology solutions.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/projects/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold transition-colors"
                >
                  <span>Explore Our Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-transparent hover:bg-white/10 text-[#FFFFFF] border border-white/25 text-sm font-semibold transition-colors"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>

            {/* Clean Structured Focus Overview Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-lg bg-[#111827] border border-white/15 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8] mb-5">
                  Core Engineering Areas
                </p>
                <ul className="divide-y divide-white/10">
                  {SERVICES.map((service) => (
                    <li key={service.id} className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono-code text-xs text-[#60A5FA]">{service.number}</span>
                        <span className="font-display font-semibold text-sm sm:text-[15px] text-[#FFFFFF]">
                          {service.title}
                        </span>
                      </div>
                      <Link
                        to={`/services/#${service.id}`}
                        className="text-xs font-medium text-[#94A3B8] hover:text-[#FFFFFF] transition-colors shrink-0"
                      >
                        Details
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Preview Section */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
                About Aura Community ACT
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111827] tracking-tight leading-tight">
                Focused on practical software and dependable digital products.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-base text-[#64748B] leading-relaxed">
                Aura Community ACT is an independent technology and software development organization dedicated to turning clear ideas into reliable web platforms, developer utilities, and digital products.
              </p>
              <p className="text-base text-[#64748B] leading-relaxed">
                From active platforms like Aura Learning and Aura Studio to custom websites and mobile engineering tools, our work centers on clean architecture, straightforward user experiences, and long-term maintainability.
              </p>
              <div className="pt-2">
                <Link
                  to="/about/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0866D9] hover:text-[#0756B8] transition-colors"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Projects Section */}
      <section className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
                Our Projects
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111827] tracking-tight">
                Real platforms and software initiatives
              </h2>
            </div>
            <Link
              to="/projects/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866D9] hover:text-[#0756B8] transition-colors shrink-0"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
                Services
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111827] tracking-tight">
                Engineering capabilities built for clarity and speed
              </h2>
            </div>
            <Link
              to="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866D9] hover:text-[#0756B8] transition-colors shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] || Code2;
              return (
                <article
                  key={service.id}
                  className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-8 flex flex-col justify-between hover:border-[#0866D9]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-md bg-[#F8FAFC] border border-[#E5E7EB] flex items-center justify-center text-[#0866D9]">
                        <Icon className="w-5 h-5" aria-hidden={true} />
                      </div>
                      <span className="font-mono-code text-xs font-medium text-[#64748B]">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#111827] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
                    <Link
                      to={`/services/#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866D9] hover:text-[#0756B8] transition-colors"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us Section */}
      <section className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
              Why Choose Us
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111827] tracking-tight">
              A disciplined approach to every build
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 mt-0.5 rounded bg-[#EFF6FF] flex items-center justify-center text-[#0866D9] shrink-0">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#111827] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to Action Section */}
      <section className="bg-[#111827] text-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#FFFFFF] tracking-tight mb-3">
                Have a Project in Mind?
              </h2>
              <p className="text-base sm:text-lg text-[#CBD5E1]">
                Let&apos;s build something meaningful together.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <Link
                to="/contact/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${ORGANIZATION.email}`}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md border border-white/25 hover:bg-white/10 text-[#FFFFFF] text-sm font-semibold transition-colors"
              >
                Email Support
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
