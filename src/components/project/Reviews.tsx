'use client';

import GlassCard from '@/components/ui/GlassCard';
import { Review } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface ReviewsProps {
  reviews: Review[];
}

export default function Reviews({ reviews }: ReviewsProps) {
  if (reviews.length === 0) {
    return (
      <GlassCard className="p-6 text-center">
        <div className="text-2xl mb-2">💬</div>
        <p className="text-surface-400 text-sm">No reviews yet. Be the first to review!</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Community Reviews</h3>
      <div className="space-y-4">
        {reviews.map(review => (
          <div key={review.id} className="p-4 rounded-xl bg-glass border border-glass-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                  {review.user.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{review.user.name}</p>
                  <p className="text-xs text-surface-500">{formatDate(review.date)}</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={`text-sm ${i < review.rating ? 'text-amber-400' : 'text-surface-600'}`}>★</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-surface-300">{review.comment}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
