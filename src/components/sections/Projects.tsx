import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import { PROJECTS } from '../../data/portfolio';
import type { ProjectItem } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';
import { ProjectVisual } from '../visuals/ProjectVisual';

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative border-t border-[#A7ADB7]/14 bg-[#0F1116] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Selected Projects"
          title="Featured Applications."
          description="Practical software built with Python, JavaScript, and modern AI APIs — presented honestly with verified links."
          align="between"
        />

        <div className="space-y-8 lg:space-y-10">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard maxTilt={2.4}>
                  <article className="group overflow-hidden rounded-2xl border border-[#A7ADB7]/16 bg-[#17191F] p-5 shadow-[0_24px_64px_rgba(0,0,0,0.48)] transition-colors duration-300 hover:border-[#A7ADB7]/38 sm:p-7 lg:p-8">
                    <div className="grid items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
                      {/* Visual Plate */}
                      <div
                        className={`min-h-[290px] sm:min-h-[340px] lg:col-span-6 lg:min-h-[370px] ${
                          isReversed ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          aria-label={`Open detailed view for ${project.title}`}
                          className="block h-full w-full text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.012]"
                        >
                          <ProjectVisual
                            type={project.visualType}
                            caption={project.visualCaption}
                          />
                        </button>
                      </div>

                      {/* Content */}
                      <div
                        className={`flex flex-col justify-between py-1 lg:col-span-6 ${
                          isReversed ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
                            <span className="text-[#C6283D]">PROJECT {project.index}</span>
                            <span className="rounded-sm border border-[#A7ADB7]/18 bg-[#090A0D] px-3 py-1 text-[10px] text-[#A7ADB7]">
                              {project.statusLabel}
                            </span>
                          </div>

                          <h3 className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl">
                            {project.title}
                          </h3>
                          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#737984]">
                            {project.category}
                          </p>

                          <p className="mt-5 text-[15px] leading-relaxed text-[#A7ADB7] sm:text-base">
                            {project.shortDescription}
                          </p>

                          <div className="mt-5 rounded-xl border border-[#A7ADB7]/14 bg-[#090A0D]/80 p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F4F5]">
                              Problem It Solves
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#A7ADB7]">
                              {project.problemSolved}
                            </p>
                          </div>
                        </div>

                        <div className="mt-7 space-y-5">
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-sm border border-[#A7ADB7]/14 bg-[#090A0D] px-2.5 py-1 font-mono text-[11px] text-[#A7ADB7]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => setActiveProject(project)}
                              className="btn-titanium inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs font-semibold transition"
                            >
                              <span>View Details</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-md border border-[#A7ADB7]/24 bg-[#090A0D] px-4 py-2.5 text-xs font-medium text-[#F4F4F5] transition hover:border-[#C6283D]/70"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md border border-[#C6283D]/55 px-4 py-2.5 text-xs font-medium text-[#F4F4F5] transition hover:bg-[#C6283D]"
                              >
                                <span>Live Demo</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090A0D]/88 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#A7ADB7]/26 bg-[#17191F] p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="sticky float-right top-0 z-10 flex h-10 w-10 items-center justify-center rounded-md border border-[#A7ADB7]/22 bg-[#090A0D] text-[#F4F4F5] transition hover:border-[#C6283D]/70 hover:text-[#C6283D]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C6283D]">
                PROJECT {activeProject.index} · {activeProject.statusLabel}
              </p>
              <h3
                id="project-modal-title"
                className="mt-3 pr-12 font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl"
              >
                {activeProject.title}
              </h3>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#A7ADB7]">
                {activeProject.category}
              </p>

              <div className="mt-6 h-[260px] sm:h-[300px]">
                <ProjectVisual
                  type={activeProject.visualType}
                  caption={activeProject.visualCaption}
                />
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A7ADB7]">
                    Overview
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F4F4F5]/90 sm:text-base">
                    {activeProject.fullOverview}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A7ADB7]">
                    Problem It Solves
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7ADB7]">
                    {activeProject.problemSolved}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A7ADB7]">
                    Verified Scope
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#A7ADB7]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6283D]" />
                        <span className="leading-relaxed text-[#F4F4F5]/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A7ADB7]">
                    Technology Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-[#A7ADB7]/18 bg-[#090A0D] px-3 py-1.5 font-mono text-xs text-[#F4F4F5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-[#A7ADB7]/16 pt-6">
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-titanium inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold"
                  >
                    <Github className="h-4 w-4" />
                    <span>Open on GitHub</span>
                  </a>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-crimson inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium"
                    >
                      <span>Visit Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
