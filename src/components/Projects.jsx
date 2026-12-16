import { ExternalLink, Github, FolderGit2 } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-slate-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            index="03 / Projects"
            title="Featured Projects"
            subtitle="A selection of recent work showcasing full-stack architecture, clean interfaces, and practical problem solving."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/50 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:bg-slate-900/85 hover:shadow-[0_0_26px_-4px_rgba(16,185,129,0.24)]"
              >
                {/* Image or Visual Placeholder */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${project.accent} p-4`}
                    >
                      {/* Minimalist browser chrome dots */}
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700/80" />
                      </div>
                      <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/80 text-emerald-400 transition-colors group-hover:border-emerald-500/40">
                          <FolderGit2 className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {project.imageLabel}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-slate-100 transition-colors group-hover:text-emerald-300">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300/90 transition-colors group-hover:border-slate-700/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-6 flex items-center gap-4 border-t border-slate-800/80 pt-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
