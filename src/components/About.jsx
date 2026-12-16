import { GraduationCap, Calendar, User } from 'lucide-react'
import { ABOUT_INFO } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-slate-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            index="01 / About"
            title="About Me"
            subtitle="A quick snapshot of my background, engineering mindset, and academic foundation."
          />

          <div className="grid gap-10 lg:grid-cols-12">
          {/* Short Bio */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 p-7 sm:p-8">
              <div className="mb-5 flex items-center gap-2.5 text-sm font-semibold text-slate-200">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <User className="h-4 w-4" />
                </span>
                Biography
              </div>

              <div className="space-y-4 text-base leading-relaxed text-slate-400">
                {ABOUT_INFO.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Quick Highlights */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
                {ABOUT_INFO.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-800/70 bg-slate-950/60 px-4 py-3"
                  >
                    <p className="font-mono text-xs text-slate-500 uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-200">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-slate-800/80 bg-slate-900/50 p-7 sm:p-8">
              <div className="mb-6 flex items-center gap-2.5 text-sm font-semibold text-slate-200">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <GraduationCap className="h-4 w-4" />
                </span>
                Education
              </div>

              <div className="space-y-6">
                {ABOUT_INFO.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="relative border-l-2 border-slate-800 pl-5 transition-colors hover:border-emerald-500/60"
                  >
                    <span
                      className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-slate-100">
                        {edu.degree}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm font-medium text-emerald-400">
                      {edu.institution}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.period}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
