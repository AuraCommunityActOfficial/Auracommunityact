import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/siteData';
import ProjectCard from '../components/ProjectCard';

type StatusFilter = 'All' | 'Active' | 'In Development';

export default function ProjectsPage() {
  const [filter, setFilter] = useState<StatusFilter>('All');

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'Active') return project.status === 'Active' || project.status === 'Available';
    return project.status === 'In Development';
  });

  const filters: { id: StatusFilter; label: string }[] = [
    { id: 'All', label: `All Projects (${PROJECTS.length})` },
    {
      id: 'Active',
      label: `Active & Available (${PROJECTS.filter((p) => p.status === 'Active' || p.status === 'Available').length})`,
    },
    {
      id: 'In Development',
      label: `In Development (${PROJECTS.filter((p) => p.status === 'In Development').length})`,
    },
  ];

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
            A verified showcase of the platforms, developer tools, and software initiatives built and maintained under Aura Community ACT.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          {/* Clean Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Filter projects by status">
            {filters.map((item) => {
              const selected = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(item.id)}
                  className={`px-4 py-2 rounded-md text-sm font-semibold border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0866D9] text-[#FFFFFF] border-[#0866D9]'
                      : 'bg-[#FFFFFF] text-[#1F2937] border-[#E5E7EB] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} detailed />
            ))}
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
