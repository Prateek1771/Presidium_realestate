import { useState } from 'react'
import { BedDouble, Bath, Maximize2, IndianRupee, LayoutGrid } from 'lucide-react'
import { FloorPlan } from '../../types'

interface FloorPlanViewerProps {
  floorPlans: FloorPlan[]
}

function formatPrice(price: number): string {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
  return `₹${price.toLocaleString('en-IN')}`
}

export default function FloorPlanViewer({ floorPlans }: FloorPlanViewerProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!floorPlans || floorPlans.length === 0) {
    return (
      <div className="bg-bg-card border border-border-subtle rounded-2xl p-6">
        <h2 className="text-lg font-semibold font-heading text-text-primary mb-4">Floor Plans</h2>
        <p className="text-text-muted text-sm">No floor plans available.</p>
      </div>
    )
  }

  const active = floorPlans[activeIndex]

  return (
    <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden">
      {/* Heading */}
      <div className="px-6 py-4 border-b border-border-subtle">
        <h2 className="text-lg font-semibold font-heading text-text-primary flex items-center gap-2">
          <LayoutGrid size={18} className="text-accent" />
          Floor Plans
        </h2>
      </div>

      <div className="p-6 space-y-5">
        {/* Tab toggle */}
        {floorPlans.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {floorPlans.map((plan, idx) => (
              <button
                key={plan.id}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer border ${
                  idx === activeIndex
                    ? 'bg-accent text-white border-accent'
                    : 'bg-bg-secondary text-text-secondary border-border-subtle hover:border-accent/40 hover:text-text-primary'
                }`}
              >
                {plan.name}
              </button>
            ))}
          </div>
        )}

        {/* Image placeholder */}
        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-bg-secondary border border-border-subtle flex flex-col items-center justify-center gap-4">
          {active.image ? (
            <img
              src={active.image}
              alt={active.name}
              className="w-full h-full object-contain"
            />
          ) : (
            <>
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                <LayoutGrid size={32} className="text-accent/60" />
              </div>
              <div className="text-center">
                <p className="text-text-muted text-sm">{active.name}</p>
                <p className="text-xs text-text-muted/60 mt-1">Floor plan image coming soon</p>
              </div>
            </>
          )}
          {/* Plan name overlay */}
          <div className="absolute top-3 left-3 bg-bg-primary/80 backdrop-blur-sm px-3 py-1.5 rounded-lg">
            <p className="text-xs font-medium text-text-primary">{active.name}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-bg-secondary rounded-xl p-3 flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-text-muted">
              <Maximize2 size={14} />
              <span className="text-xs uppercase tracking-wide">Area</span>
            </div>
            <p className="text-sm font-semibold text-text-primary">
              {active.area.toLocaleString('en-IN')} sq.ft
            </p>
          </div>

          <div className="bg-bg-secondary rounded-xl p-3 flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-text-muted">
              <BedDouble size={14} />
              <span className="text-xs uppercase tracking-wide">Bedrooms</span>
            </div>
            <p className="text-sm font-semibold text-text-primary">{active.bedrooms}</p>
          </div>

          <div className="bg-bg-secondary rounded-xl p-3 flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-text-muted">
              <Bath size={14} />
              <span className="text-xs uppercase tracking-wide">Bathrooms</span>
            </div>
            <p className="text-sm font-semibold text-text-primary">{active.bathrooms}</p>
          </div>

          <div className="bg-bg-secondary rounded-xl p-3 flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-text-muted">
              <IndianRupee size={14} />
              <span className="text-xs uppercase tracking-wide">Price</span>
            </div>
            <p className="text-sm font-semibold text-accent">{formatPrice(active.price)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
