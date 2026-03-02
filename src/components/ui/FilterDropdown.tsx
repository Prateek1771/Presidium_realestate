import { ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

interface FilterDropdownProps {
  label: string
  options: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export default function FilterDropdown({ label, options, value, onChange, className = '' }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const selectedLabel = options.find(o => o.value === value)?.label || label

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 bg-bg-card border border-border-subtle rounded-lg text-sm text-text-primary hover:border-accent/30 transition-colors w-full cursor-pointer"
      >
        <span className={value ? 'text-text-primary' : 'text-text-muted'}>{selectedLabel}</span>
        <ChevronDown size={16} className={`ml-auto text-text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute z-50 mt-1 w-full min-w-[180px] bg-bg-secondary border border-border-subtle rounded-lg shadow-xl overflow-hidden">
          <button
            onClick={() => { onChange(''); setIsOpen(false) }}
            className="w-full px-4 py-2.5 text-left text-sm text-text-muted hover:bg-bg-card transition-colors cursor-pointer"
          >
            {label}
          </button>
          {options.map(opt => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setIsOpen(false) }}
              className={`w-full px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                value === opt.value ? 'text-accent bg-accent/10' : 'text-text-primary hover:bg-bg-card'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
