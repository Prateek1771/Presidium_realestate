interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'success' | 'accent' | 'outline'
  className?: string
}

const variantClasses = {
  default: 'bg-bg-card text-text-secondary',
  success: 'bg-success/15 text-success',
  accent: 'bg-accent/15 text-accent',
  outline: 'border border-border-subtle text-text-secondary',
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
