import { GraduationCap, Calendar, User } from 'lucide-react'
import { ABOUT_INFO } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#2A2125] py-20 sm:py-28"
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
              <div className="torch-card rounded-2xl border border-[#2A2125] bg-[#181416] p-7 sm:p-8">
                <div className="mb-5 flex items-center gap-2.5 text-sm font-semibold text-[#F4F4F5]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E11D48]/25 bg-[#881337]/30 text-[#FB7185]">
                    <User className="h-4 w-4" />
                  </span>
                  Biography
                </div>

                <div className="space-y-4 text-base leading-relaxed text-[#A1A1AA]">
                  {ABOUT_INFO.bio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Quick Highlights */}
                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#2A2125] pt-6 sm:grid-cols-3">
                  {ABOUT_INFO.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#2A2125] bg-[#0F0D0E]/80 px-4 py-3"
                    >
                      <p className="font-mono text-xs text-[#A1A1AA]/80 uppercase">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#F4F4F5]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="lg:col-span-5">
              <div className="torch-card h-full rounded-2xl border border-[#2A2125] bg-[#181416] p-7 sm:p-8">
                <div className="mb-6 flex items-center gap-2.5 text-sm font-semibold text-[#F4F4F5]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E11D48]/25 bg-[#881337]/30 text-[#FB7185]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  Education
                </div>

                <div className="space-y-6">
                  {ABOUT_INFO.education.map((edu, idx) => (
                    <div
                      key={idx}
                      className="relative border-l-2 border-[#2A2125] pl-5 transition-colors hover:border-[#E11D48]/70"
                    >
                      <span
                        className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-[#E11D48]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-[#F4F4F5]">
                          {edu.degree}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#FB7185]">
                        {edu.institution}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]/80">
                        <Calendar className="h-3.5 w-3.5 text-[#E11D48]" />
                        {edu.period}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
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
