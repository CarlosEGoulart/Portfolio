interface SectionTitleProps {
  title: string
  subtitle?: string
  className?: string
}

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <div className={className}>
      <h2 className="text-3xl md:text-4xl font-bold text-text tracking-tight">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-lg text-textSecondary">{subtitle}</p>
      )}
    </div>
  )
}
