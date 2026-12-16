import { Layout, Server, Database, Wrench, Code2 } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const ICON_MAP = {
  Layout,
  Server,
  Database,
  Wrench,
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-slate-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            index="02 / Skills"
            title="Technical Skills"
            subtitle="Technologies, frameworks, and tools I use to design, build, and ship reliable software."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {SKILL_CATEGORIES.map((category) => {
              const IconComponent = ICON_MAP[category.icon] || Code2

              return (
                <div
                  key={category.title}
                  className="group rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/45 hover:bg-slate-900/80 hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.2)] sm:p-7"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:border-emerald-500/40 group-hover:bg-emerald-500/15">
                      <IconComponent className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-slate-100">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-block cursor-default rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-1.5 font-mono text-xs font-medium text-slate-300 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400/55 hover:bg-emerald-500/10 hover:text-emerald-300 hover:shadow-[0_0_16px_-2px_rgba(16,185,129,0.3)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
