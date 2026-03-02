import { Heart, MapPin, Bookmark } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Property } from '../../types'
import Badge from '../ui/Badge'
import PropertySpecs from './PropertySpecs'
import Button from '../ui/Button'
import { formatPrice } from './PropertyCard'
import { useState } from 'react'

interface PropertyCardListProps {
  property: Property
  className?: string
}

export default function PropertyCardList({ property, className = '' }: PropertyCardListProps) {
  const [saved, setSaved] = useState(false)

  return (
    <div className={`bg-bg-card rounded-xl border border-border-subtle overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 ${className}`}>
      {/* Multi-thumbnail strip */}
      <div className="grid grid-cols-4 gap-0.5 h-44 md:h-52">
        {property.thumbnails.slice(0, 4).map((thumb, i) => (
          <div key={i} className="relative overflow-hidden">
            <img
              src={thumb}
              alt={`${property.title} ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              loading="lazy"
            />
            {i === 3 && property.images.length > 4 && (
              <div className="absolute inset-0 bg-bg-primary/60 flex items-center justify-center">
                <span className="text-sm font-medium text-text-primary">+{property.images.length - 4}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="p-4 md:p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              {property.isVerified && <Badge variant="success">Verified</Badge>}
              {property.isRERA && <Badge variant="accent">RERA</Badge>}
              {property.status === 'ready-to-move' && <Badge variant="default">Ready to Move</Badge>}
            </div>
            <h3 className="text-lg font-semibold font-heading text-text-primary line-clamp-1 mt-2">{property.title}</h3>
          </div>
          <button
            onClick={() => setSaved(!saved)}
            className="p-2 rounded-lg hover:bg-bg-secondary transition-colors cursor-pointer shrink-0"
            aria-label="Save property"
          >
            <Bookmark size={18} className={saved ? 'fill-accent text-accent' : 'text-text-muted'} />
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-text-secondary mb-3">
          <MapPin size={14} className="shrink-0" />
          <span className="text-sm line-clamp-1">{property.address}, {property.locality}, {property.city}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-xl font-bold text-accent">{formatPrice(property.price)}</p>
          <span className="text-xs text-text-muted">₹{property.pricePerSqFt.toLocaleString('en-IN')}/sq.ft</span>
        </div>

        <PropertySpecs bedrooms={property.bedrooms} bathrooms={property.bathrooms} area={property.area} />

        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border-subtle">
          <span className="text-xs text-text-muted">{property.builder}</span>
          <div className="flex-1" />
          <Link to={`/property/${property.id}`}>
            <Button size="sm">View Details</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
