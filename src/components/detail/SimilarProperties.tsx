import { properties } from '../../data/properties'
import Carousel from '../ui/Carousel'
import PropertyCard from '../property/PropertyCard'

interface SimilarPropertiesProps {
  currentPropertyId: string
  city: string
}

export default function SimilarProperties({ currentPropertyId, city }: SimilarPropertiesProps) {
  const similar = properties
    .filter((p) => p.city === city && p.id !== currentPropertyId)
    .slice(0, 6)

  if (similar.length === 0) {
    return null
  }

  return (
    <section className="space-y-5">
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-xl font-bold font-heading text-text-primary">Similar Properties</h2>
          <p className="text-sm text-text-muted mt-1">More listings in {city}</p>
        </div>
        <span className="text-xs text-text-muted">{similar.length} listings</span>
      </div>

      <Carousel
        slidesToScroll={1}
        showArrows
        showDots={false}
        align="start"
        loop={false}
      >
        {similar.map((property) => (
          <div
            key={property.id}
            className="min-w-0 shrink-0 grow-0 basis-full sm:basis-1/2 lg:basis-1/3 pr-4"
          >
            <PropertyCard property={property} />
          </div>
        ))}
      </Carousel>
    </section>
  )
}
