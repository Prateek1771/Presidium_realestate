import { useState, useRef } from 'react'
import { Share2, Heart, ChevronLeft, ChevronRight, Images } from 'lucide-react'

interface PropertyImageGalleryProps {
  images: string[]
  title: string
}

export default function PropertyImageGallery({ images, title }: PropertyImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [saved, setSaved] = useState(false)
  const thumbnailStripRef = useRef<HTMLDivElement>(null)

  const total = images.length

  function goTo(index: number) {
    const clamped = Math.max(0, Math.min(total - 1, index))
    setActiveIndex(clamped)
    // Scroll the active thumbnail into view
    if (thumbnailStripRef.current) {
      const thumb = thumbnailStripRef.current.children[clamped] as HTMLElement
      thumb?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }

  function handleShare() {
    if (navigator.share) {
      navigator.share({ title, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-video bg-bg-card border border-border-subtle rounded-2xl flex items-center justify-center">
        <div className="text-center space-y-2">
          <Images size={40} className="text-text-muted mx-auto" />
          <p className="text-text-muted text-sm">No images available</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {/* Hero image */}
      <div className="relative w-full aspect-video md:aspect-[16/9] lg:aspect-[21/9] rounded-2xl overflow-hidden bg-bg-card group">
        <img
          key={activeIndex}
          src={images[activeIndex]}
          alt={`${title} – photo ${activeIndex + 1}`}
          className="w-full h-full object-cover transition-opacity duration-300"
          loading="eager"
        />

        {/* Dark gradient overlay at top and bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none" />

        {/* Top-right action buttons */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            onClick={handleShare}
            className="w-9 h-9 rounded-full bg-bg-primary/70 backdrop-blur-sm flex items-center justify-center text-white hover:bg-bg-primary/90 transition-colors cursor-pointer"
            aria-label="Share property"
          >
            <Share2 size={16} />
          </button>
          <button
            onClick={() => setSaved(!saved)}
            className="w-9 h-9 rounded-full bg-bg-primary/70 backdrop-blur-sm flex items-center justify-center text-white hover:bg-bg-primary/90 transition-colors cursor-pointer"
            aria-label="Save property"
          >
            <Heart
              size={16}
              className={saved ? 'fill-red-500 text-red-500' : 'text-white'}
            />
          </button>
        </div>

        {/* Bottom-left: image counter */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-bg-primary/70 backdrop-blur-sm px-3 py-1.5 rounded-lg">
          <Images size={14} className="text-text-secondary" />
          <span className="text-sm font-medium text-white">
            {activeIndex + 1} / {total}
          </span>
        </div>

        {/* Prev / Next arrows (visible on hover) */}
        {activeIndex > 0 && (
          <button
            onClick={() => goTo(activeIndex - 1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg-primary/70 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-bg-primary cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        {activeIndex < total - 1 && (
          <button
            onClick={() => goTo(activeIndex + 1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg-primary/70 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-bg-primary cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      {/* Thumbnail strip */}
      {total > 1 && (
        <div
          ref={thumbnailStripRef}
          className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
          style={{ scrollbarWidth: 'none' }}
        >
          {images.map((src, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`shrink-0 w-20 h-14 md:w-24 md:h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'border-accent ring-1 ring-accent/50 opacity-100'
                  : 'border-border-subtle opacity-60 hover:opacity-90 hover:border-accent/30'
              }`}
            >
              <img
                src={src}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
