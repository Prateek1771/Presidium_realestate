import { useState } from 'react'
import { MapPin, Search } from 'lucide-react'
import { PropertyType } from '../../types'

const PROPERTY_TYPES: { value: PropertyType | ''; label: string }[] = [
  { value: '', label: 'All Types' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'villa', label: 'Villa' },
  { value: 'independent-house', label: 'Independent House' },
  { value: 'plot', label: 'Plot' },
  { value: 'commercial-office', label: 'Commercial Office' },
  { value: 'commercial-shop', label: 'Commercial Shop' },
  { value: 'penthouse', label: 'Penthouse' },
  { value: 'studio', label: 'Studio' },
  { value: 'builder-floor', label: 'Builder Floor' },
]

export default function SearchBar() {
  const [mode, setMode] = useState<'buy' | 'rent'>('buy')
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState<PropertyType | ''>('')

  return (
    /* Negative margin pulls the bar up over the hero's bottom gradient */
    <div className="-mt-16 relative z-20 px-4 md:px-8 max-w-5xl mx-auto">
      <div className="bg-bg-secondary border border-border-subtle rounded-2xl shadow-2xl shadow-black/40 p-2 md:p-3">
        {/* Buy / Rent toggle */}
        <div className="flex gap-1 mb-3 px-1 pt-1">
          {(['buy', 'rent'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setMode(tab)}
              className={`px-5 py-1.5 rounded-lg text-sm font-medium transition-all capitalize cursor-pointer ${
                mode === tab
                  ? 'bg-accent text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-card'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Fields row */}
        <div className="flex flex-col md:flex-row gap-2">
          {/* Location input */}
          <div className="flex-1 flex items-center gap-2 bg-bg-card border border-border-subtle rounded-xl px-4 py-3 focus-within:border-accent/50 transition-colors">
            <MapPin size={18} className="text-text-muted shrink-0" />
            <input
              type="text"
              placeholder="Search by city, locality or landmark…"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent text-text-primary placeholder:text-text-muted text-sm outline-none"
            />
          </div>

          {/* Property Type select */}
          <div className="md:w-52 flex items-center bg-bg-card border border-border-subtle rounded-xl px-4 py-3 focus-within:border-accent/50 transition-colors">
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value as PropertyType | '')}
              className="w-full bg-transparent text-sm outline-none cursor-pointer text-text-primary appearance-none"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t.value} value={t.value} className="bg-bg-secondary text-text-primary">
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          {/* Search button */}
          <button className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold text-sm rounded-xl px-7 py-3 transition-colors cursor-pointer shrink-0">
            <Search size={18} />
            <span>Search</span>
          </button>
        </div>
      </div>
    </div>
  )
}
