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
      className="scroll-mt-20 border-b border-[#2A2125] py-20 sm:py-28"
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
                  className="torch-card group rounded-2xl border border-[#2A2125] bg-[#181416] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E11D48]/55 hover:bg-[#1E181B] hover:shadow-[0_0_26px_-4px_rgba(225,29,72,0.22)] sm:p-7"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E11D48]/25 bg-[#881337]/30 text-[#FB7185] transition-colors group-hover:border-[#E11D48]/55 group-hover:bg-[#881337]/45">
                      <IconComponent className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-[#F4F4F5]">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-block cursor-default rounded-lg border border-[#2A2125] bg-[#0F0D0E]/90 px-3 py-1.5 font-mono text-xs font-medium text-[#D4D4D8] transition-all duration-200 hover:-translate-y-1 hover:border-[#E11D48]/65 hover:bg-[#881337]/30 hover:text-[#FFE4E6] hover:shadow-[0_0_16px_-2px_rgba(225,29,72,0.35)]"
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
