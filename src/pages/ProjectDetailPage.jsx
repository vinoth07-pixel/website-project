import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, CheckCircle2, FileText, Calendar, ShieldAlert } from 'lucide-react';
import { api } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { trackEvent } from '../lib/analytics';
import PropertyCard from '../components/shared/PropertyCard';
import EnquiryForm from '../components/shared/EnquiryForm';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .getProjectBySlug(slug)
      .then((res) => {
        if (!cancelled) {
          setProject(res.project);
          trackEvent('project_view', { status: res.project?.project_status });
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Project not found.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  usePageSeo({
    title: project ? project.name : 'Project Details',
    description: project?.description || 'INSYRAA development project overview.',
    canonicalPath: `/projects/${slug}`,
  });

  if (loading) {
    return (
      <div className="pt-36 pb-24 text-center bg-[#F8F6F0] min-h-screen text-sm">
        Loading development details...
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="pt-36 pb-24 text-center bg-[#F8F6F0] min-h-screen px-4 space-y-4">
        <h1 className="font-serif-display text-3xl">Project Not Found</h1>
        <p className="text-sm text-[#171717]/70">{error}</p>
        <Link
          to="/projects"
          className="inline-flex min-h-[44px] items-center bg-[#171717] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0]"
        >
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/12 pb-4 text-xs">
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-semibold uppercase tracking-[0.16em] text-[#171717] hover:text-[#9E7E4C]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Projects
          </Link>

          <div className="flex items-center gap-2">
            {project.is_sample && (
              <span className="border border-[#171717]/20 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                Sample Concept
              </span>
            )}
            <span className="bg-[#171717] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A572]">
              {project.project_status}
            </span>
          </div>
        </div>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
              {project.project_type} • {project.project_status}
            </p>
            <h1 className="font-serif-display text-4xl sm:text-6xl font-medium leading-[1.06]">
              {project.name}
            </h1>
            <p className="inline-flex items-center gap-2 text-sm text-[#171717]/75">
              <MapPin className="h-4 w-4 text-[#C5A572]" />
              {project.location}
            </p>
          </div>

          <div className="lg:col-span-4 border border-[#171717]/15 bg-white p-5 space-y-2 text-xs">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C7043]">
              Statutory &amp; RERA Disclosure
            </p>
            {project.verified && project.rera_id ? (
              <div>
                <p className="font-semibold text-[#171717]">RERA ID: {project.rera_id}</p>
                {project.rera_authority && <p>{project.rera_authority}</p>}
              </div>
            ) : (
              <p className="text-[#171717]/75 flex items-start gap-2">
                <ShieldAlert className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
                <span>
                  Sample architectural concept. RERA registration and statutory approvals
                  are not applicable or pending verification prior to formal offering.
                </span>
              </p>
            )}
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative overflow-hidden border border-[#171717]/15 bg-[#171717] aspect-[16/9]">
          <img
            src={project.hero_image || '/images/insyraa-residences.jpg'}
            alt={`${project.name} architectural rendering`}
            className="h-full w-full object-cover"
          />
          <span className="absolute bottom-3 left-3 bg-[#171717]/85 px-3.5 py-1.5 text-xs text-[#F8F6F0]">
            Architectural Rendering — Proposed Design Concept
          </span>
        </div>

        {/* Overview & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <section className="border border-[#171717]/15 bg-white p-7 space-y-4">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium">
                Development Overview
              </h2>
              <p className="text-sm sm:text-base text-[#171717]/75 leading-relaxed">
                {project.description}
              </p>

              {project.highlights?.length > 0 && (
                <ul className="space-y-2.5 pt-3 border-t border-[#171717]/10">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#171717]/80">
                      <CheckCircle2 className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Amenities */}
            {project.amenities?.length > 0 && (
              <section className="border border-[#171717]/15 bg-white p-7 space-y-4">
                <h2 className="font-serif-display text-2xl font-medium">
                  Planned Amenities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.amenities.map((a) => (
                    <div
                      key={a}
                      className="border border-[#171717]/10 bg-[#F8F6F0]/60 px-4 py-3 text-xs font-medium"
                    >
                      {a}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Unit Inventory Table */}
            {project.units?.length > 0 && (
              <section className="border border-[#171717]/15 bg-white p-7 space-y-4">
                <h2 className="font-serif-display text-2xl font-medium">
                  Sample Unit Inventory
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[#171717]/15 text-[10px] uppercase tracking-[0.16em] text-[#171717]/60">
                        <th className="py-3 pr-4">Unit</th>
                        <th className="py-3 pr-4">Type</th>
                        <th className="py-3 pr-4">Floor</th>
                        <th className="py-3 pr-4">Area</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/10">
                      {project.units.map((unit) => (
                        <tr key={unit.id}>
                          <td className="py-3 pr-4 font-semibold">{unit.unit_number}</td>
                          <td className="py-3 pr-4">{unit.unit_type}</td>
                          <td className="py-3 pr-4">{unit.floor ?? '—'}</td>
                          <td className="py-3 pr-4">
                            {new Intl.NumberFormat('en-IN').format(unit.area)}{' '}
                            {unit.area_unit}
                          </td>
                          <td className="py-3">
                            <span
                              className={`px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                                unit.status === 'Available'
                                  ? 'bg-[#C5A572]/20 text-[#8C7043]'
                                  : 'bg-[#171717]/10 text-[#171717]/65'
                              }`}
                            >
                              {unit.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Public Documents if supplied */}
            {project.documents?.length > 0 && (
              <section className="border border-[#171717]/15 bg-white p-7 space-y-3">
                <h2 className="font-serif-display text-2xl font-medium">
                  Project Documents
                </h2>
                {project.documents.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.document_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center gap-2 border border-[#171717]/15 px-4 text-xs font-semibold"
                  >
                    <FileText className="h-4 w-4 text-[#C5A572]" />
                    {doc.document_name}
                  </a>
                ))}
              </section>
            )}

            {/* FAQs when present */}
            {project.faqs?.length > 0 && (
              <section className="border border-[#171717]/15 bg-white p-7 space-y-4">
                <h2 className="font-serif-display text-2xl font-medium">
                  Project Clarifications
                </h2>
                {project.faqs.map((faq, idx) => (
                  <div key={idx} className="border-t border-[#171717]/10 pt-3">
                    <h3 className="font-semibold text-sm text-[#171717]">{faq.q}</h3>
                    <p className="mt-1 text-xs text-[#171717]/75 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </section>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <EnquiryForm
              defaultProjectId={project.id}
              sourcePage={`/projects/${project.slug}`}
              heading={`Enquire about ${project.name}`}
            />
            <Link
              to={`/book-site-visit?project=${project.id}`}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#171717] bg-white text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:bg-[#171717] hover:text-[#F8F6F0]"
            >
              <Calendar className="h-4 w-4 text-[#C5A572]" />
              Book a Site Visit
            </Link>
          </div>
        </div>

        {/* Linked Properties */}
        {project.properties?.length > 0 && (
          <section className="pt-8 border-t border-[#171717]/12 space-y-6">
            <h2 className="font-serif-display text-3xl font-medium">
              Residences &amp; Spaces in {project.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.properties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
