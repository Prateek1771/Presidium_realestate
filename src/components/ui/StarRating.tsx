import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: number
  showValue?: boolean
  className?: string
}

export default function StarRating({ rating, maxRating = 5, size = 16, showValue = true, className = '' }: StarRatingProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {Array.from({ length: maxRating }, (_, i) => {
        const fillPercent = Math.min(1, Math.max(0, rating - i))
        return (
          <span key={i} className="relative">
            <Star size={size} className="text-text-muted" />
            {fillPercent > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent * 100}%` }}
              >
                <Star size={size} className="text-yellow-400 fill-yellow-400" />
              </span>
            )}
          </span>
        )
      })}
      {showValue && <span className="ml-1 text-sm text-text-secondary">{rating.toFixed(1)}</span>}
    </div>
  )
}
