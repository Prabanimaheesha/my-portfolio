import { useEffect, useRef, useState } from 'react'
import { ExternalLink, Github, FolderGit2, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import ProjectModal from './ProjectModal'

const MAX_TILT_DEG = 5

function ProjectCard({ project, onSelect, tiltEnabled }) {
  const cardRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  const handleMouseMove = (event) => {
    if (!tiltEnabled || !cardRef.current) return

    const clientX = event.clientX
    const clientY = event.clientY

    if (rafRef.current !== null) return
    rafRef.current = window.requestAnimationFrame(() => {
      const node = cardRef.current
      if (node) {
        const rect = node.getBoundingClientRect()
        const nx = ((clientX - rect.left) / rect.width - 0.5) * 2
        const ny = ((clientY - rect.top) / rect.height - 0.5) * 2
        const rotateX = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, -ny * MAX_TILT_DEG))
        const rotateY = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, nx * MAX_TILT_DEG))

        node.style.transition =
          'transform 120ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, background-color 300ms ease, box-shadow 300ms ease'
        node.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`
      }
      rafRef.current = null
    })
  }

  const handleMouseLeave = () => {
    if (!tiltEnabled || !cardRef.current) return

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }

    const node = cardRef.current
    node.style.transition =
      'transform 500ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, background-color 300ms ease, box-shadow 300ms ease'
    node.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelect(project)
    }
  }

  return (
    <article
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={`View details for ${project.title}`}
      className="torch-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#2A2125] bg-[#181416] text-left will-change-transform transition-all duration-300 hover:border-[#E11D48]/55 hover:bg-[#1E181B] hover:shadow-[0_14px_34px_-8px_rgba(225,29,72,0.26)] focus:outline-none focus:ring-2 focus:ring-[#E11D48]"
    >
      {/* Top Cover Image Preview */}
      <div
        className={`relative h-48 w-full overflow-hidden rounded-t-2xl border-b border-[#2A2125] ${
          project.imageContainerBg || 'bg-[#0F0D0E]'
        }`}
      >
        {project.imageUrl ? (
          <>
            <img
              src={project.imageUrl}
              alt={project.title}
              loading="lazy"
              className={`h-48 w-full transition-transform duration-500 ease-out ${
                project.imageFit === 'contain'
                  ? 'object-contain bg-[#0E1525] p-2 group-hover:scale-[1.03]'
                  : 'object-cover group-hover:scale-105'
              }`}
            />
            {/* Subtle dark vignette overlay blending smoothly into the card */}
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t transition-opacity duration-500 ${
                project.imageFit === 'contain'
                  ? 'from-[#181416]/55 via-transparent to-transparent group-hover:opacity-60'
                  : 'from-[#181416]/90 via-[#0F0D0E]/20 to-[#0F0D0E]/30 group-hover:opacity-75'
              }`}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5"
              aria-hidden="true"
            />
          </>
        ) : (
          <div
            className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${project.accent} p-4`}
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3F2E35]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#3F2E35]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#3F2E35]" />
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E11D48]/30 bg-[#0F0D0E]/85 text-[#FB7185] transition-colors group-hover:border-[#E11D48]/60">
                <FolderGit2 className="h-5 w-5" />
              </span>
              <span className="font-mono text-xs text-[#A1A1AA]">
                {project.imageLabel}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-[#F4F4F5] transition-colors group-hover:text-[#FFE4E6]">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A1A1AA]">
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#2A2125] bg-[#0F0D0E]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#FDA4AF] transition-colors group-hover:border-[#881337]/60"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links + View Details Trigger */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#2A2125] pt-4">
          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4D4D8] transition-colors hover:text-[#FB7185]"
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
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D4D4D8] transition-colors hover:text-[#FB7185]"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#FB7185] transition-transform group-hover:translate-x-0.5">
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [tiltEnabled, setTiltEnabled] = useState(false)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    setTiltEnabled(isFinePointer && !prefersReducedMotion)
  }, [])

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-[#2A2125] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            index="03 / Projects"
            title="Featured Projects"
            subtitle="A selection of recent work showcasing full-stack architecture, clean interfaces, and practical problem solving. Click any project to inspect full details."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
                tiltEnabled={tiltEnabled}
              />
            ))}
          </div>
        </Reveal>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
