import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Search,
  User,
  Code2,
  FolderGit2,
  Award,
  Mail,
  Download,
  Copy,
  Github,
  Linkedin,
  CornerDownLeft,
  X,
} from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolio'

export default function CommandPalette({ open, onClose, onCopyEmail }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const commands = useMemo(
    () => [
      // Navigation
      {
        id: 'nav-about',
        group: 'Navigation',
        label: ' About-me',
        hint: '#about',
        keywords: 'about bio education university background',
        icon: User,
        action: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Skills & Tech Stack',
        hint: '#skills',
        keywords: 'skills tech stack languages tools python react qa',
        icon: Code2,
        action: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Featured Projects',
        hint: '#projects',
        keywords: 'projects portfolio limata safestay fraudx ml machine learning work',
        icon: FolderGit2,
        action: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-certifications',
        group: 'Navigation',
        label: 'Certifications',
        hint: '#certifications',
        keywords: 'certifications credentials aws meta google',
        icon: Award,
        action: () => {
          document
            .getElementById('certifications')
            ?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Get in Touch',
        hint: '#contact',
        keywords: 'contact reach out email message',
        icon: Mail,
        action: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      // Actions
      {
        id: 'action-cv',
        group: 'Actions',
        label: 'Download CV',
        hint: 'PDF',
        keywords: 'cv resume pdf download',
        icon: Download,
        action: () => {
          const link = document.createElement('a')
          link.href = PERSONAL_INFO.cvUrl
          link.download = PERSONAL_INFO.cvFileName
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: 'Copy Email',
        hint: PERSONAL_INFO.email,
        keywords: 'copy email address clipboard mail',
        icon: Copy,
        action: () => {
          onCopyEmail?.()
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        label: 'Open GitHub',
        hint: 'External',
        keywords: 'github code repos repositories',
        icon: Github,
        action: () => {
          window.open(PERSONAL_INFO.githubUrl, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn',
        hint: 'External',
        keywords: 'linkedin profile network connect',
        icon: Linkedin,
        action: () => {
          window.open(PERSONAL_INFO.linkedinUrl, '_blank', 'noopener,noreferrer')
        },
      },
    ],
    [onCopyEmail]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q)
    )
  }, [commands, query])

  const grouped = useMemo(() => {
    const groups = []
    const order = ['Navigation', 'Actions']
    let flatIndex = 0

    for (const groupName of order) {
      const items = filtered
        .filter((cmd) => cmd.group === groupName)
        .map((cmd) => ({ ...cmd, flatIndex: flatIndex++ }))
      if (items.length > 0) {
        groups.push({ name: groupName, items })
      }
    }
    return groups
  }, [filtered])

  // Reset search & lock scroll when opened
  useEffect(() => {
    if (!open) return

    setQuery('')
    setActiveIndex(0)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus()
    }, 10)

    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  // Keep activeIndex in bounds when filtering
  useEffect(() => {
    if (activeIndex >= filtered.length) {
      setActiveIndex(0)
    }
  }, [filtered.length, activeIndex])

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (filtered.length === 0) return

      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActiveIndex((prev) => (prev + 1) % filtered.length)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
      } else if (event.key === 'Enter') {
        event.preventDefault()
        const selected = filtered[activeIndex]
        if (selected) {
          onClose()
          selected.action()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, filtered, activeIndex, onClose])

  // Scroll active item into view on keyboard navigation
  useEffect(() => {
    if (!open || !listRef.current) return
    const activeEl = listRef.current.querySelector(
      `[data-cmd-index="${activeIndex}"]`
    )
    activeEl?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, open])

  if (!open) return null

  const executeCommand = (cmd) => {
    onClose()
    cmd.action()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-start justify-center bg-[#0F0D0E]/75 px-4 pt-[12vh] backdrop-blur-md sm:pt-[15vh]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E11D48]/35 bg-[#181416]/95 shadow-2xl shadow-[#881337]/40 backdrop-blur-md"
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#2A2125] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#FB7185]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Type a command or jump to a section..."
            className="w-full bg-transparent text-sm text-[#F4F4F5] placeholder-[#A1A1AA]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#2A2125] bg-[#0F0D0E] text-[#A1A1AA] transition-colors hover:border-[#E11D48]/50 hover:text-[#F4F4F5]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Command List */}
        <div
          ref={listRef}
          className="max-h-[55vh] overflow-y-auto px-2 py-2.5"
          role="listbox"
        >
          {grouped.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#A1A1AA]">
              No matching commands found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.name} className="mb-2 last:mb-0">
                <p className="px-3 pb-1.5 pt-1 font-mono text-[11px] font-medium tracking-wider text-[#A1A1AA]/75 uppercase">
                  {group.name}
                </p>
                <div className="space-y-0.5">
                  {group.items.map((cmd) => {
                    const Icon = cmd.icon
                    const isActive = cmd.flatIndex === activeIndex

                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        data-cmd-index={cmd.flatIndex}
                        onMouseEnter={() => setActiveIndex(cmd.flatIndex)}
                        onClick={() => executeCommand(cmd)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${isActive
                          ? 'border border-[#E11D48]/40 bg-[#881337]/35 text-[#F4F4F5]'
                          : 'border border-transparent text-[#D4D4D8] hover:bg-[#211B1E]'
                          }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-lg border ${isActive
                              ? 'border-[#E11D48]/50 bg-[#881337]/50 text-[#FFE4E6]'
                              : 'border-[#2A2125] bg-[#0F0D0E] text-[#FB7185]'
                              }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-medium">{cmd.label}</span>
                        </span>

                        <span className="flex items-center gap-2">
                          <span className="hidden font-mono text-[11px] text-[#A1A1AA]/80 sm:inline">
                            {cmd.hint}
                          </span>
                          {isActive && (
                            <CornerDownLeft className="h-3.5 w-3.5 text-[#FB7185]" />
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Keyboard Hints Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2A2125] bg-[#0F0D0E]/70 px-4 py-2.5 text-[11px] text-[#A1A1AA]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[#2A2125] bg-[#181416] px-1.5 py-0.5 font-mono text-[10px] text-[#D4D4D8]">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[#2A2125] bg-[#181416] px-1.5 py-0.5 font-mono text-[10px] text-[#D4D4D8]">
                ↵
              </kbd>
              Select
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded border border-[#2A2125] bg-[#181416] px-1.5 py-0.5 font-mono text-[10px] text-[#D4D4D8]">
              ESC
            </kbd>
            Close
          </span>
        </div>
      </div>
    </div>
  )
}
