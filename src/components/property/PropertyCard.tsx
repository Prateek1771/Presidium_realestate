import { Heart, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Property } from '../../types'
import Badge from '../ui/Badge'
import PropertySpecs from './PropertySpecs'
import { useState } from 'react'

interface PropertyCardProps {
  property: Property
  className?: string
}

function formatPrice(price: number): string {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
  return `₹${price.toLocaleString('en-IN')}`
}

export { formatPrice }

export default function PropertyCard({ property, className = '' }: PropertyCardProps) {
  const [liked, setLiked] = useState(false)

  return (
    <Link
      to={`/property/${property.id}`}
      className={`block bg-bg-card rounded-xl border border-border-subtle overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 ${className}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {property.status === 'ready-to-move' && <Badge variant="success">Ready to Move</Badge>}
          {property.status === 'under-construction' && <Badge variant="accent">Under Construction</Badge>}
          {property.status === 'new-launch' && <Badge variant="accent">New Launch</Badge>}
        </div>
        <button
          onClick={(e) => { e.preventDefault(); setLiked(!liked) }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-bg-primary/60 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-bg-primary/80 cursor-pointer"
          aria-label="Save property"
        >
          <Heart size={16} className={liked ? 'fill-red-500 text-red-500' : 'text-white'} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-semibold font-heading text-text-primary line-clamp-1">{property.title}</h3>
        </div>
        <p className="text-xl font-bold text-accent mb-2">{formatPrice(property.price)}</p>
        <div className="flex items-center gap-1.5 text-text-secondary mb-3">
          <MapPin size={14} className="shrink-0" />
          <span className="text-sm line-clamp-1">{property.locality}, {property.city}</span>
        </div>
        <PropertySpecs bedrooms={property.bedrooms} bathrooms={property.bathrooms} area={property.area} />
      </div>
    </Link>
  )
}
