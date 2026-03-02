import { useState } from 'react'
import { TrendingUp, TrendingDown, BarChart3, MapPin } from 'lucide-react'
import { MarketInsight } from '../../types'
import SectionHeading from '../ui/SectionHeading'

// ─── Mock data ─────────────────────────────────────────────────────────────────
const INSIGHTS: MarketInsight[] = [
  {
    city: 'Gurgaon',
    avgPrice: 9200,
    priceChange: 14.3,
    demandIndex: 87,
    topLocalities: ['DLF Phase 5', 'Golf Course Road', 'Sohna Road', 'Sector 57'],
  },
  {
    city: 'Mumbai',
    avgPrice: 18500,
    priceChange: 8.7,
    demandIndex: 92,
    topLocalities: ['Powai', 'Bandra West', 'Andheri East', 'Thane'],
  },
  {
    city: 'Bangalore',
    avgPrice: 7800,
    priceChange: 16.1,
    demandIndex: 90,
    topLocalities: ['Whitefield', 'Sarjapur Road', 'Electronic City', 'Hebbal'],
  },
  {
    city: 'Hyderabad',
    avgPrice: 6400,
    priceChange: 19.2,
    demandIndex: 85,
    topLocalities: ['HITEC City', 'Gachibowli', 'Kondapur', 'Madhapur'],
  },
]

interface BudgetSegment {
  label: string
  range: string
  share: number      // % of total listings
  pricePerSqFt: string
  trend: 'up' | 'down' | 'flat'
}

function getBudgetSegments(city: string): BudgetSegment[] {
  const map: Record<string, BudgetSegment[]> = {
    Gurgaon: [
      { label: 'Affordable', range: '₹30 L – ₹80 L', share: 28, pricePerSqFt: '₹4,500–₹6,000', trend: 'up' },
      { label: 'Mid-Range', range: '₹80 L – ₹2 Cr', share: 45, pricePerSqFt: '₹6,000–₹10,000', trend: 'up' },
      { label: 'Luxury', range: '₹2 Cr+', share: 27, pricePerSqFt: '₹10,000+', trend: 'up' },
    ],
    Mumbai: [
      { label: 'Affordable', range: '₹50 L – ₹1.2 Cr', share: 20, pricePerSqFt: '₹8,000–₹12,000', trend: 'flat' },
      { label: 'Mid-Range', range: '₹1.2 Cr – ₹4 Cr', share: 48, pricePerSqFt: '₹12,000–₹20,000', trend: 'up' },
      { label: 'Luxury', range: '₹4 Cr+', share: 32, pricePerSqFt: '₹20,000+', trend: 'up' },
    ],
    Bangalore: [
      { label: 'Affordable', range: '₹25 L – ₹65 L', share: 32, pricePerSqFt: '₹3,800–₹5,500', trend: 'up' },
      { label: 'Mid-Range', range: '₹65 L – ₹1.8 Cr', share: 50, pricePerSqFt: '₹5,500–₹9,000', trend: 'up' },
      { label: 'Luxury', range: '₹1.8 Cr+', share: 18, pricePerSqFt: '₹9,000+', trend: 'up' },
    ],
    Hyderabad: [
      { label: 'Affordable', range: '₹20 L – ₹55 L', share: 38, pricePerSqFt: '₹3,200–₹5,000', trend: 'up' },
      { label: 'Mid-Range', range: '₹55 L – ₹1.5 Cr', share: 46, pricePerSqFt: '₹5,000–₹8,000', trend: 'up' },
      { label: 'Luxury', range: '₹1.5 Cr+', share: 16, pricePerSqFt: '₹8,000+', trend: 'flat' },
    ],
  }
  return map[city] ?? map['Gurgaon']
}

// Demand index colour
function demandColor(index: number) {
  if (index >= 85) return 'text-success'
  if (index >= 65) return 'text-yellow-400'
  return 'text-red-400'
}

export default function MarketInsights() {
  const [activeCity, setActiveCity] = useState<string>('Gurgaon')
  const insight = INSIGHTS.find((i) => i.city === activeCity) ?? INSIGHTS[0]
  const budgets = getBudgetSegments(activeCity)

  return (
    <section className="py-14 md:py-20 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title={`Demand in ${activeCity}`}
          subtitle="Real-time market intelligence to guide your property decision"
        />

        {/* City tabs */}
        <div className="flex flex-wrap gap-2 mb-8 -mt-2">
          {INSIGHTS.map((ins) => (
            <button
              key={ins.city}
              onClick={() => setActiveCity(ins.city)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                activeCity === ins.city
                  ? 'bg-accent border-accent text-white'
                  : 'border-border-subtle text-text-secondary hover:border-accent/40 hover:text-text-primary'
              }`}
            >
              {ins.city}
            </button>
          ))}
        </div>

        {/* Key stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {/* Avg Price */}
          <div className="bg-bg-card border border-border-subtle rounded-2xl p-5 md:p-6">
            <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-2">
              Avg. Price / sq ft
            </p>
            <p className="text-3xl font-bold font-heading text-text-primary">
              ₹{insight.avgPrice.toLocaleString('en-IN')}
            </p>
            <p className="text-text-secondary text-xs mt-1">Blended across all segments</p>
          </div>

          {/* Price Change YoY */}
          <div className="bg-bg-card border border-border-subtle rounded-2xl p-5 md:p-6">
            <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-2">
              Price Change (YoY)
            </p>
            <div className="flex items-center gap-2">
              {insight.priceChange >= 0 ? (
                <TrendingUp size={22} className="text-success shrink-0" />
              ) : (
                <TrendingDown size={22} className="text-red-400 shrink-0" />
              )}
              <p
                className={`text-3xl font-bold font-heading ${
                  insight.priceChange >= 0 ? 'text-success' : 'text-red-400'
                }`}
              >
                {insight.priceChange >= 0 ? '+' : ''}
                {insight.priceChange}%
              </p>
            </div>
            <p className="text-text-secondary text-xs mt-1">Compared to same period last year</p>
          </div>

          {/* Demand Index */}
          <div className="bg-bg-card border border-border-subtle rounded-2xl p-5 md:p-6">
            <p className="text-text-muted text-xs font-medium uppercase tracking-wider mb-2">
              Demand Index
            </p>
            <div className="flex items-end gap-3">
              <p className={`text-3xl font-bold font-heading ${demandColor(insight.demandIndex)}`}>
                {insight.demandIndex}
                <span className="text-base font-normal text-text-muted">/100</span>
              </p>
              <BarChart3 size={22} className="text-text-muted mb-1" />
            </div>
            {/* Progress bar */}
            <div className="mt-3 h-1.5 bg-bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-accent transition-all duration-500"
                style={{ width: `${insight.demandIndex}%` }}
              />
            </div>
          </div>
        </div>

        {/* Budget segments */}
        <div className="mb-6">
          <h3 className="text-text-secondary text-sm font-medium mb-4 uppercase tracking-wider">
            Budget Segments
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {budgets.map((seg) => (
              <div
                key={seg.label}
                className="bg-bg-card border border-border-subtle rounded-2xl p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-semibold text-text-primary">{seg.label}</span>
                  {seg.trend === 'up' && <TrendingUp size={16} className="text-success" />}
                  {seg.trend === 'down' && <TrendingDown size={16} className="text-red-400" />}
                  {seg.trend === 'flat' && <span className="text-text-muted text-xs">Stable</span>}
                </div>
                <p className="text-accent font-semibold text-lg font-heading">{seg.range}</p>
                <div className="text-text-secondary text-xs">{seg.pricePerSqFt} / sq ft</div>
                {/* Share bar */}
                <div>
                  <div className="flex justify-between text-xs text-text-muted mb-1">
                    <span>Market share</span>
                    <span className="text-text-secondary font-medium">{seg.share}%</span>
                  </div>
                  <div className="h-1.5 bg-bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-accent/70"
                      style={{ width: `${seg.share}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top localities */}
        <div className="bg-bg-card border border-border-subtle rounded-2xl p-5 md:p-6">
          <h3 className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-4 flex items-center gap-2">
            <MapPin size={14} />
            Top Localities in {activeCity}
          </h3>
          <div className="flex flex-wrap gap-2">
            {insight.topLocalities.map((loc) => (
              <span
                key={loc}
                className="px-3 py-1.5 rounded-full bg-bg-secondary border border-border-subtle text-text-primary text-sm"
              >
                {loc}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
