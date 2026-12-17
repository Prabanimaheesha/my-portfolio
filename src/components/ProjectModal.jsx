import { useEffect } from 'react'
import { X, Github, ExternalLink, FolderGit2, Layers, CheckCircle2 } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F0D0E]/80 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E11D48]/35 bg-[#181416]/95 shadow-2xl shadow-[#881337]/35 backdrop-blur-md"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#2A2125] bg-[#0F0D0E]/85 text-[#D4D4D8] backdrop-blur-sm transition-all hover:border-[#E11D48]/60 hover:bg-[#881337]/50 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#E11D48]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Preview Area */}
        <div
          className={`relative aspect-video w-full overflow-hidden rounded-t-2xl border-b border-[#2A2125] ${
            project.imageContainerBg || 'bg-[#0F0D0E]'
          }`}
        >
          {project.imageUrl ? (
            <>
              <img
                src={project.imageUrl}
                alt={project.title}
                className={`h-full w-full ${
                  project.imageFit === 'contain'
                    ? 'object-contain bg-[#0E1525] p-3 sm:p-4'
                    : 'object-cover'
                }`}
              />
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${
                  project.imageFit === 'contain'
                    ? 'from-[#181416]/50 via-transparent to-transparent'
                    : 'from-[#181416]/80 via-transparent to-[#0F0D0E]/30'
                }`}
                aria-hidden="true"
              />
            </>
          ) : (
            <div
              className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${project.accent} p-5`}
            >
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3F2E35]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3F2E35]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3F2E35]" />
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E11D48]/35 bg-[#0F0D0E]/85 text-[#FB7185] shadow-lg shadow-[#881337]/30">
                  <FolderGit2 className="h-6 w-6" />
                </span>
                <span className="font-mono text-xs text-[#D4D4D8]">
                  {project.imageLabel}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs font-medium tracking-wider text-[#FB7185] uppercase">
            Project Overview
          </p>
          <h3
            id="project-modal-title"
            className="mt-2 text-2xl font-bold tracking-tight text-[#F4F4F5]"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {project.longDescription || project.description}
          </p>

          {/* Key Highlights */}
          {project.highlights?.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 font-mono text-xs text-[#A1A1AA] uppercase">
                Key Highlights
              </p>
              <ul className="space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D8]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB7185]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs text-[#A1A1AA] uppercase">
              <Layers className="h-3.5 w-3.5 text-[#E11D48]" />
              Tech Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#2A2125] bg-[#0F0D0E] px-3 py-1.5 font-mono text-xs font-medium text-[#FDA4AF]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#2A2125] pt-6">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#881337] to-[#E11D48] px-5 py-2.5 text-sm font-semibold text-[#F4F4F5] shadow-lg shadow-[#881337]/30 transition-all hover:from-[#9F1239] hover:to-[#F43F5E]"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#2A2125] bg-[#0F0D0E] px-5 py-2.5 text-sm font-semibold text-[#F4F4F5] transition-colors hover:border-[#E11D48]/60 hover:text-[#FFE4E6]"
              >
                <ExternalLink className="h-4 w-4 text-[#FB7185]" />
                Live Demo
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto cursor-pointer rounded-xl border border-[#2A2125] px-4 py-2.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#E11D48]/40 hover:text-[#F4F4F5]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
