import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, ExternalLink, Lock, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../data/portfolioData';
import ProjectMockup from './ProjectMockup';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const PROJECT_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'SaaS & Tech',
  'Business & Services',
  'E-Commerce & B2B',
  'Healthcare & Care',
];

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    let active = true;
    // Loaded dynamically from /data/ (excluded in robots.txt + X-Robots-Tag noindex)
    // so client project names are visible to direct visitors without being indexed by search engines.
    fetch('/data/client-portfolio.json')
      .then((res) => (res.ok ? res.json() : []))
      .then((data: ProjectItem[]) => {
        if (active && Array.isArray(data)) {
          setProjects(data);
        }
      })
      .catch(() => {
        // Crawlers blocked by robots.txt Disallow: /data/ see the generic WordPress summary fallback
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      data-nosnippet
      className="py-24 relative bg-slate-100/60 dark:bg-white/[0.02]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeading
            eyebrow="35+ Websites Delivered"
            title="Custom WordPress Website Portfolio"
            subtitle="Production business websites, SaaS marketing sites, WooCommerce stores, and B2B catalogs built for speed, UX, and search performance."
          />
        </Reveal>

        {projects.length > 0 ? (
          <>
            <div className="flex flex-wrap justify-center gap-2.5 mb-12">
              {PROJECT_FILTERS.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    filter === category
                      ? 'bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-lg shadow-indigo-500/25'
                      : 'glass-card text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="glass-card card-hover rounded-3xl overflow-hidden flex flex-col h-full group"
                >
                  <div
                    onClick={() => setActiveProject(project)}
                    className="cursor-pointer relative overflow-hidden"
                  >
                    <ProjectMockup
                      variant={project.mockup}
                      title={project.title}
                      image={project.image}
                    />
                    <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-indigo-600 text-white text-xs font-semibold shadow-lg hover:bg-indigo-500 transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3
                          onClick={() => setActiveProject(project)}
                          className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors cursor-pointer"
                        >
                          {project.title}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          aria-label={`Inspect ${project.title}`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 transition-colors"
                        >
                          <ArrowUpRight size={18} />
                        </button>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-500/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-200/80 dark:border-white/10">
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {project.category}
                        </span>
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300 hover:underline"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          loaded && (
            <div className="glass-card rounded-3xl p-8 text-center max-w-2xl mx-auto space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center mx-auto">
                <Lock size={20} />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                35+ Custom WordPress &amp; WooCommerce Websites Delivered
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Across SaaS marketing platforms, B2B product catalogs, local service websites, and
                healthcare portals—contact me directly to request a tailored walkthrough of live
                client work.
              </p>
            </div>
          )
        )}
      </div>

      {/* Interactive Project Detail Modal (Live Demo only) */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative group">
              <ProjectMockup
                variant={activeProject.mockup}
                title={activeProject.title}
                image={activeProject.image}
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition-colors shadow-md"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <span className="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  {activeProject.category}
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {activeProject.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {activeProject.description}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Highlights
                </p>
                {activeProject.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <Check size={15} className="text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href={activeProject.liveLink}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold hover:brightness-110 transition-all shadow-md"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
