import { MapPin, CheckCircle2, ShieldCheck, Calendar } from 'lucide-react'
import { Property } from '../../types'
import Badge from '../ui/Badge'

interface PropertyHeaderProps {
  property: Property
}

function formatPrice(price: number): string {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
  return `₹${price.toLocaleString('en-IN')}`
}

function formatDate(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

function getStatusLabel(status: Property['status']): string {
  switch (status) {
    case 'ready-to-move': return 'Ready to Move'
    case 'under-construction': return 'Under Construction'
    case 'new-launch': return 'New Launch'
    case 'resale': return 'Resale'
    default: return status
  }
}

function getStatusVariant(status: Property['status']): 'success' | 'accent' | 'outline' {
  switch (status) {
    case 'ready-to-move': return 'success'
    case 'new-launch': return 'accent'
    case 'under-construction': return 'accent'
    default: return 'outline'
  }
}

export default function PropertyHeader({ property }: PropertyHeaderProps) {
  return (
    <div className="space-y-4">
      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-bold font-heading text-text-primary leading-tight">
        {property.title}
      </h1>

      {/* Address */}
      <div className="flex items-start gap-2 text-text-secondary">
        <MapPin size={18} className="shrink-0 mt-0.5 text-accent" />
        <span className="text-base">
          {property.address}, {property.locality}, {property.city}, {property.state}
        </span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3 flex-wrap">
        <span className="text-3xl md:text-4xl font-bold text-accent font-heading">
          {formatPrice(property.price)}
        </span>
        <span className="text-text-secondary text-sm">
          ₹{property.pricePerSqFt.toLocaleString('en-IN')} / sq.ft
        </span>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2">
        {property.isVerified && (
          <Badge variant="success">
            <CheckCircle2 size={12} />
            Verified
          </Badge>
        )}
        {property.isRERA && (
          <Badge variant="accent">
            <ShieldCheck size={12} />
            RERA
          </Badge>
        )}
        <Badge variant={getStatusVariant(property.status)}>
          {getStatusLabel(property.status)}
        </Badge>
        {property.badges.map((badge) => (
          <Badge key={badge} variant="outline">
            {badge}
          </Badge>
        ))}
      </div>

      {/* Builder & Posted Date */}
      <div className="flex flex-wrap items-center gap-6 pt-1 border-t border-border-subtle">
        <div>
          <p className="text-xs text-text-muted uppercase tracking-wide mb-0.5">Developer</p>
          <p className="text-sm font-medium text-text-primary">{property.builder}</p>
        </div>
        {property.isRERA && property.reraId && (
          <div>
            <p className="text-xs text-text-muted uppercase tracking-wide mb-0.5">RERA ID</p>
            <p className="text-xs font-mono text-text-secondary">{property.reraId}</p>
          </div>
        )}
        <div className="flex items-center gap-1.5 text-text-muted ml-auto">
          <Calendar size={14} />
          <span className="text-xs">Posted {formatDate(property.postedDate)}</span>
        </div>
      </div>
    </div>
  )
}
