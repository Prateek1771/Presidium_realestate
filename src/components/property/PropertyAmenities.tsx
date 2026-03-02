import {
  Shield,
  Waves,
  Dumbbell,
  Car,
  Wifi,
  Trees,
  Baby,
  Zap,
  Camera,
  Monitor,
  Lock,
  Flame,
  Building2,
  CircleDot,
  Gamepad2,
  BatteryCharging,
  Droplets,
  LayoutDashboard,
  Sun,
  LucideIcon,
} from 'lucide-react'
import { amenities } from '../../data/amenities'
import { AmenityCategory } from '../../types'

interface PropertyAmenitiesProps {
  amenityIds: string[]
}

// Map icon string names from amenities data to lucide-react components
const iconMap: Record<string, LucideIcon> = {
  Shield,
  Camera,
  Monitor,
  Lock,
  Flame,
  Waves,
  Dumbbell,
  Building2,
  Trees,
  Baby,
  CircleDot,
  Zap,
  Gamepad2,
  Wifi,
  Car,
  BatteryCharging,
  Droplets,
  LayoutDashboard,
  Sun,
}

const categoryLabels: Record<AmenityCategory, string> = {
  security: 'Security',
  wellness: 'Wellness & Recreation',
  sports: 'Sports',
  convenience: 'Convenience',
  kids: 'Kids',
  green: 'Green Features',
  parking: 'Parking',
  utilities: 'Utilities & Connectivity',
}

const categoryOrder: AmenityCategory[] = [
  'security',
  'wellness',
  'sports',
  'kids',
  'convenience',
  'green',
  'parking',
  'utilities',
]

export default function PropertyAmenities({ amenityIds }: PropertyAmenitiesProps) {
  const matched = amenities.filter((a) => amenityIds.includes(a.id))

  if (matched.length === 0) {
    return (
      <div className="bg-bg-card border border-border-subtle rounded-2xl p-6">
        <h2 className="text-lg font-semibold font-heading text-text-primary mb-4">Amenities</h2>
        <p className="text-text-muted text-sm">No amenities listed for this property.</p>
      </div>
    )
  }

  // Group by category, preserving order
  const grouped = categoryOrder.reduce<Record<AmenityCategory, typeof matched>>(
    (acc, cat) => {
      const items = matched.filter((a) => a.category === cat)
      if (items.length > 0) acc[cat] = items
      return acc
    },
    {} as Record<AmenityCategory, typeof matched>
  )

  return (
    <div className="bg-bg-card border border-border-subtle rounded-2xl p-6 space-y-6">
      <h2 className="text-lg font-semibold font-heading text-text-primary">
        Amenities{' '}
        <span className="text-text-muted font-normal text-sm">({matched.length})</span>
      </h2>

      {(Object.entries(grouped) as [AmenityCategory, typeof matched][]).map(
        ([category, items]) => {
          return (
            <div key={category}>
              <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">
                {categoryLabels[category]}
              </p>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {items.map((amenity) => {
                  const IconComponent = iconMap[amenity.icon]
                  return (
                    <div
                      key={amenity.id}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-bg-secondary border border-border-subtle hover:border-accent/30 transition-colors text-center"
                    >
                      <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        {IconComponent ? (
                          <IconComponent size={18} className="text-accent" />
                        ) : (
                          <Shield size={18} className="text-accent" />
                        )}
                      </div>
                      <span className="text-xs text-text-secondary leading-tight">{amenity.name}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        }
      )}
    </div>
  )
}
