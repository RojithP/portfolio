import { useMemo, useState } from 'react';
import { ExternalLink, FolderGit2, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data/portfolioData';
import type { Project, ProjectCategory } from '../types/portfolio';

type CategoryFilter = 'All' | ProjectCategory;

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = useMemo<CategoryFilter[]>(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo<Project[]>(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="py-16 md:py-[88px]">
      <div className="mx-auto w-full max-w-[1120px] px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <span className="mb-2 inline-block text-[0.8rem] font-semibold tracking-[0.12em] text-indigo-600 uppercase dark:text-indigo-400">
              Selected Work
            </span>
            <h2 className="m-0 text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-[-0.025em]">
              Featured Projects
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`rounded-full px-3.5 py-[7px] text-[0.86rem] font-semibold ${
                  activeCategory === category
                    ? 'btn-3d-primary-sm rounded-full!'
                    : 'btn-3d-secondary-sm rounded-full! text-slate-600! dark:text-gray-400!'
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div 
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-900/10 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.08)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-slate-900/20 dark:border-white/10 dark:bg-[#121622]/85 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] dark:hover:border-white/20"
              >
                <div
                  className="flex min-h-[148px] cursor-pointer flex-col justify-between p-5 text-white"
                  style={{ background: project.gradient }}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/45 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/45 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                        <Sparkles size={13} />
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="text-xl font-bold tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
                    {project.title}
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-3.5 p-[22px]">
                  <h3 className="m-0 text-[1.15rem] font-bold">{project.title}</h3>
                  <p className="m-0 text-[0.94rem] leading-relaxed text-slate-600 dark:text-gray-400">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-full border border-slate-900/10 bg-slate-900/4 px-2.5 py-1 text-[0.78rem] font-medium dark:border-white/10 dark:bg-white/4"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-900/10 pt-3 dark:border-white/10">
                    <button
                      type="button"
                      className="btn-3d-secondary-sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      Case study
                    </button>

                    <div className="flex gap-2">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-3d-icon"
                        aria-label={`${project.title} source code`}
                        title="View Source"
                      >
                        <FolderGit2 size={17} />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-3d-icon"
                        aria-label={`${project.title} live demo`}
                        title="Live Demo"
                      >
                        <ExternalLink size={17} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/65 p-5 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-[580px] overflow-hidden rounded-[18px] border border-slate-900/20 bg-white shadow-[0_30px_80px_rgba(0,0,0,0.55)] dark:border-white/15 dark:bg-[#121622]"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex items-center justify-between px-6 py-5"
                style={{ background: selectedProject.gradient }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/45 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {selectedProject.category}
                </span>
                <button
                  type="button"
                  className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full border-none bg-slate-900/45 text-white transition-transform hover:scale-105"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-[26px]">
                <h3 id="modal-project-title" className="m-0 mb-2.5 text-[1.45rem] font-bold">
                  {selectedProject.title}
                </h3>
                <p className="m-0 mb-[18px] leading-relaxed text-slate-600 dark:text-gray-400">
                  {selectedProject.summary}
                </p>

                <h4 className="m-0 mb-2 text-[0.92rem] font-bold tracking-[0.06em] text-indigo-600 uppercase dark:text-indigo-400">
                  Key Highlights
                </h4>
                <ul className="m-0 mb-5 flex flex-col gap-1.5 pl-[18px] text-slate-600 dark:text-gray-400">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full border border-slate-900/10 bg-slate-900/4 px-3 py-[5px] text-[0.82rem] font-medium dark:border-white/10 dark:bg-white/4"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-[22px] flex flex-wrap gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-3d-primary"
                  >
                    Live Demo
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-3d-secondary"
                  >
                    Source Code
                    <FolderGit2 size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
