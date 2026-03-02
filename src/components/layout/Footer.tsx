import { Link } from 'react-router-dom'
import { Building2, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import Button from '../ui/Button'

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border-subtle mt-20">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Building2 size={28} className="text-accent" />
              <span className="text-xl font-bold font-heading">Presidium</span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              India's premium real estate platform. Find your dream property among thousands of verified listings across major cities.
            </p>
            <div className="flex items-center gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-bg-card border border-border-subtle flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/30 transition-colors"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Properties */}
          <div>
            <h4 className="text-sm font-semibold font-heading uppercase tracking-wider text-text-primary mb-4">Properties</h4>
            <ul className="space-y-3">
              {['Apartments', 'Villas', 'Independent Houses', 'Commercial', 'Plots', 'PG / Co-Living'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-text-secondary hover:text-accent transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold font-heading uppercase tracking-wider text-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Careers', 'Blog', 'RERA Guidelines', 'Privacy Policy', 'Terms of Service'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-text-secondary hover:text-accent transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-sm font-semibold font-heading uppercase tracking-wider text-text-primary mb-4">Contact Us</h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-text-muted mt-0.5 shrink-0" />
                <span className="text-sm text-text-secondary">Tower B, Cyber City, Gurgaon, Haryana 122002</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-text-muted shrink-0" />
                <span className="text-sm text-text-secondary">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-text-muted shrink-0" />
                <span className="text-sm text-text-secondary">hello@presidium.in</span>
              </div>
            </div>
            <h4 className="text-sm font-semibold font-heading text-text-primary mb-3">Newsletter</h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-bg-card border border-border-subtle rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
              />
              <Button size="sm">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">&copy; 2026 Presidium. All rights reserved.</p>
          <p className="text-xs text-text-muted">Made with care for the Indian real estate market</p>
        </div>
      </div>
    </footer>
  )
}
