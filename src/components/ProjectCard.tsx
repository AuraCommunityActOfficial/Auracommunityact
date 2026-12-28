import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Compass } from 'lucide-react';
import type { ProjectItem } from '../data/siteData';

interface ProjectCardProps {
  project: ProjectItem;
  detailed?: boolean;
}

export default function ProjectCard({ project, detailed = false }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.logo) && !imgFailed;

  return (
    <article className="flex flex-col justify-between bg-[#FFFFFF] border border-[#E5E7EB] rounded-lg p-6 sm:p-8 hover:border-[#0866D9]/40 transition-colors">
      <div>
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-md border border-[#E5E7EB] bg-[#EFF6FF] flex items-center justify-center overflow-hidden shrink-0 text-[#0866D9]">
            {showImage ? (
              <img
                src={project.logo}
                alt={`${project.name} logo`}
                width={48}
                height={48}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <Compass className="w-6 h-6" aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-[#64748B] mb-1">
              <span>{project.category}</span>
              <span className="mx-1.5 text-[#E5E7EB]" aria-hidden="true">·</span>
              <span className="text-[#0866D9] font-semibold">{project.status}</span>
            </p>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111827] leading-snug">
              {project.name}
            </h3>
          </div>
        </div>

        <p className="text-sm sm:text-base text-[#64748B] leading-relaxed max-w-3xl">
          {detailed ? project.description : project.shortDescription}
        </p>

        {detailed && project.highlights.length > 0 && (
          <ul className="mt-6 pt-6 border-t border-[#E5E7EB] grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#1F2937]">
                <Check className="w-4 h-4 mt-0.5 text-[#0866D9] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
        {project.isExternal ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866D9] hover:text-[#0756B8] transition-colors"
          >
            <span>{project.urlLabel}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        ) : (
          <Link
            to={project.url}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866D9] hover:text-[#0756B8] transition-colors"
          >
            <span>{project.urlLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
