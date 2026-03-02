import { Phone, MessageCircle, Home, RotateCcw } from 'lucide-react'
import { Property } from '../../types'
import StarRating from '../ui/StarRating'

interface BuilderInfoProps {
  property: Property
}

export default function BuilderInfo({ property }: BuilderInfoProps) {
  const builderInitial = property.builder.charAt(0).toUpperCase()

  // Generate a deterministic accent colour for the avatar based on builder name length
  const avatarColors = [
    'bg-blue-600',
    'bg-purple-600',
    'bg-emerald-600',
    'bg-orange-600',
    'bg-rose-600',
    'bg-cyan-600',
  ]
  const colorIndex = property.builder.length % avatarColors.length
  const avatarColor = avatarColors[colorIndex]

  return (
    <div className="sticky top-24 bg-bg-card border border-border-subtle rounded-2xl p-6 space-y-5 shadow-lg shadow-black/20">
      {/* Builder identity */}
      <div className="flex items-center gap-4">
        <div
          className={`w-14 h-14 rounded-xl ${avatarColor} flex items-center justify-center shrink-0 shadow-md`}
        >
          <span className="text-white text-xl font-bold font-heading">{builderInitial}</span>
        </div>
        <div className="min-w-0">
          <p className="text-xs text-text-muted uppercase tracking-wide mb-0.5">Developer</p>
          <h3 className="text-base font-semibold font-heading text-text-primary leading-tight">
            {property.builder}
          </h3>
          {property.isVerified && (
            <p className="text-xs text-success mt-0.5">Verified Developer</p>
          )}
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center justify-between py-3 border-y border-border-subtle">
        <StarRating rating={4.5} size={18} showValue />
        <div className="flex items-center gap-1.5 text-text-secondary">
          <Home size={14} />
          <span className="text-sm font-medium text-text-primary">{property.floorPlans.length + 42}</span>
          <span className="text-xs text-text-muted">Properties</span>
        </div>
      </div>

      {/* Primary contact button */}
      <button className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 px-4 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2">
        <Phone size={16} />
        Contact Developer
      </button>

      {/* Secondary icon buttons */}
      <div className="grid grid-cols-2 gap-3">
        <a
          href="tel:+911800123456"
          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent/40 hover:bg-bg-secondary transition-all text-sm"
        >
          <Phone size={15} />
          Call
        </a>
        <a
          href="https://wa.me/911800123456"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-border-subtle text-text-secondary hover:text-text-primary hover:border-success/40 hover:bg-bg-secondary transition-all text-sm"
        >
          <MessageCircle size={15} />
          WhatsApp
        </a>
      </div>

      {/* Request callback */}
      <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent/40 hover:bg-bg-secondary transition-all text-sm cursor-pointer">
        <RotateCcw size={15} />
        Request Callback
      </button>

      {/* Disclaimer */}
      <p className="text-xs text-text-muted text-center leading-relaxed">
        By contacting, you agree to our{' '}
        <span className="text-accent cursor-pointer hover:underline">Terms of Service</span>.
      </p>
    </div>
  )
}
