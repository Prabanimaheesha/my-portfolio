import { ArrowRight, Download, MapPin, Github, Linkedin, Mail } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolio'

export default function Hero() {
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

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:py-36">
        <div className="max-w-3xl">
          {/* Status badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {PERSONAL_INFO.availability}
          </div>

          {/* Name & Role */}
          <h1 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              {PERSONAL_INFO.name}
            </span>
          </h1>
          <p className="mt-4 text-xl font-medium text-slate-300 sm:text-2xl">
            {PERSONAL_INFO.role}
          </p>

          {/* Short Intro */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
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
              className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={PERSONAL_INFO.cvUrl}
              download={PERSONAL_INFO.cvFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-slate-600 hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              <Download className="h-4 w-4 text-emerald-400" />
              Download CV
            </a>
          </div>

          {/* Quick Social Links */}
          <div className="mt-10 flex items-center gap-5 border-t border-slate-800/80 pt-7">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-slate-400 transition-colors hover:text-emerald-400"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-slate-400 transition-colors hover:text-emerald-400"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email"
              className="text-slate-400 transition-colors hover:text-emerald-400"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
