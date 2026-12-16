import { useEffect, useState } from 'react'

export default function CursorSpotlight() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (!isFinePointer || prefersReducedMotion) {
      return
    }

    setEnabled(true)

    const root = document.documentElement
    let rafId = null
    let pointerX = -1000
    let pointerY = -1000
    let isActive = false

    const updateTorch = () => {
      root.style.setProperty('--mouse-x', `${pointerX}px`)
      root.style.setProperty('--mouse-y', `${pointerY}px`)
      root.style.setProperty('--torch-opacity', isActive ? '1' : '0')

      const cards = document.querySelectorAll('.torch-card')
      for (let i = 0; i < cards.length; i += 1) {
        const card = cards[i]
        const rect = card.getBoundingClientRect()
        card.style.setProperty('--card-x', `${pointerX - rect.left}px`)
        card.style.setProperty('--card-y', `${pointerY - rect.top}px`)
      }

      rafId = null
    }

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateTorch)
      }
    }

    const handleMouseMove = (event) => {
      pointerX = event.clientX
      pointerY = event.clientY
      isActive = true
      scheduleUpdate()
    }

    const handleScroll = () => {
      if (isActive) {
        scheduleUpdate()
      }
    }

    const handleMouseLeave = () => {
      isActive = false
      scheduleUpdate()
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
      root.style.removeProperty('--mouse-x')
      root.style.removeProperty('--mouse-y')
      root.style.removeProperty('--torch-opacity')
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      {/* Torch-revealed subtle architectural grid across the dark canvas */}
      <div
        aria-hidden="true"
        className="torch-grid-layer pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{ opacity: 'var(--torch-opacity, 0)' }}
      />

      {/* Two-layer realistic torch / flashlight beam */}
      <div
        aria-hidden="true"
        className="torch-beam-layer pointer-events-none fixed inset-0 z-30 mix-blend-screen transition-opacity duration-500"
        style={{ opacity: 'var(--torch-opacity, 0)' }}
      />
    </>
  )
}
