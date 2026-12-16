import { CheckCircle2 } from 'lucide-react'

export default function Toast({ message, visible, raised = false }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed right-6 z-50 transition-all duration-300 ease-out ${
        raised ? 'bottom-20' : 'bottom-6'
      } ${visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
    >
      <div className="flex items-center gap-2.5 rounded-xl border border-[#E11D48]/50 bg-[#181416]/95 px-4 py-3 text-sm font-medium text-[#F4F4F5] shadow-xl shadow-[#881337]/35 backdrop-blur-md">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#881337]/50 text-[#FB7185]">
          <CheckCircle2 className="h-4 w-4" />
        </span>
        <span>{message}</span>
      </div>
    </div>
  )
}
