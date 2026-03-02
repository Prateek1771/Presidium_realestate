import { Phone, Building2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { agents } from '../../data/agents'
import StarRating from '../ui/StarRating'
import SectionHeading from '../ui/SectionHeading'

export default function DealerProfiles() {
  // Show first 8 agents max; grid handles layout
  const displayAgents = agents.slice(0, 8)

  return (
    <section className="py-14 md:py-20 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Meet Dealers who can help"
          subtitle="Verified agents with proven track records across India"
          action={
            <Link
              to="/agents"
              className="flex items-center gap-1.5 text-accent hover:text-accent-hover text-sm font-medium transition-colors"
            >
              View all agents <ArrowRight size={16} />
            </Link>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayAgents.map((agent) => (
            <div
              key={agent.id}
              className="bg-bg-card border border-border-subtle rounded-2xl p-5 flex flex-col items-center text-center gap-3 transition-all duration-300 hover:border-accent/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5"
            >
              {/* Agent photo */}
              <div className="relative">
                <img
                  src={agent.photo}
                  alt={agent.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-border-subtle"
                  loading="lazy"
                />
                {/* Verified dot */}
                <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-success border-2 border-bg-card flex items-center justify-center">
                  <svg
                    viewBox="0 0 10 10"
                    className="w-3 h-3 text-white fill-white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M1.5 5L4 7.5L8.5 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  </svg>
                </span>
              </div>

              {/* Name & company */}
              <div>
                <h3 className="font-heading font-bold text-text-primary text-base leading-tight">
                  {agent.name}
                </h3>
                <p className="flex items-center justify-center gap-1 text-text-secondary text-xs mt-1">
                  <Building2 size={12} />
                  {agent.company}
                </p>
              </div>

              {/* Rating */}
              <StarRating rating={agent.rating} size={14} showValue />
              <p className="text-text-muted text-xs -mt-2">
                {agent.reviewCount} reviews
              </p>

              {/* Specialization badge */}
              <span className="px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium capitalize">
                {agent.specialization}
              </span>

              {/* Stats */}
              <div className="w-full flex justify-center gap-6 py-3 border-t border-border-subtle">
                <div className="text-center">
                  <p className="text-text-primary font-bold font-heading text-sm">{agent.propertyCount}</p>
                  <p className="text-text-muted text-xs">Properties</p>
                </div>
                <div className="text-center">
                  <p className="text-text-primary font-bold font-heading text-sm">{agent.reviewCount}</p>
                  <p className="text-text-muted text-xs">Reviews</p>
                </div>
              </div>

              {/* Contact button */}
              <a
                href={`tel:${agent.phone}`}
                className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-xl py-2.5 transition-colors cursor-pointer"
              >
                <Phone size={15} />
                Contact
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
