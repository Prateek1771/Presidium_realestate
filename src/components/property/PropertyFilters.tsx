import { useState } from 'react'
import { SlidersHorizontal, X, MapPin } from 'lucide-react'
import { FilterState, PropertyType, PropertyStatus, BHKType, SortOption } from '../../types'
import FilterDropdown from '../ui/FilterDropdown'
import Button from '../ui/Button'
import useMediaQuery from '../../hooks/useMediaQuery'

const defaultFilter: FilterState = {
  location: '',
  propertyType: null,
  budget: { min: 0, max: 500000000 },
  bhk: [],
  status: [],
  sortBy: 'relevance',
}

const propertyTypeOptions = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'villa', label: 'Villa' },
  { value: 'independent-house', label: 'Independent House' },
  { value: 'penthouse', label: 'Penthouse' },
  { value: 'commercial-office', label: 'Commercial Office' },
  { value: 'plot', label: 'Plot' },
  { value: 'builder-floor', label: 'Builder Floor' },
]

const budgetOptions = [
  { value: '0-2500000', label: 'Under ₹25 Lakh' },
  { value: '2500000-5000000', label: '₹25L - ₹50L' },
  { value: '5000000-10000000', label: '₹50L - ₹1 Cr' },
  { value: '10000000-20000000', label: '₹1 Cr - ₹2 Cr' },
  { value: '20000000-50000000', label: '₹2 Cr - ₹5 Cr' },
  { value: '50000000-500000000', label: '₹5 Cr+' },
]

const bhkOptions = [
  { value: '1 BHK', label: '1 BHK' },
  { value: '2 BHK', label: '2 BHK' },
  { value: '3 BHK', label: '3 BHK' },
  { value: '4 BHK', label: '4 BHK' },
  { value: '4+ BHK', label: '4+ BHK' },
]

const statusOptions = [
  { value: 'ready-to-move', label: 'Ready to Move' },
  { value: 'under-construction', label: 'Under Construction' },
  { value: 'new-launch', label: 'New Launch' },
]

const sortOptions = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
  { value: 'area-desc', label: 'Area: Largest' },
]

interface PropertyFiltersProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  resultCount: number
}

export default function PropertyFilters({ filters, onChange, resultCount }: PropertyFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const updateFilter = (partial: Partial<FilterState>) => {
    onChange({ ...filters, ...partial })
  }

  const clearFilters = () => onChange(defaultFilter)

  const activeFilterCount = [
    filters.propertyType,
    filters.budget.min > 0 || filters.budget.max < 500000000,
    filters.bhk.length > 0,
    filters.status.length > 0,
  ].filter(Boolean).length

  const filtersContent = (
    <div className={`${isDesktop ? 'flex items-center gap-3 flex-wrap' : 'space-y-3'}`}>
      {/* Location */}
      <div className="relative flex-1 min-w-[200px]">
        <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          placeholder="Search location..."
          value={filters.location}
          onChange={e => updateFilter({ location: e.target.value })}
          className="w-full pl-9 pr-4 py-2.5 bg-bg-card border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
        />
      </div>

      {/* Property Type */}
      <FilterDropdown
        label="Property Type"
        options={propertyTypeOptions}
        value={filters.propertyType || ''}
        onChange={v => updateFilter({ propertyType: (v || null) as PropertyType | null })}
        className="min-w-[160px]"
      />

      {/* Budget */}
      <FilterDropdown
        label="Budget"
        options={budgetOptions}
        value={filters.budget.min > 0 || filters.budget.max < 500000000 ? `${filters.budget.min}-${filters.budget.max}` : ''}
        onChange={v => {
          if (!v) return updateFilter({ budget: { min: 0, max: 500000000 } })
          const [min, max] = v.split('-').map(Number)
          updateFilter({ budget: { min, max } })
        }}
        className="min-w-[150px]"
      />

      {/* BHK */}
      <FilterDropdown
        label="BHK"
        options={bhkOptions}
        value={filters.bhk[0] || ''}
        onChange={v => updateFilter({ bhk: v ? [v as BHKType] : [] })}
        className="min-w-[120px]"
      />

      {/* Status */}
      <FilterDropdown
        label="Status"
        options={statusOptions}
        value={filters.status[0] || ''}
        onChange={v => updateFilter({ status: v ? [v as PropertyStatus] : [] })}
        className="min-w-[160px]"
      />

      {/* Sort */}
      <FilterDropdown
        label="Sort By"
        options={sortOptions}
        value={filters.sortBy}
        onChange={v => updateFilter({ sortBy: (v || 'relevance') as SortOption })}
        className="min-w-[160px]"
      />

      <div className="flex items-center gap-2">
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X size={14} /> Clear
          </Button>
        )}
      </div>
    </div>
  )

  return (
    <div className="mb-6">
      {/* Desktop filters */}
      {isDesktop ? (
        <div className="bg-bg-secondary border border-border-subtle rounded-xl p-4">
          {filtersContent}
          <div className="mt-3 flex items-center justify-between">
            <p className="text-sm text-text-secondary">
              Showing <span className="text-text-primary font-medium">{resultCount}</span> properties
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Mobile filter trigger */}
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-bg-card border border-border-subtle rounded-lg text-sm text-text-primary cursor-pointer"
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-accent text-[10px] flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
            <p className="text-sm text-text-secondary">
              <span className="text-text-primary font-medium">{resultCount}</span> properties
            </p>
          </div>

          {/* Mobile bottom sheet */}
          {mobileOpen && (
            <div className="fixed inset-0 z-50">
              <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
              <div className="absolute bottom-0 left-0 right-0 bg-bg-secondary rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold font-heading">Filters</h3>
                  <button onClick={() => setMobileOpen(false)} className="p-1 cursor-pointer">
                    <X size={20} className="text-text-muted" />
                  </button>
                </div>
                {filtersContent}
                <div className="flex gap-3 mt-6">
                  <Button variant="secondary" fullWidth onClick={clearFilters}>Clear All</Button>
                  <Button fullWidth onClick={() => setMobileOpen(false)}>Apply Filters</Button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export { defaultFilter }
