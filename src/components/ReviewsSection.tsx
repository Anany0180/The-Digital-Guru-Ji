import React from 'react';
import { Review } from '../types';
import { Star, MessageSquarePlus, CheckCircle2, Quote, Sparkles } from 'lucide-react';

interface ReviewsSectionProps {
  reviews: Review[];
  onOpenLeaveReview: () => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, onOpenLeaveReview }) => {
  return (
    <section id="reviews" className="py-20 bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-white">
            <Star className="w-3.5 h-3.5 fill-white text-white" />
            <span>CLIENT SUCCESS STORIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Trusted by 10+ Growing Clients
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Read real feedback from business leaders, CMOs, and founders who transformed their digital revenue with <span className="text-white font-semibold">The Digital GuruJi</span>.
          </p>
        </div>

        {/* Overall Rating Banner */}
        <div className="mb-12 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
            <div className="text-center bg-black p-4 rounded-xl border border-neutral-800 min-w-[120px]">
              <span className="text-4xl font-black text-white font-mono">4.9</span>
              <span className="text-xs text-neutral-400 block font-sans">OUT OF 5.0</span>
              <div className="flex justify-center text-white space-x-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-white text-white" />
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">Top Rated Digital Marketing Partner</h3>
              <p className="text-xs text-neutral-400">Based on 85+ verified client engagements across E-commerce, Real Estate, B2B & Local Services.</p>
              <div className="flex items-center space-x-3 text-xs text-neutral-300 font-mono pt-1">
                <span className="flex items-center text-white font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-white" /> 100% Transparent ROI
                </span>
                <span>•</span>
                <span>98% Client Retention</span>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenLeaveReview}
            id="reviews-leave-review-cta"
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 bg-white hover:bg-neutral-200 text-black font-bold text-xs sm:text-sm rounded-lg shadow-lg transition-all cursor-pointer shrink-0"
          >
            <MessageSquarePlus className="w-4 h-4 mr-2" />
            <span>Leave a Review</span>
          </button>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              id={`review-card-${rev.id}`}
              className="bg-neutral-950 border border-neutral-800 hover:border-neutral-700 p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 relative"
            >
              <div>
                {/* Top Quote & Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-white space-x-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-white text-white" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-neutral-800" />
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed italic mb-6">
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-neutral-900 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-white text-black font-bold flex items-center justify-center text-xs font-mono">
                    {rev.avatarInitials}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{rev.name}</h4>
                    <p className="text-[10px] text-neutral-400">{rev.role}, {rev.company}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-white bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800 block">
                    {rev.serviceUsed}
                  </span>
                  <span className="text-[9px] text-neutral-500 font-mono block mt-0.5">
                    {rev.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
