import { useState, useEffect } from 'react'
import { Menu, X, Terminal, Search } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio'

export default function Navbar({ onOpenCommandPalette }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isMac, setIsMac] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handleScroll, { passive: true })

    if (typeof navigator !== 'undefined') {
      const platform = navigator.userAgentData?.platform || navigator.platform || ''
      setIsMac(/mac|iphone|ipad|ipod/i.test(platform))
    }

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#2A2125] bg-[#0F0D0E]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-[#0F0D0E]/65 backdrop-blur-sm'
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Primary navigation"
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="group flex items-center gap-2.5 text-[#F4F4F5] transition-colors hover:text-[#FB7185]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E11D48]/35 bg-[#881337]/30 text-[#FB7185] transition-colors group-hover:border-[#E11D48]/70 group-hover:bg-[#881337]/50">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-[#181416] hover:text-[#F4F4F5]"
            >
              {link.label}
            </a>
          ))}

          {/* Quick Command Palette Trigger Pill */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            title="Quick Menu (Ctrl+K / ⌘K)"
            className="ml-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#2A2125] bg-[#181416] px-3 py-1.5 font-mono text-xs text-[#A1A1AA] transition-all hover:border-[#E11D48]/55 hover:bg-[#211B1E] hover:text-[#FFE4E6]"
          >
            <Search className="h-3.5 w-3.5 text-[#FB7185]" />
            <span>{isMac ? '⌘K' : 'Ctrl K'}</span>
          </button>

          <a
            href="#contact"
            className="ml-2 rounded-lg border border-[#E11D48]/45 bg-[#881337]/35 px-4 py-2 text-sm font-medium text-[#FFE4E6] transition-all hover:border-[#E11D48] hover:bg-[#881337]/60 hover:text-white"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="inline-flex items-center justify-center rounded-lg border border-[#2A2125] bg-[#181416] p-2 text-[#D4D4D8] transition-colors hover:border-[#E11D48]/50 hover:text-[#FB7185]"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#2A2125] bg-[#181416] p-2 text-[#D4D4D8] transition-colors hover:border-[#E11D48]/50 hover:text-[#F4F4F5]"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[#2A2125] bg-[#0F0D0E]/95 px-6 pb-6 pt-3 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#D4D4D8] transition-colors hover:bg-[#181416] hover:text-[#FB7185]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
