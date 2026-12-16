import { Award, ExternalLink, Calendar } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-b border-[#2A2125] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            index="04 / Certifications"
            title="Certifications & Credentials"
            subtitle="Verified industry credentials and continuing education milestones."
          />

          <div className="grid gap-4 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="torch-card group flex flex-col justify-between rounded-2xl border border-[#2A2125] bg-[#181416] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E11D48]/55 hover:bg-[#1E181B] hover:shadow-[0_0_26px_-4px_rgba(225,29,72,0.22)]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E11D48]/25 bg-[#881337]/30 text-[#FB7185] transition-colors group-hover:border-[#E11D48]/55 group-hover:bg-[#881337]/45">
                      <Award className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2A2125] bg-[#0F0D0E]/85 px-3 py-1 font-mono text-xs text-[#A1A1AA]">
                      <Calendar className="h-3 w-3 text-[#E11D48]" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold leading-snug text-[#F4F4F5] transition-colors group-hover:text-[#FFE4E6]">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#FB7185]">
                    {cert.issuer}
                  </p>
                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-xs text-[#A1A1AA]/75">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="mt-5 border-t border-[#2A2125] pt-4">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#FB7185]"
                    >
                      Verify Credential
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
