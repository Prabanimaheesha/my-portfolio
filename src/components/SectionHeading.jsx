export default function SectionHeading({ index, title, subtitle }) {
  return (
    <div className="mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-wider text-emerald-400 uppercase">
          {index}
        </span>
        <span className="h-px w-8 bg-emerald-500/40" aria-hidden="true" />
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  )
}
