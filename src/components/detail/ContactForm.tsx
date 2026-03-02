import { useState } from 'react'
import { User, Phone, Mail, CalendarDays, Send, CheckSquare } from 'lucide-react'

interface FormState {
  name: string
  phone: string
  email: string
  scheduleVisit: boolean
  preferredDate: string
  agreedToTerms: boolean
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    scheduleVisit: false,
    preferredDate: '',
    agreedToTerms: false,
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(field: keyof FormState, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.agreedToTerms) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-bg-card border border-border-subtle rounded-2xl p-8 flex flex-col items-center gap-4 text-center">
        <div className="w-16 h-16 rounded-full bg-success/10 border border-success/20 flex items-center justify-center">
          <CheckSquare size={28} className="text-success" />
        </div>
        <div>
          <h3 className="text-lg font-semibold font-heading text-text-primary">Enquiry Sent!</h3>
          <p className="text-sm text-text-secondary mt-1">
            Our team will reach out to you within 24 hours.
          </p>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="text-sm text-accent hover:text-accent-hover cursor-pointer"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden">
      {/* Heading */}
      <div className="px-6 py-4 border-b border-border-subtle">
        <h2 className="text-lg font-semibold font-heading text-text-primary flex items-center gap-2">
          <Send size={17} className="text-accent" />
          Send Enquiry
        </h2>
        <p className="text-sm text-text-muted mt-1">Get in touch with the developer</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {/* Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-text-secondary uppercase tracking-wide">
            Full Name *
          </label>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Your full name"
              className="w-full bg-bg-secondary border border-border-subtle rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-text-secondary uppercase tracking-wide">
            Phone Number *
          </label>
          <div className="relative">
            <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full bg-bg-secondary border border-border-subtle rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-text-secondary uppercase tracking-wide">
            Email Address
          </label>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-bg-secondary border border-border-subtle rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>
        </div>

        {/* Schedule Visit toggle */}
        <div className="flex items-center gap-3 py-1">
          <button
            type="button"
            role="switch"
            aria-checked={form.scheduleVisit}
            onClick={() => handleChange('scheduleVisit', !form.scheduleVisit)}
            className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
              form.scheduleVisit ? 'bg-accent' : 'bg-bg-secondary border border-border-subtle'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                form.scheduleVisit ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
          <div>
            <p className="text-sm text-text-primary font-medium">Schedule a Site Visit</p>
            <p className="text-xs text-text-muted">Our team will confirm your visit slot</p>
          </div>
        </div>

        {/* Preferred Date (shown only when schedule visit is on) */}
        {form.scheduleVisit && (
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-text-secondary uppercase tracking-wide">
              Preferred Visit Date
            </label>
            <div className="relative">
              <CalendarDays size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
              <input
                type="date"
                value={form.preferredDate}
                onChange={(e) => handleChange('preferredDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-bg-secondary border border-border-subtle rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary focus:outline-none focus:border-accent/50 transition-colors [color-scheme:dark]"
              />
            </div>
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!form.agreedToTerms}
        >
          <Send size={16} />
          Send Enquiry
        </button>

        {/* Terms checkbox */}
        <label className="flex items-start gap-3 cursor-pointer group">
          <div
            onClick={() => handleChange('agreedToTerms', !form.agreedToTerms)}
            className={`mt-0.5 w-4 h-4 rounded border shrink-0 flex items-center justify-center transition-colors ${
              form.agreedToTerms
                ? 'bg-accent border-accent'
                : 'border-border-subtle bg-bg-secondary group-hover:border-accent/50'
            }`}
          >
            {form.agreedToTerms && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <span className="text-xs text-text-muted leading-relaxed">
            I agree to the{' '}
            <span className="text-accent hover:underline cursor-pointer">Terms of Service</span>{' '}
            and{' '}
            <span className="text-accent hover:underline cursor-pointer">Privacy Policy</span>.
            I consent to being contacted by the developer.
          </span>
        </label>
      </form>
    </div>
  )
}
