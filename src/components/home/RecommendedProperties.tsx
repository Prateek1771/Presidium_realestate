import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { properties } from '../../data/properties'
import Carousel from '../ui/Carousel'
import SectionHeading from '../ui/SectionHeading'
import PropertyCard from '../property/PropertyCard'

export default function RecommendedProperties() {
  const featured = properties.slice(0, 8)

  return (
    <section className="py-14 md:py-20 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Recommended Properties"
          subtitle="Handpicked properties just for you"
          action={
            <Link
              to="/properties"
              className="flex items-center gap-1.5 text-accent hover:text-accent-hover text-sm font-medium transition-colors"
            >
              View all <ArrowRight size={16} />
            </Link>
          }
        />

        <Carousel showArrows showDots={false} align="start">
          {featured.map((property) => (
            <div
              key={property.id}
              className="min-w-[280px] md:min-w-[320px] pr-4 last:pr-0"
            >
              <PropertyCard property={property} />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  )
}
