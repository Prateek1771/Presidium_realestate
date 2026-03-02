import { useState } from 'react'
import { Star, PenLine } from 'lucide-react'
import StarRating from '../ui/StarRating'

interface ReviewsSectionProps {
  propertyId: string
}

interface MockReview {
  id: string
  userName: string
  userInitial: string
  avatarColor: string
  rating: number
  date: string
  comment: string
}

const mockReviews: MockReview[] = [
  {
    id: 'rv-01',
    userName: 'Ananya Krishnan',
    userInitial: 'A',
    avatarColor: 'bg-purple-600',
    rating: 5,
    date: '2025-12-10',
    comment:
      'Absolutely stunning property! The amenities are top-notch and the builder quality is exceptional. The swimming pool area is beautifully maintained. Highly recommend to anyone looking for a premium lifestyle.',
  },
  {
    id: 'rv-02',
    userName: 'Rohan Mehta',
    userInitial: 'R',
    avatarColor: 'bg-blue-600',
    rating: 4,
    date: '2025-11-22',
    comment:
      'Great location and well-designed apartments. The construction quality is solid. Only minor issue is that parking can be a bit tight during peak hours. Overall very happy with the purchase.',
  },
  {
    id: 'rv-03',
    userName: 'Deepa Srinivas',
    userInitial: 'D',
    avatarColor: 'bg-emerald-600',
    rating: 4,
    date: '2025-10-30',
    comment:
      'Good project overall. The builder has been responsive to queries and the handover process was smooth. Landscaped gardens are a real highlight—my kids love the play area.',
  },
  {
    id: 'rv-04',
    userName: 'Kiran Pillai',
    userInitial: 'K',
    avatarColor: 'bg-orange-600',
    rating: 3,
    date: '2025-09-15',
    comment:
      'Decent project but the delivery was delayed by about 3 months. Apartment quality is good once inside. Would have rated higher if the timelines were adhered to.',
  },
  {
    id: 'rv-05',
    userName: 'Preethi Agarwal',
    userInitial: 'P',
    avatarColor: 'bg-rose-600',
    rating: 5,
    date: '2025-08-05',
    comment:
      'Best investment I have made. The appreciation in this area has been fantastic. Views from the upper floors are breathtaking. The clubhouse facilities are world-class.',
  },
]

const overallRating = 4.0
const totalReviews = mockReviews.length

// Distribution of stars
const ratingDistribution: { star: number; count: number }[] = [
  { star: 5, count: 2 },
  { star: 4, count: 2 },
  { star: 3, count: 1 },
  { star: 2, count: 0 },
  { star: 1, count: 0 },
]

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function ReviewsSection({ propertyId: _propertyId }: ReviewsSectionProps) {
  const [showWriteReview, setShowWriteReview] = useState(false)

  return (
    <div className="bg-bg-card border border-border-subtle rounded-2xl overflow-hidden">
      {/* Heading */}
      <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-lg font-semibold font-heading text-text-primary">
          Reviews & Ratings
        </h2>
        <button
          onClick={() => setShowWriteReview(!showWriteReview)}
          className="flex items-center gap-1.5 text-sm text-accent hover:text-accent-hover transition-colors cursor-pointer"
        >
          <PenLine size={15} />
          Write a Review
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* Overall rating + distribution */}
        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center pb-6 border-b border-border-subtle">
          {/* Big rating */}
          <div className="flex flex-col items-center gap-1 shrink-0">
            <span className="text-5xl font-bold font-heading text-text-primary">
              {overallRating.toFixed(1)}
            </span>
            <StarRating rating={overallRating} size={20} showValue={false} />
            <span className="text-xs text-text-muted mt-1">{totalReviews} reviews</span>
          </div>

          {/* Rating breakdown bars */}
          <div className="flex-1 w-full space-y-2">
            {ratingDistribution.map(({ star, count }) => {
              const pct = totalReviews > 0 ? (count / totalReviews) * 100 : 0
              return (
                <div key={star} className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs text-text-secondary w-10 shrink-0">
                    {star} <Star size={11} className="fill-yellow-400 text-yellow-400" />
                  </span>
                  <div className="flex-1 h-2 bg-bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-text-muted w-4 shrink-0 text-right">{count}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Write review panel */}
        {showWriteReview && (
          <div className="bg-bg-secondary border border-border-subtle rounded-xl p-4 space-y-4">
            <h3 className="text-sm font-semibold text-text-primary">Your Review</h3>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} className="cursor-pointer hover:scale-110 transition-transform">
                  <Star size={24} className="text-text-muted hover:fill-yellow-400 hover:text-yellow-400 transition-colors" />
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              placeholder="Share your experience about this property..."
              className="w-full bg-bg-card border border-border-subtle rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent/50 resize-none"
            />
            <div className="flex gap-3">
              <button className="px-5 py-2 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-lg transition-colors cursor-pointer">
                Submit Review
              </button>
              <button
                onClick={() => setShowWriteReview(false)}
                className="px-5 py-2 bg-bg-card border border-border-subtle text-text-secondary text-sm rounded-lg hover:text-text-primary transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Individual review cards */}
        <div className="space-y-4">
          {mockReviews.map((review) => (
            <div
              key={review.id}
              className="p-4 rounded-xl bg-bg-secondary border border-border-subtle space-y-3"
            >
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  className={`w-10 h-10 rounded-full ${review.avatarColor} flex items-center justify-center shrink-0`}
                >
                  <span className="text-white text-sm font-bold">{review.userInitial}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-text-primary">{review.userName}</p>
                  <p className="text-xs text-text-muted">{formatDate(review.date)}</p>
                </div>
                <StarRating rating={review.rating} size={14} showValue={false} />
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
