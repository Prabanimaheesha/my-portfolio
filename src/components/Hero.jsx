import { useEffect, useState } from 'react'
import { ArrowRight, Download, MapPin, Github, Linkedin, Mail } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolio'

const DEFAULT_TYPING_ROLES = [
  'Aspiring AI Engineer',
  'Software QA Enthusiast',
  'Aspiring Project Manager',
]

export default function Hero({ onCopyEmail }) {
  const roles = PERSONAL_INFO.typingRoles?.length
    ? PERSONAL_INFO.typingRoles
    : DEFAULT_TYPING_ROLES

  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState(roles[0])
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setDisplayedText(roles[0])
      return
    }

    const currentRole = roles[roleIndex]
    let timeoutId

    if (!isDeleting && displayedText === currentRole) {
      // Pause cleanly at full phrase before deleting
      timeoutId = setTimeout(() => setIsDeleting(true), 1800)
    } else if (isDeleting && displayedText === '') {
      // Move to the next role after brief pause
      timeoutId = setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }, 320)
    } else if (isDeleting) {
      timeoutId = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1))
      }, 40)
    } else {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1))
      }, 70)
    }

    return () => clearTimeout(timeoutId)
  }, [displayedText, isDeleting, roleIndex, roles])

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/60"
    >
      {/* Subtle background decoration */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:py-32">
        <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          {/* Left Column: Intro & CTAs */}
          <div className="w-full max-w-2xl">
            {/* Status badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PERSONAL_INFO.availability}
            </div>

            {/* Name */}
            <h1 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Typewriter Role Subtitle (dedicated line prevents wrapping/layout shift) */}
            <div className="mt-4 space-y-1">
              <p className="text-lg font-medium text-slate-300 sm:text-xl">
                Computer Science Undergraduate
              </p>
              <p className="flex min-h-[1.75rem] items-center font-mono text-base font-medium text-emerald-400 sm:min-h-[2rem] sm:text-lg">
                <span>{displayedText || '\u200B'}</span>
                <span
                  className="animate-caret-blink ml-0.5 inline-block h-[1.15em] w-[2px] rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
              </p>
            </div>

            {/* Short Intro */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {PERSONAL_INFO.shortIntro}
            </p>

            {/* Location */}
            <div className="mt-5 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-emerald-400" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-emerald-500/30 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={PERSONAL_INFO.cvUrl}
                download={PERSONAL_INFO.cvFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                <Download className="h-4 w-4 text-emerald-400" />
                Download CV
              </a>
            </div>

            {/* Social Icon Links directly below CTAs */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800/90 bg-slate-900/70 text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-400 hover:shadow-[0_0_16px_-2px_rgba(16,185,129,0.3)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800/90 bg-slate-900/70 text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-400 hover:shadow-[0_0_16px_-2px_rgba(16,185,129,0.3)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                aria-label="Copy email address"
                title={`Copy ${PERSONAL_INFO.email}`}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-800/90 bg-slate-900/70 text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-400 hover:shadow-[0_0_16px_-2px_rgba(16,185,129,0.3)]"
              >
                <Mail className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column (Centered on Mobile): Profile Portrait */}
          <div className="flex shrink-0 justify-center lg:justify-end">
            <div className="group relative">
              {/* Subtle ambient glow matching dark emerald theme */}
              <div
                className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-tr from-emerald-500/35 via-teal-400/20 to-slate-700/20 opacity-80 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* Crisp glowing gradient border ring */}
              <div className="relative rounded-full bg-gradient-to-tr from-emerald-400/60 via-teal-400/25 to-slate-700/60 p-[2px] shadow-2xl shadow-emerald-500/15">
                <div className="rounded-full bg-slate-950 p-1.5">
                  <div className="h-52 w-52 overflow-hidden rounded-full border border-slate-800/80 bg-slate-900 sm:h-64 sm:w-64 lg:h-72 lg:w-72 xl:h-80 xl:w-80">
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt={`${PERSONAL_INFO.name} portrait`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
