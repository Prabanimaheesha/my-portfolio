import { Award, ExternalLink, Calendar } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-b border-slate-800/60 py-20 sm:py-28"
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
                className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:bg-slate-900/85 hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.22)]"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:border-emerald-500/45 group-hover:bg-emerald-500/15">
                      <Award className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/70 px-3 py-1 font-mono text-xs text-slate-400">
                      <Calendar className="h-3 w-3 text-emerald-400" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold leading-snug text-slate-100 transition-colors group-hover:text-emerald-300">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-emerald-400/90">
                    {cert.issuer}
                  </p>
                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-xs text-slate-500">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-emerald-400"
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
