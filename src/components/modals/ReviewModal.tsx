import React, { useState } from 'react';
import { Review } from '../../types';
import { X, Star, MessageSquarePlus, CheckCircle } from 'lucide-react';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReview: (review: Review) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ isOpen, onClose, onAddReview }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('Founder / CEO');
  const [rating, setRating] = useState(5);
  const [serviceUsed, setServiceUsed] = useState('Google & Meta Ads');
  const [reviewText, setReviewText] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !reviewText) return;

    const initials = name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase() || 'CL';

    const newReview: Review = {
      id: 'rev-' + Date.now(),
      name,
      company: company || 'Client Business',
      role,
      rating,
      reviewText,
      serviceUsed,
      date: 'Just now',
      verified: true,
      avatarInitials: initials
    };

    onAddReview(newReview);
    setIsSuccess(true);
  };

  const handleDone = () => {
    setIsSuccess(false);
    setName('');
    setCompany('');
    setReviewText('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative">
        
        {/* Header */}
        <div className="p-5 bg-black border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquarePlus className="w-5 h-5 text-white" />
            <h3 className="text-base font-bold text-white">Leave a Review</h3>
          </div>
          <button
            onClick={onClose}
            id="close-review-modal-btn"
            className="p-1 rounded text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSuccess ? (
            <div className="py-8 text-center space-y-4 animate-fadeIn">
              <div className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white">Thank You For Your Review!</h4>
              <p className="text-xs text-neutral-300">
                Your feedback has been submitted and added to <strong className="text-white">The Digital GuruJi</strong> wall of client success stories.
              </p>
              <button
                onClick={handleDone}
                id="done-review-btn"
                className="w-full py-2.5 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-white"
                    id="review-form-name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Nexus E-Com"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-white"
                    id="review-form-company"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Service Received
                  </label>
                  <select
                    value={serviceUsed}
                    onChange={(e) => setServiceUsed(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none"
                    id="review-form-service"
                  >
                    <option value="Google & Meta Ads">Google & Meta Ads</option>
                    <option value="SEO (Search Engine Optimization)">SEO</option>
                    <option value="Social Media Management">Social Media Management</option>
                    <option value="Website Designing & Development">Website Development</option>
                    <option value="Content Creation">Content Creation</option>
                    <option value="Email Marketing">Email Marketing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Star Rating
                  </label>
                  <div className="flex items-center space-x-1 pt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="focus:outline-none"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating
                              ? 'text-white fill-white'
                              : 'text-neutral-700'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-white ml-2">{rating}.0 / 5.0</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Your Review / Experience *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe how The Digital GuruJi helped grow your business, leads, or sales..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 text-white rounded-lg p-3 text-xs focus:outline-none focus:border-white resize-none"
                  id="review-form-text"
                />
              </div>

              <button
                type="submit"
                id="submit-review-btn"
                className="w-full py-2.5 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-all shadow-lg"
              >
                Submit Review
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
