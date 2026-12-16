import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'

function formatColomboTime() {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Colombo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date())
}

export default function LiveColomboBadge() {
  const [time, setTime] = useState(formatColomboTime)

  useEffect(() => {
    setTime(formatColomboTime())

    // Align cleanly to the start of the next minute, then tick every 60s
    let intervalId = null
    const now = new Date()
    const msUntilNextMinute =
      (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50

    const timeoutId = setTimeout(() => {
      setTime(formatColomboTime())
      intervalId = setInterval(() => {
        setTime(formatColomboTime())
      }, 60_000)
    }, msUntilNextMinute)

    return () => {
      clearTimeout(timeoutId)
      if (intervalId !== null) {
        clearInterval(intervalId)
      }
    }
  }, [])

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-[#2A2125] bg-[#181416] px-4 py-2 text-xs text-[#D4D4D8]">
      {/* Live Colombo Clock */}
      <span className="inline-flex items-center gap-1.5 font-mono text-[#A1A1AA]">
        <Clock className="h-3.5 w-3.5 text-[#FB7185]" />
        <span>Colombo, Sri Lanka</span>
        <span className="text-[#3F2E35]" aria-hidden="true">
          &bull;
        </span>
        <span className="tabular-nums text-[#F4F4F5]">{time}</span>
      </span>

      <span className="hidden h-3.5 w-px bg-[#2A2125] sm:inline-block" aria-hidden="true" />

      {/* Pulsing Availability Status */}
      <span className="inline-flex items-center gap-2 font-medium text-[#FECDD3]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E11D48] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E11D48]" />
        </span>
        Available for Internships
      </span>
    </div>
  )
}
