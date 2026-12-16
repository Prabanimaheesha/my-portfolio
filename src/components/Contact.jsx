import { useState } from 'react'
import { Mail, Linkedin, Github, Copy, Check, ArrowUpRight } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Contact({ onCopyEmail }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (onCopyEmail) {
      await onCopyEmail()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  const externalItems = [
    {
      label: 'LinkedIn',
      value: PERSONAL_INFO.linkedinHandle,
      href: PERSONAL_INFO.linkedinUrl,
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      value: PERSONAL_INFO.githubHandle,
      href: PERSONAL_INFO.githubUrl,
      icon: Github,
    },
  ]

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            index="05 / Contact"
            title="Get In Touch"
            subtitle="Interested in collaborating, discussing a role, or just saying hello? Reach out via any of the channels below."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {/* One-Click Copy Email Card */}
            <button
              type="button"
              onClick={handleCopy}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:bg-slate-900/85 hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.22)]"
            >
              <div className="flex w-full items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:border-emerald-400/50 group-hover:bg-emerald-500/20">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-950/70 px-2 py-1 font-mono text-[11px] text-slate-400 transition-colors group-hover:border-emerald-500/40 group-hover:text-emerald-300">
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </span>
              </div>

              <div className="mt-6 w-full">
                <p className="font-mono text-xs text-slate-500 uppercase">
                  Email (Click to Copy)
                </p>
                <p className="mt-1 truncate text-sm font-medium text-slate-200 transition-colors group-hover:text-emerald-300">
                  {PERSONAL_INFO.email}
                </p>
              </div>
            </button>

            {/* LinkedIn & GitHub Cards */}
            {externalItems.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:bg-slate-900/85 hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.22)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:border-emerald-400/50 group-hover:bg-emerald-500/20">
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                  </div>

                  <div className="mt-6">
                    <p className="font-mono text-xs text-slate-500 uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-slate-200 transition-colors group-hover:text-emerald-300">
                      {item.value}
                    </p>
                  </div>
                </a>
              )
            })}
          </div>

          {/* Direct Email Copy / Open Mail Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/40 px-6 py-4">
            <p className="text-sm text-slate-400">
              Email address:{' '}
              <button
                type="button"
                onClick={handleCopy}
                className="cursor-pointer font-mono text-slate-200 underline decoration-emerald-500/40 underline-offset-4 transition-colors hover:text-emerald-300 hover:decoration-emerald-400"
              >
                {PERSONAL_INFO.email}
              </button>
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                    Copy Email
                  </>
                )}
              </button>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20"
              >
                <Mail className="h-3.5 w-3.5" />
                Open Mail App
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
