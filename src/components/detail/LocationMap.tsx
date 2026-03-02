import { MapPin, Train, Building2, GraduationCap, ShoppingBag, Navigation } from 'lucide-react'

interface LocationMapProps {
  latitude: number
  longitude: number
  locality: string
}

interface NearbyLandmark {
  name: string
  distance: string
  icon: React.ReactNode
  category: string
}

const nearbyLandmarks: NearbyLandmark[] = [
  {
    name: 'Metro Station',
    distance: '1.2 km',
    icon: <Train size={16} className="text-accent" />,
    category: 'Transit',
  },
  {
    name: 'Government Hospital',
    distance: '2.5 km',
    icon: <Building2 size={16} className="text-success" />,
    category: 'Healthcare',
  },
  {
    name: 'International School',
    distance: '0.8 km',
    icon: <GraduationCap size={16} className="text-yellow-400" />,
    category: 'Education',
  },
  {
    name: 'Shopping Mall',
    distance: '1.5 km',
    icon: <ShoppingBag size={16} className="text-purple-400" />,
    category: 'Retail',
  },
]

export default function LocationMap({ latitude, longitude, locality }: LocationMapProps) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`

  return (
    <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden">
      {/* Heading */}
      <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
        <h2 className="text-lg font-semibold font-heading text-text-primary flex items-center gap-2">
          <MapPin size={18} className="text-accent" />
          Location & Nearby
        </h2>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-accent hover:text-accent-hover transition-colors"
        >
          <Navigation size={13} />
          Open in Maps
        </a>
      </div>

      {/* Map placeholder */}
      <div className="relative w-full h-64 bg-bg-secondary overflow-hidden">
        {/* Grid pattern to simulate a map */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        {/* Road lines */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/3 left-0 right-0 h-0.5 bg-text-muted" />
          <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-text-muted" />
          <div className="absolute left-1/4 top-0 bottom-0 w-0.5 bg-text-muted" />
          <div className="absolute left-3/4 top-0 bottom-0 w-0.5 bg-text-muted" />
        </div>

        {/* Center pin */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center animate-ping absolute inset-0" />
            <div className="w-12 h-12 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center relative">
              <MapPin size={22} className="text-accent fill-accent/30" />
            </div>
          </div>
          <div className="bg-bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-xl border border-border-subtle text-center">
            <p className="text-sm font-medium text-text-primary">{locality}</p>
            <p className="text-xs text-text-muted mt-0.5">
              {latitude.toFixed(4)}° N, {longitude.toFixed(4)}° E
            </p>
          </div>
        </div>
      </div>

      {/* Nearby landmarks */}
      <div className="p-6">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">
          Nearby Landmarks
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {nearbyLandmarks.map((landmark) => (
            <div
              key={landmark.name}
              className="flex items-center gap-3 p-3 rounded-xl bg-bg-secondary border border-border-subtle hover:border-accent/20 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-bg-primary flex items-center justify-center shrink-0">
                {landmark.icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm text-text-primary font-medium truncate">{landmark.name}</p>
                <p className="text-xs text-text-muted">{landmark.category}</p>
              </div>
              <span className="ml-auto shrink-0 text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-lg">
                {landmark.distance}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
