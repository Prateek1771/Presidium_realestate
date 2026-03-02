import { Smartphone, Star, Download, Shield } from 'lucide-react'

export default function DownloadAppCTA() {
  return (
    <section className="py-14 md:py-20 bg-bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Outer card with gradient */}
        <div className="relative rounded-3xl overflow-hidden bg-bg-card border border-border-subtle">
          {/* Background gradient blobs */}
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 p-8 md:p-12 lg:p-16">
            {/* ── Left: copy ────────────────────────────────────── */}
            <div className="flex-1 text-center lg:text-left">
              {/* Label */}
              <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-medium tracking-wide">
                Now Available on iOS &amp; Android
              </span>

              <h2 className="font-heading font-bold text-text-primary leading-tight text-3xl md:text-4xl lg:text-5xl mb-4">
                Download our app and search{' '}
                <span className="text-accent">1 Lakh+</span> properties
              </h2>

              <p className="text-text-secondary text-sm md:text-base mb-8 max-w-lg mx-auto lg:mx-0">
                Get instant alerts on new listings, schedule site visits, connect with
                verified dealers, and track your favourite properties — all from your pocket.
              </p>

              {/* Trust bullets */}
              <ul className="flex flex-col sm:flex-row sm:flex-wrap justify-center lg:justify-start gap-3 mb-8">
                {[
                  { icon: Shield, text: 'Verified listings only' },
                  { icon: Star, text: '4.8★ on App Store' },
                  { icon: Download, text: '5 Lakh+ downloads' },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2 text-text-secondary text-sm">
                    <Icon size={15} className="text-accent shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>

              {/* Store buttons */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3">
                <button className="flex items-center gap-3 bg-text-primary text-bg-primary font-semibold rounded-2xl px-6 py-3.5 hover:bg-text-secondary transition-colors cursor-pointer">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <p className="text-xs font-normal opacity-70">Download on the</p>
                    <p className="text-sm font-bold">App Store</p>
                  </div>
                </button>

                <button className="flex items-center gap-3 bg-bg-secondary border border-border-subtle text-text-primary font-semibold rounded-2xl px-6 py-3.5 hover:border-accent/40 hover:bg-bg-card transition-colors cursor-pointer">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.18 23.76c.3.17.65.19.96.07l12.12-6.97-2.59-2.59-10.49 9.49zM.5 1.05C.19 1.38 0 1.89 0 2.56v18.88c0 .67.19 1.18.51 1.5l.08.08 10.57-10.57v-.25L.58.97.5 1.05zM20.7 9.4l-2.93-1.69-2.9 2.9 2.9 2.89 2.95-1.7c.84-.48.84-1.27-.02-1.4zM3.18.24L15.3 7.21l-2.59 2.59L2.22.31c.3-.12.66-.1.96.07v-.14z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <p className="text-xs font-normal text-text-muted">Get it on</p>
                    <p className="text-sm font-bold">Google Play</p>
                  </div>
                </button>
              </div>
            </div>

            {/* ── Right: phone mockup ───────────────────────────── */}
            <div className="flex-shrink-0 flex justify-center">
              <div className="relative w-52 md:w-60">
                {/* Phone shell */}
                <div className="bg-bg-secondary border-2 border-border-subtle rounded-[2.5rem] p-3 shadow-2xl shadow-black/60">
                  {/* Notch */}
                  <div className="w-20 h-5 bg-bg-primary rounded-full mx-auto mb-2" />
                  {/* Screen content placeholder */}
                  <div className="bg-bg-primary rounded-[2rem] overflow-hidden h-[360px] flex flex-col gap-2 p-3">
                    {/* Status bar */}
                    <div className="flex justify-between items-center px-1">
                      <span className="text-text-muted text-[10px]">9:41</span>
                      <div className="flex gap-1">
                        <div className="w-3 h-1.5 bg-text-muted rounded-sm" />
                        <div className="w-1.5 h-1.5 bg-text-muted rounded-full" />
                      </div>
                    </div>
                    {/* App header */}
                    <div className="bg-accent rounded-xl px-3 py-2 flex items-center gap-2">
                      <Smartphone size={14} className="text-white" />
                      <span className="text-white text-xs font-bold font-heading">PropFind</span>
                    </div>
                    {/* Mock property cards */}
                    {[
                      { price: '₹85 L', loc: 'Sector 57, Gurgaon', type: '3 BHK' },
                      { price: '₹1.2 Cr', loc: 'Whitefield, Bangalore', type: '2 BHK' },
                      { price: '₹2.4 Cr', loc: 'Powai, Mumbai', type: '4 BHK' },
                    ].map((item) => (
                      <div
                        key={item.loc}
                        className="bg-bg-card border border-border-subtle rounded-xl p-2.5 flex gap-2"
                      >
                        <div className="w-10 h-10 rounded-lg bg-bg-secondary shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-accent text-xs font-bold font-heading">{item.price}</p>
                          <p className="text-text-primary text-[10px] truncate">{item.loc}</p>
                          <p className="text-text-muted text-[10px]">{item.type}</p>
                        </div>
                      </div>
                    ))}
                    {/* Bottom nav bar */}
                    <div className="mt-auto flex justify-around border-t border-border-subtle pt-2">
                      {['Home', 'Search', 'Saved', 'Profile'].map((nav) => (
                        <span key={nav} className="text-[9px] text-text-muted">{nav}</span>
                      ))}
                    </div>
                  </div>
                  {/* Home indicator */}
                  <div className="w-16 h-1 bg-border-subtle rounded-full mx-auto mt-2" />
                </div>

                {/* Floating badges */}
                <div className="absolute -left-8 top-16 bg-bg-card border border-border-subtle rounded-xl px-3 py-2 shadow-lg">
                  <p className="text-success text-xs font-bold font-heading">+14%</p>
                  <p className="text-text-muted text-[10px]">Price growth</p>
                </div>
                <div className="absolute -right-6 bottom-24 bg-bg-card border border-border-subtle rounded-xl px-3 py-2 shadow-lg">
                  <p className="text-accent text-xs font-bold font-heading">1L+</p>
                  <p className="text-text-muted text-[10px]">Listings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
