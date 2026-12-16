import { useCallback, useEffect, useRef, useState } from 'react'
import { PERSONAL_INFO } from './data/portfolio'
import CursorSpotlight from './components/CursorSpotlight'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Toast from './components/Toast'
import CommandPalette from './components/CommandPalette'

export default function App() {
  const [toastVisible, setToastVisible] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const toastTimerRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleCopyEmail = useCallback(async () => {
    const email = PERSONAL_INFO.email

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = email
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
    } catch {
      // Fallback if clipboard permissions are blocked
    }

    setToastVisible(true)
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false)
    }, 2800)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-[#0F0D0E] text-[#F4F4F5]">
      <CursorSpotlight />
      <ScrollProgress />
      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
      <main className="relative z-10">
        <Hero onCopyEmail={handleCopyEmail} />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact onCopyEmail={handleCopyEmail} />
      </main>
      <Footer />
      <BackToTop visible={showBackToTop} />
      <Toast
        message="Email copied to clipboard!"
        visible={toastVisible}
        raised={showBackToTop}
      />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  )
}
