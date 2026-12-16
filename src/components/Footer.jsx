import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolio'
import LiveColomboBadge from './LiveColomboBadge'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-[#2A2125] bg-[#0F0D0E]/95">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-9">
        {/* Live Sri Lanka Clock & Internship Availability Badge */}
        <LiveColomboBadge />

        {/* Bottom Copyright & Social Row */}
        <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-[#2A2125]/70 pt-6 sm:flex-row">
          <p className="text-sm text-[#A1A1AA]">
            &copy; {year} {PERSONAL_INFO.name}. Built with React &amp; Tailwind CSS.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[#A1A1AA] transition-colors hover:text-[#FB7185]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-[#A1A1AA] transition-colors hover:text-[#FB7185]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="text-[#A1A1AA] transition-colors hover:text-[#FB7185]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2A2125] bg-[#181416] text-[#A1A1AA] transition-colors hover:border-[#E11D48]/50 hover:text-[#FB7185]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
