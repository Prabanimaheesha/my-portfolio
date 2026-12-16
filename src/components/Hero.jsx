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
      timeoutId = setTimeout(() => setIsDeleting(true), 1800)
    } else if (isDeleting && displayedText === '') {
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
      className="relative overflow-hidden border-b border-[#2A2125]"
    >
      {/* Subtle warm burgundy background decoration */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-[#881337]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:py-28">
        <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12 xl:gap-16">
          {/* Left Column: Intro & CTAs */}
          <div className="w-full max-w-2xl lg:max-w-xl lg:flex-1">
            {/* Status badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E11D48]/30 bg-[#881337]/25 px-3.5 py-1.5 text-xs font-medium text-[#FECDD3]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E11D48] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E11D48]" />
              </span>
              {PERSONAL_INFO.availability}
            </div>

            {/* Name with Luxury Metallic Rose-Crimson Shimmer */}
            <h1 className="text-4xl font-bold tracking-tight text-[#F4F4F5] sm:text-5xl xl:text-6xl">
              Hi, I&apos;m{' '}
              <span className="text-luxury-shimmer inline-block">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Typewriter Role Subtitle (dedicated line prevents wrapping/layout shift) */}
            <div className="mt-4 space-y-1">
              <p className="text-lg font-medium text-[#D4D4D8] sm:text-xl">
                Computer Science Undergraduate
              </p>
              <p className="flex min-h-[1.75rem] items-center font-mono text-base font-medium text-[#FB7185] sm:min-h-[2rem] sm:text-lg">
                <span>{displayedText || '\u200B'}</span>
                <span
                  className="animate-caret-blink ml-0.5 inline-block h-[1.15em] w-[2px] rounded-full bg-[#E11D48]"
                  aria-hidden="true"
                />
              </p>
            </div>

            {/* Short Intro */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {PERSONAL_INFO.shortIntro}
            </p>

            {/* Location */}
            <div className="mt-5 flex items-center gap-2 text-sm text-[#A1A1AA]">
              <MapPin className="h-4 w-4 text-[#E11D48]" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#881337] to-[#E11D48] px-6 py-3 text-sm font-semibold text-[#F4F4F5] shadow-lg shadow-[#881337]/35 transition-all duration-200 hover:-translate-y-0.5 hover:from-[#9F1239] hover:to-[#F43F5E] hover:shadow-[#E11D48]/35 focus:outline-none focus:ring-2 focus:ring-[#E11D48] focus:ring-offset-2 focus:ring-offset-[#0F0D0E]"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={PERSONAL_INFO.cvUrl}
                download={PERSONAL_INFO.cvFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-[#2A2125] bg-[#181416] px-6 py-3 text-sm font-semibold text-[#F4F4F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E11D48]/55 hover:bg-[#211B1E] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#E11D48]/60 focus:ring-offset-2 focus:ring-offset-[#0F0D0E]"
              >
                <Download className="h-4 w-4 text-[#FB7185]" />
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2A2125] bg-[#181416] text-[#A1A1AA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E11D48]/60 hover:bg-[#881337]/25 hover:text-[#FB7185] hover:shadow-[0_0_16px_-2px_rgba(225,29,72,0.35)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2A2125] bg-[#181416] text-[#A1A1AA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E11D48]/60 hover:bg-[#881337]/25 hover:text-[#FB7185] hover:shadow-[0_0_16px_-2px_rgba(225,29,72,0.35)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                aria-label="Copy email address"
                title={`Copy ${PERSONAL_INFO.email}`}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#2A2125] bg-[#181416] text-[#A1A1AA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E11D48]/60 hover:bg-[#881337]/25 hover:text-[#FB7185] hover:shadow-[0_0_16px_-2px_rgba(225,29,72,0.35)]"
              >
                <Mail className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column (Centered on Mobile): Profile Portrait */}
          <div className="flex shrink-0 justify-center lg:justify-end">
            <div className="group relative">
              {/* Subtle ambient burgundy/crimson glow matching blazer & dark theme */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-[#881337]/55 via-[#E11D48]/30 to-[#FB7185]/15 opacity-80 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* Crisp glowing gradient border ring */}
              <div className="relative rounded-full bg-gradient-to-tr from-[#881337] via-[#E11D48]/70 to-[#FB7185]/45 p-[2.5px] shadow-2xl shadow-[#881337]/35">
                <div className="rounded-full bg-[#0F0D0E] p-2">
                  <div className="h-64 w-64 overflow-hidden rounded-full border border-[#2A2125] bg-[#181416] md:h-80 md:w-80 lg:h-[400px] lg:w-[400px]">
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
