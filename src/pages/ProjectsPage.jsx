import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../lib/seo';

export default function ProjectsPage({
  upcomingOnly = false,
  pageTitle = 'Development Projects',
}) {
  const { projects, locations } = useApp();
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');

  usePageSeo({
    title: pageTitle,
    description:
      'Explore INSYRAA residential, villa, and commercial development projects with clear status disclosures.',
    canonicalPath: upcomingOnly ? '/upcoming-projects' : '/projects',
  });

  const baseList = upcomingOnly
    ? projects.filter((p) => ['Upcoming', 'Proposed'].includes(p.project_status))
    : projects;

  const filtered = baseList.filter((p) => {
    if (statusFilter !== 'All' && p.project_status !== statusFilter) return false;
    if (typeFilter !== 'All' && p.project_type !== typeFilter) return false;
    if (locationFilter !== 'All' && p.location !== locationFilter) return false;
    return true;
  });

  const statuses = [
    'All',
    ...Array.from(new Set(baseList.map((p) => p.project_status))),
  ];
  const types = ['All', ...Array.from(new Set(baseList.map((p) => p.project_type)))];

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="border-b border-[#171717]/12 pb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
            Development Catalogue • Sample Concepts
          </span>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-medium">
            {pageTitle}
          </h1>
          <p className="mt-2 text-sm text-[#171717]/70 max-w-2xl">
            Every development clearly states whether it is Proposed, Upcoming, Under
            Construction, or Completed.
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-[#171717]/12 bg-white p-5">
          <div>
            <label htmlFor="proj-status" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/60 mb-1.5">
              Project Status
            </label>
            <select
              id="proj-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="proj-type" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/60 mb-1.5">
              Project Type
            </label>
            <select
              id="proj-type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm"
            >
              {types.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="proj-loc" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/60 mb-1.5">
              Location
            </label>
            <select
              id="proj-loc"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm"
            >
              <option value="All">All Locations</option>
              {locations.map((l) => (
                <option key={l.id} value={l.name}>{l.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group border border-[#171717]/15 bg-white hover:border-[#C5A572] transition-colors"
            >
              <Link to={`/projects/${project.slug}`} className="block relative overflow-hidden aspect-[16/10] bg-[#EFECE3]">
                <img
                  src={project.hero_image || '/images/insyraa-residences.jpg'}
                  alt={`${project.name} rendering`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className="bg-[#171717]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A572]">
                    {project.project_type}
                  </span>
                  <span className="bg-[#F8F6F0] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                    {project.project_status}
                  </span>
                </div>
                <span className="absolute bottom-2.5 left-3 bg-[#171717]/80 px-2.5 py-0.5 text-[10px] text-[#F8F6F0]">
                  Architectural Rendering • Sample Concept
                </span>
              </Link>

              <div className="p-7 space-y-4">
                <p className="inline-flex items-center gap-1.5 text-xs text-[#171717]/65">
                  <MapPin className="h-3.5 w-3.5 text-[#C5A572]" />
                  {project.location}
                </p>

                <h2 className="font-serif-display text-2xl sm:text-3xl font-medium">
                  <Link to={`/projects/${project.slug}`} className="hover:text-[#9E7E4C]">
                    {project.name}
                  </Link>
                </h2>

                <p className="text-sm text-[#171717]/70 leading-relaxed">
                  {project.description}
                </p>

                <div className="pt-4 border-t border-[#171717]/10 flex items-center justify-between text-xs">
                  <span>
                    {project.rera_id
                      ? `RERA: ${project.rera_id}`
                      : 'RERA Pending / Sample Concept'}
                  </span>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-[#171717] hover:text-[#9E7E4C]"
                  >
                    Explore Project
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
