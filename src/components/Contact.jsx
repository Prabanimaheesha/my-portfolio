import { useState } from 'react'
import { Mail, Linkedin, Github, Copy, Check, ArrowUpRight } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  }

  const contactItems = [
    {
      label: 'Email',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: PERSONAL_INFO.linkedinHandle,
      href: PERSONAL_INFO.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: PERSONAL_INFO.githubHandle,
      href: PERSONAL_INFO.githubUrl,
      icon: Github,
      external: true,
    },
  ]

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="05 / Contact"
          title="Get In Touch"
          subtitle="Interested in collaborating, discussing a role, or just saying hello? Reach out via any of the channels below."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {contactItems.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-slate-900/80"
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

        {/* Direct Email Copy Convenience Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/40 px-6 py-4">
          <p className="text-sm text-slate-400">
            Prefer to copy my email address directly?{' '}
            <span className="font-mono text-slate-200">{PERSONAL_INFO.email}</span>
          </p>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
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
        </div>
      </div>
    </section>
  )
}
