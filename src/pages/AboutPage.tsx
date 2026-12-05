import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { ORGANIZATION } from '../data/siteData';

const APPROACH_PRINCIPLES = [
  {
    title: 'Clarity Before Code',
    description:
      'Every project begins by defining the real user problem, scope, and technical constraints so engineering effort goes directly toward what matters.',
  },
  {
    title: 'Clean, Maintainable Architecture',
    description:
      'We build with modern web standards, semantic markup, and modular TypeScript codebases that remain dependable and easy to evolve.',
  },
  {
    title: 'Performance & Accessibility',
    description:
      'Interfaces are designed to load quickly across mobile and desktop connections while staying readable, keyboard-accessible, and search-engine friendly.',
  },
  {
    title: 'Honest Execution',
    description:
      'We communicate directly about capabilities, timelines, and technical trade-offs—focusing on real deliverables instead of inflated promises.',
  },
];

const TECHNOLOGY_FOCUS = [
  'Responsive Web Platforms (HTML5, CSS3, TypeScript, React, Vite)',
  'Static Prerendering, Technical SEO & Web Performance Optimization',
  'Cloud Backend & Database Integration (Firebase / Firestore & Modern APIs)',
  'Android Utilities, Developer Tools & Mobile Optimization Research',
  'Clean UI Systems, Information Architecture & Digital Product Design',
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#111827] text-[#FFFFFF] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA] mb-3">
            About Us
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#FFFFFF] tracking-tight max-w-3xl mb-5">
            Who We Are
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
            Aura Community ACT is an independent technology and software development organization focused on building practical digital products, websites, and applications.
          </p>
        </div>
      </section>

      {/* About Aura Community ACT */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
                Organization Overview
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] tracking-tight">
                About Aura Community ACT
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base text-[#64748B] leading-relaxed">
              <p>
                Aura Community ACT brings together software engineering, web development, and digital product execution under a single independent organization. We build and maintain our own public initiatives alongside custom websites, software, and application projects.
              </p>
              <p>
                Our focus is straightforward: design clear interfaces, write reliable code, and ship technology that people can actually use. Rather than chasing visual trends or unnecessary complexity, we invest in solid fundamentals—fast load times, structured architecture, and responsive design across devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
                Purpose
              </p>
              <h2 className="font-display font-bold text-2xl text-[#111827] mb-4">
                Our Mission
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                To build accessible, dependable, and well-crafted software, websites, and digital platforms that solve real problems for learners, creators, and organizations.
              </p>
            </article>

            <article className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
                Direction
              </p>
              <h2 className="font-display font-bold text-2xl text-[#111827] mb-4">
                Our Vision
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                To grow {ORGANIZATION.name} into a trusted technology organization recognized for clean engineering, useful digital products, and transparent collaboration.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
              How We Work
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] tracking-tight">
              Our Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {APPROACH_PRINCIPLES.map((item, idx) => (
              <div
                key={item.title}
                className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg p-6 sm:p-7"
              >
                <span className="font-mono-code text-xs font-semibold text-[#0866D9] block mb-2.5">
                  0{idx + 1}
                </span>
                <h3 className="font-display font-bold text-lg text-[#111827] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Technology Focus & Organization Background */}
      <section className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
                Technical Capabilities
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827] tracking-tight mb-5">
                Our Technology Focus
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mb-6">
                We select proven, well-supported technologies that deliver strong performance, security, and maintainability without unnecessary overhead.
              </p>
              <ul className="space-y-3">
                {TECHNOLOGY_FOCUS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#1F2937]">
                    <Check className="w-4 h-4 mt-1 text-[#0866D9] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-7 sm:p-9 h-full flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0866D9] mb-3">
                    Background
                  </p>
                  <h2 className="font-display font-bold text-2xl text-[#111827] mb-4">
                    Organization Background
                  </h2>
                  <div className="space-y-4 text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
                    <p>
                      Aura Community ACT started as a focused technology initiative centered around building practical tools, educational resources, and collaborative digital spaces for an online community of builders and learners.
                    </p>
                    <p>
                      Today, the organization operates publicly through its official website at{' '}
                      <span className="font-mono-code text-xs text-[#1F2937]">auracommunityact.me</span>, developing active initiatives including Aura Learning, Aura Studio, and Android software projects while offering website, software, application, and digital product development.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center gap-4">
                  <Link
                    to="/projects/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0866D9] hover:bg-[#0756B8] text-[#FFFFFF] text-sm font-semibold transition-colors"
                  >
                    <span>Explore Our Projects</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#1F2937] text-sm font-semibold transition-colors"
                  >
                    <span>Contact Us</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
