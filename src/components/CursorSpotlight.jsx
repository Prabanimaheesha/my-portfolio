import { useEffect, useRef, useState } from 'react'

export default function CursorSpotlight() {
  const [enabled, setEnabled] = useState(false)
  const overlayRef = useRef(null)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (!isFinePointer || prefersReducedMotion) {
      return
    }

    setEnabled(true)

    let rafId = null
    let targetX = -1000
    let targetY = -1000
    let hasMoved = false

    const applyPosition = () => {
      if (overlayRef.current) {
        overlayRef.current.style.setProperty('--spot-x', `${targetX}px`)
        overlayRef.current.style.setProperty('--spot-y', `${targetY}px`)
        if (hasMoved) {
          overlayRef.current.style.opacity = '1'
        }
      }
      rafId = null
    }

    const handleMouseMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      hasMoved = true
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyPosition)
      }
    }

    const handleMouseLeave = () => {
      if (overlayRef.current) {
        overlayRef.current.style.opacity = '0'
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-0 transition-opacity duration-500"
      style={{
        background:
          'radial-gradient(560px circle at var(--spot-x, -1000px) var(--spot-y, -1000px), rgba(225, 29, 72, 0.075), rgba(136, 19, 55, 0.045) 42%, transparent 72%)',
      }}
    />
  )
}
