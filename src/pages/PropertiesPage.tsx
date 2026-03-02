import { useState, useMemo } from 'react'
import PageContainer from '../components/layout/PageContainer'
import PropertyFilters, { defaultFilter } from '../components/property/PropertyFilters'
import PropertyCardList from '../components/property/PropertyCardList'
import { properties } from '../data/properties'
import { FilterState } from '../types'
import { Building2, ChevronLeft, ChevronRight } from 'lucide-react'

const ITEMS_PER_PAGE = 9

export default function PropertiesPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilter)
  const [currentPage, setCurrentPage] = useState(1)

  const filtered = useMemo(() => {
    let result = [...properties]

    if (filters.location) {
      const q = filters.location.toLowerCase()
      result = result.filter(
        p =>
          p.city.toLowerCase().includes(q) ||
          p.locality.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q)
      )
    }

    if (filters.propertyType) {
      result = result.filter(p => p.propertyType === filters.propertyType)
    }

    if (filters.budget.min > 0 || filters.budget.max < 500000000) {
      result = result.filter(p => p.price >= filters.budget.min && p.price <= filters.budget.max)
    }

    if (filters.bhk.length > 0) {
      result = result.filter(p => {
        const bhkStr = p.bedrooms >= 4 ? '4+ BHK' : `${p.bedrooms} BHK`
        return filters.bhk.includes(bhkStr as any)
      })
    }

    if (filters.status.length > 0) {
      result = result.filter(p => filters.status.includes(p.status))
    }

    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        result.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime())
        break
      case 'area-desc':
        result.sort((a, b) => b.area - a.area)
        break
    }

    return result
  }, [filters])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginatedResults = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  return (
    <PageContainer className="py-6 md:py-10">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-text-muted text-sm mb-4">
          <a href="/" className="hover:text-text-primary transition-colors">Home</a>
          <span>/</span>
          <span className="text-text-primary">Properties</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold font-heading">All Properties</h1>
        <p className="text-text-secondary mt-1">Find your dream property from our curated collection</p>
      </div>

      {/* Filters */}
      <PropertyFilters filters={filters} onChange={handleFilterChange} resultCount={filtered.length} />

      {/* Results Grid */}
      {paginatedResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {paginatedResults.map(property => (
            <PropertyCardList key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Building2 size={48} className="text-text-muted mb-4" />
          <h3 className="text-lg font-semibold font-heading mb-2">No properties found</h3>
          <p className="text-text-secondary text-sm">Try adjusting your filters to find what you're looking for</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-10">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="w-10 h-10 rounded-lg bg-bg-card border border-border-subtle flex items-center justify-center text-text-secondary hover:text-text-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-colors cursor-pointer ${
                currentPage === page
                  ? 'bg-accent text-white'
                  : 'bg-bg-card border border-border-subtle text-text-secondary hover:text-text-primary'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="w-10 h-10 rounded-lg bg-bg-card border border-border-subtle flex items-center justify-center text-text-secondary hover:text-text-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </PageContainer>
  )
}
