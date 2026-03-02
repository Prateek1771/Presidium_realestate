interface SectionHeadingProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
  className?: string
}

export default function SectionHeading({ title, subtitle, action, className = '' }: SectionHeadingProps) {
  return (
    <div className={`flex items-end justify-between mb-8 ${className}`}>
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading text-text-primary">{title}</h2>
        {subtitle && <p className="mt-2 text-text-secondary text-sm md:text-base">{subtitle}</p>}
      </div>
      {action && <div className="hidden md:block">{action}</div>}
    </div>
  )
}
