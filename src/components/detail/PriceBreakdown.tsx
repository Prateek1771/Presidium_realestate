import { Calculator, TrendingUp, FileText, IndianRupee } from 'lucide-react'
import { Property } from '../../types'

interface PriceBreakdownProps {
  property: Property
}

function formatPrice(price: number): string {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
  return `₹${price.toLocaleString('en-IN')}`
}

function formatINR(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`
}

export default function PriceBreakdown({ property }: PriceBreakdownProps) {
  const registrationCharges = Math.round(property.price * 0.05)
  const totalCost = property.price + registrationCharges

  const rows = [
    {
      label: 'Price per sq.ft',
      value: formatINR(property.pricePerSqFt),
      icon: <TrendingUp size={15} className="text-text-muted" />,
      highlight: false,
    },
    {
      label: `Total Price (${property.area.toLocaleString('en-IN')} sq.ft)`,
      value: formatPrice(property.price),
      icon: <IndianRupee size={15} className="text-accent" />,
      highlight: true,
    },
    {
      label: 'Indicative EMI / month',
      value: formatINR(property.emi),
      icon: <Calculator size={15} className="text-text-muted" />,
      highlight: false,
      note: '80% loan · 8.5% p.a. · 20 yr',
    },
    {
      label: 'Registration & Stamp Duty (~5%)',
      value: formatPrice(registrationCharges),
      icon: <FileText size={15} className="text-text-muted" />,
      highlight: false,
    },
  ]

  return (
    <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden">
      {/* Heading */}
      <div className="px-6 py-4 border-b border-border-subtle">
        <h2 className="text-lg font-semibold font-heading text-text-primary flex items-center gap-2">
          <IndianRupee size={18} className="text-accent" />
          Price Breakdown
        </h2>
      </div>

      {/* Rows */}
      <div className="divide-y divide-border-subtle">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className={`flex items-center justify-between px-6 py-4 gap-4 ${
              row.highlight ? 'bg-accent/5' : ''
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              {row.icon}
              <div className="min-w-0">
                <p className={`text-sm ${row.highlight ? 'text-text-primary font-medium' : 'text-text-secondary'}`}>
                  {row.label}
                </p>
                {row.note && (
                  <p className="text-xs text-text-muted mt-0.5">{row.note}</p>
                )}
              </div>
            </div>
            <span
              className={`shrink-0 font-semibold text-sm ${
                row.highlight ? 'text-accent text-base' : 'text-text-primary'
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Total cost footer */}
      <div className="px-6 py-4 bg-bg-secondary/60 flex items-center justify-between">
        <div>
          <p className="text-xs text-text-muted uppercase tracking-wide">Total Cost Estimate</p>
          <p className="text-xs text-text-muted mt-0.5">Inclusive of registration charges</p>
        </div>
        <span className="text-xl font-bold text-text-primary font-heading">
          {formatPrice(totalCost)}
        </span>
      </div>

      {/* Disclaimer */}
      <p className="px-6 py-3 text-xs text-text-muted border-t border-border-subtle">
        * Prices are indicative. Actual charges may vary. Consult a financial advisor for accurate EMI calculations.
      </p>
    </div>
  )
}
