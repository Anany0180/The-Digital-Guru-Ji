import React, { useState } from 'react';
import { BlogPost } from '../../types';
import { X, Calendar, Clock, User, Share2, Mail, CheckCircle, BookOpen } from 'lucide-react';

interface BlogReaderModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export const BlogReaderModal: React.FC<BlogReaderModalProps> = ({
  post,
  onClose,
  onOpenConsultation
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!post) return null;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 bg-black border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="bg-white text-black font-bold font-mono text-[10px] px-2 py-0.5 rounded">
              {post.category}
            </span>
            <span className="text-xs text-neutral-400 font-mono">• {post.readTime}</span>
          </div>
          <button
            onClick={onClose}
            id="close-blog-modal-btn"
            className="p-1 rounded text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Article Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Header text */}
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {post.title}
            </h2>

            <div className="flex items-center justify-between text-xs text-neutral-400 pb-4 border-b border-neutral-800">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-white text-black font-bold flex items-center justify-center text-xs">
                  AK
                </div>
                <div>
                  <p className="text-white font-bold">{post.author.name}</p>
                  <p className="text-[10px] text-neutral-500">{post.author.title}</p>
                </div>
              </div>
              <span className="font-mono text-neutral-500">{post.date}</span>
            </div>
          </div>

          {/* Banner image */}
          <div className="h-64 rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          {/* Rendered content */}
          <div className="prose prose-invert max-w-none text-xs sm:text-sm text-neutral-300 leading-relaxed space-y-4 whitespace-pre-line">
            {post.content}
          </div>

          {/* Newsletter / CTA box */}
          <div className="p-6 bg-black border border-neutral-800 rounded-xl space-y-3 mt-8">
            <div className="flex items-center space-x-2 text-white">
              <Mail className="w-4 h-4 text-white" />
              <h4 className="text-sm font-bold text-white">Enjoyed This Marketing Breakdown?</h4>
            </div>
            <p className="text-xs text-neutral-400">
              Subscribe to <strong className="text-white">The Digital GuruJi Weekly Digest</strong> for exclusive ad breakdowns, SEO audits, and conversion hacks.
            </p>

            {subscribed ? (
              <div className="p-2.5 bg-neutral-900 text-white text-xs font-semibold rounded-lg flex items-center border border-neutral-700">
                <CheckCircle className="w-4 h-4 mr-2 text-white" /> You are subscribed to weekly updates!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-neutral-900 border border-neutral-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-white"
                  id="blog-newsletter-email"
                />
                <button
                  type="submit"
                  id="blog-newsletter-submit-btn"
                  className="px-4 py-2 bg-white text-black font-bold text-xs rounded-lg hover:bg-neutral-200 transition-all"
                >
                  Subscribe Free
                </button>
              </form>
            )}

            <div className="pt-2 flex justify-between items-center text-xs">
              <button
                onClick={() => {
                  onClose();
                  onOpenConsultation();
                }}
                id="blog-reader-book-demo-btn"
                className="text-white font-bold underline decoration-neutral-600 hover:text-neutral-300 transition-colors"
              >
                Book a Free Strategy Consultation with Anany Kayal →
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
