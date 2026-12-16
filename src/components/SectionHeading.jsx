export default function SectionHeading({ index, title, subtitle }) {
  return (
    <div className="mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-wider text-[#FB7185] uppercase">
          {index}
        </span>
        <span className="h-px w-8 bg-[#E11D48]/50" aria-hidden="true" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
          {subtitle}
        </p>
      )}
    </div>
  )
}
