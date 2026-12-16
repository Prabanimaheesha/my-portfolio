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
              className="torch-card group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#2A2125] bg-[#181416] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E11D48]/55 hover:bg-[#1E181B] hover:shadow-[0_0_26px_-4px_rgba(225,29,72,0.22)]"
            >
              <div className="flex w-full items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E11D48]/25 bg-[#881337]/30 text-[#FB7185] transition-colors group-hover:border-[#E11D48]/60 group-hover:bg-[#881337]/50">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-[#2A2125] bg-[#0F0D0E]/90 px-2 py-1 font-mono text-[11px] text-[#A1A1AA] transition-colors group-hover:border-[#E11D48]/50 group-hover:text-[#FFE4E6]">
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#FB7185]" />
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
                <p className="font-mono text-xs text-[#A1A1AA]/80 uppercase">
                  Email (Click to Copy)
                </p>
                <p className="mt-1 truncate text-sm font-medium text-[#F4F4F5] transition-colors group-hover:text-[#FFE4E6]">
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
                  className="torch-card group flex flex-col justify-between rounded-2xl border border-[#2A2125] bg-[#181416] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E11D48]/55 hover:bg-[#1E181B] hover:shadow-[0_0_26px_-4px_rgba(225,29,72,0.22)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E11D48]/25 bg-[#881337]/30 text-[#FB7185] transition-colors group-hover:border-[#E11D48]/60 group-hover:bg-[#881337]/50">
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]/70 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FB7185]" />
                  </div>

                  <div className="mt-6">
                    <p className="font-mono text-xs text-[#A1A1AA]/80 uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-[#F4F4F5] transition-colors group-hover:text-[#FFE4E6]">
                      {item.value}
                    </p>
                  </div>
                </a>
              )
            })}
          </div>

          {/* Direct Email Copy / Open Mail Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#2A2125] bg-[#181416]/80 px-6 py-4">
            <p className="text-sm text-[#A1A1AA]">
              Email address:{' '}
              <button
                type="button"
                onClick={handleCopy}
                className="cursor-pointer font-mono text-[#F4F4F5] underline decoration-[#E11D48]/50 underline-offset-4 transition-colors hover:text-[#FFE4E6] hover:decoration-[#E11D48]"
              >
                {PERSONAL_INFO.email}
              </button>
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#2A2125] bg-[#0F0D0E] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#E11D48]/55 hover:text-[#FFE4E6]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FB7185]" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#A1A1AA]" />
                    Copy Email
                  </>
                )}
              </button>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E11D48]/40 bg-[#881337]/35 px-3.5 py-2 text-xs font-medium text-[#FFE4E6] transition-colors hover:border-[#E11D48] hover:bg-[#881337]/60"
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
