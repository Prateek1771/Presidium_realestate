import { useParams, Link } from 'react-router-dom'
import { properties } from '../data/properties'
import PageContainer from '../components/layout/PageContainer'
import PropertyImageGallery from '../components/property/PropertyImageGallery'
import PropertyHeader from '../components/detail/PropertyHeader'
import BuilderInfo from '../components/detail/BuilderInfo'
import PropertySpecs from '../components/property/PropertySpecs'
import PropertyAmenities from '../components/property/PropertyAmenities'
import FloorPlanViewer from '../components/property/FloorPlanViewer'
import PriceBreakdown from '../components/detail/PriceBreakdown'
import LocationMap from '../components/detail/LocationMap'
import SimilarProperties from '../components/detail/SimilarProperties'
import ReviewsSection from '../components/detail/ReviewsSection'
import ContactForm from '../components/detail/ContactForm'
import { BedDouble, Bath, Maximize2, Layers, Compass, Calendar, Building2 } from 'lucide-react'

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const property = properties.find(p => p.id === id)

  if (!property) {
    return (
      <PageContainer className="py-20 text-center">
        <Building2 size={48} className="text-text-muted mx-auto mb-4" />
        <h2 className="text-2xl font-bold font-heading mb-2">Property Not Found</h2>
        <p className="text-text-secondary mb-6">The property you're looking for doesn't exist.</p>
        <Link to="/properties" className="text-accent hover:underline">Browse all properties</Link>
      </PageContainer>
    )
  }

  const specItems = [
    { icon: BedDouble, label: 'Bedrooms', value: property.bedrooms.toString() },
    { icon: Bath, label: 'Bathrooms', value: property.bathrooms.toString() },
    { icon: Maximize2, label: 'Area', value: `${property.area.toLocaleString('en-IN')} sq.ft` },
    { icon: Layers, label: 'Floor', value: `${property.floor} of ${property.totalFloors}` },
    { icon: Compass, label: 'Facing', value: property.facing.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) },
    { icon: Calendar, label: 'Age', value: property.age === 0 ? 'New' : `${property.age} Years` },
  ]

  return (
    <PageContainer className="py-6 md:py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-text-muted text-sm mb-6 flex-wrap">
        <Link to="/" className="hover:text-text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link to="/properties" className="hover:text-text-primary transition-colors">Properties</Link>
        <span>/</span>
        <span className="text-text-primary line-clamp-1">{property.title}</span>
      </div>

      {/* Image Gallery */}
      <PropertyImageGallery images={property.images} title={property.title} />

      {/* Main Content Layout */}
      <div className="mt-8 flex flex-col lg:flex-row gap-8">
        {/* Left Content */}
        <div className="flex-1 min-w-0 space-y-8">
          {/* Header */}
          <PropertyHeader property={property} />

          {/* Key Specs Grid */}
          <div className="bg-bg-card rounded-xl border border-border-subtle p-6">
            <h3 className="text-lg font-semibold font-heading mb-4">Key Specifications</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {specItems.map(item => (
                <div key={item.label} className="flex items-center gap-3 p-3 bg-bg-secondary rounded-lg">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <item.icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">{item.label}</p>
                    <p className="text-sm font-semibold text-text-primary">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="bg-bg-card rounded-xl border border-border-subtle p-6">
            <h3 className="text-lg font-semibold font-heading mb-4">Why you should consider {property.title}</h3>
            <div className="text-text-secondary text-sm leading-relaxed space-y-3">
              <p>{property.description}</p>
              <ul className="list-disc list-inside space-y-1.5 text-text-secondary">
                <li>Premium {property.bedrooms} BHK {property.propertyType.replace(/-/g, ' ')} in {property.locality}</li>
                <li>{property.area.toLocaleString('en-IN')} sq.ft of well-designed living space</li>
                <li>{property.facing.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())} facing for optimal ventilation</li>
                <li>Developed by {property.builder} - a trusted name in real estate</li>
                {property.isRERA && <li>RERA registered project (ID: {property.reraId})</li>}
              </ul>
            </div>
          </div>

          {/* Floor Plans */}
          {property.floorPlans.length > 0 && (
            <FloorPlanViewer floorPlans={property.floorPlans} />
          )}

          {/* Amenities */}
          {property.amenityIds.length > 0 && (
            <PropertyAmenities amenityIds={property.amenityIds} />
          )}

          {/* Location */}
          <LocationMap
            latitude={property.latitude}
            longitude={property.longitude}
            locality={property.locality}
          />

          {/* Price Breakdown */}
          <PriceBreakdown property={property} />

          {/* Similar Properties */}
          <SimilarProperties currentPropertyId={property.id} city={property.city} />

          {/* Reviews */}
          <ReviewsSection propertyId={property.id} />
        </div>

        {/* Right Sidebar - Desktop only */}
        <div className="hidden lg:block w-[380px] shrink-0">
          <div className="sticky top-24 space-y-6">
            <BuilderInfo property={property} />
            <ContactForm />
          </div>
        </div>
      </div>

      {/* Mobile Builder Info & Contact */}
      <div className="lg:hidden space-y-6 mt-8">
        <BuilderInfo property={property} />
        <ContactForm />
      </div>
    </PageContainer>
  )
}
