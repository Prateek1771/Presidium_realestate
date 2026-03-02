import { BedDouble, Bath, Maximize2 } from 'lucide-react'

interface PropertySpecsProps {
  bedrooms: number
  bathrooms: number
  area: number
  className?: string
  size?: 'sm' | 'md'
}

export default function PropertySpecs({ bedrooms, bathrooms, area, className = '', size = 'sm' }: PropertySpecsProps) {
  const iconSize = size === 'sm' ? 14 : 16
  const textClass = size === 'sm' ? 'text-xs' : 'text-sm'

  return (
    <div className={`flex items-center gap-4 text-text-secondary ${className}`}>
      <div className="flex items-center gap-1.5">
        <BedDouble size={iconSize} />
        <span className={textClass}>{bedrooms} Beds</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Bath size={iconSize} />
        <span className={textClass}>{bathrooms} Baths</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Maximize2 size={iconSize} />
        <span className={textClass}>{area.toLocaleString('en-IN')} sq.ft</span>
      </div>
    </div>
  )
}
