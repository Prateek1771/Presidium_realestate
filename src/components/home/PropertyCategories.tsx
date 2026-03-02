import { Building2, Home, House, Building, LandPlot } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading'
import { PropertyType } from '../../types'

interface Category {
  id: string
  name: string
  type: PropertyType
  count: number
  Icon: React.ComponentType<{ size?: number; className?: string }>
}

const CATEGORIES: Category[] = [
  {
    id: 'apartments',
    name: 'Apartments',
    type: 'apartment',
    count: 38420,
    Icon: Building2,
  },
  {
    id: 'villas',
    name: 'Villas',
    type: 'villa',
    count: 12850,
    Icon: Home,
  },
  {
    id: 'independent-houses',
    name: 'Independent Houses',
    type: 'independent-house',
    count: 9310,
    Icon: House,
  },
  {
    id: 'commercial',
    name: 'Commercial',
    type: 'commercial-office',
    count: 7640,
    Icon: Building,
  },
  {
    id: 'plots',
    name: 'Plots',
    type: 'plot',
    count: 15920,
    Icon: LandPlot,
  },
]

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K+`
  return String(n)
}

export default function PropertyCategories() {
  return (
    <section className="py-14 md:py-20 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Choose from a wide variety of properties"
          subtitle="Every budget, every lifestyle — we have the right match"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/properties?type=${cat.type}`}
              className="group flex flex-col items-center gap-3 bg-bg-card border border-border-subtle rounded-2xl p-6 text-center transition-all duration-300 hover:border-accent/40 hover:bg-bg-secondary hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5 cursor-pointer"
            >
              {/* Icon circle */}
              <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                <cat.Icon size={26} className="text-accent" />
              </div>

              <div>
                <h3 className="font-heading font-semibold text-text-primary text-sm md:text-base leading-tight">
                  {cat.name}
                </h3>
                <p className="text-text-muted text-xs mt-1">
                  {formatCount(cat.count)} listings
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
