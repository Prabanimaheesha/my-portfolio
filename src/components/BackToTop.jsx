import { ArrowUp } from 'lucide-react'

export default function BackToTop({ visible }) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E11D48]/55 bg-[#881337]/90 text-[#F4F4F5] shadow-lg shadow-[#881337]/40 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#FB7185]/70 hover:bg-[#E11D48] hover:shadow-[0_0_20px_-2px_rgba(225,29,72,0.5)] focus:outline-none focus:ring-2 focus:ring-[#E11D48] focus:ring-offset-2 focus:ring-offset-[#0F0D0E] ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  )
}
