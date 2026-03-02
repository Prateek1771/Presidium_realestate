import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'

interface CarouselProps {
  children: React.ReactNode
  slidesToScroll?: number
  className?: string
  showArrows?: boolean
  showDots?: boolean
  align?: 'start' | 'center' | 'end'
  loop?: boolean
}

export default function Carousel({
  children,
  slidesToScroll = 1,
  className = '',
  showArrows = true,
  showDots = false,
  align = 'start',
  loop = false,
}: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    slidesToScroll,
    align,
    loop,
    containScroll: 'trimSnaps',
  })

  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    setScrollSnaps(emblaApi.scrollSnapList())
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    onSelect()
  }, [emblaApi, onSelect])

  return (
    <div className={`relative group ${className}`}>
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">{children}</div>
      </div>
      {showArrows && (
        <>
          {canScrollPrev && (
            <button
              onClick={scrollPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg-secondary/90 border border-border-subtle flex items-center justify-center text-text-primary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-bg-card cursor-pointer z-10"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {canScrollNext && (
            <button
              onClick={scrollNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg-secondary/90 border border-border-subtle flex items-center justify-center text-text-primary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-bg-card cursor-pointer z-10"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </>
      )}
      {showDots && scrollSnaps.length > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {scrollSnaps.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                i === selectedIndex ? 'bg-accent w-6' : 'bg-text-muted'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
