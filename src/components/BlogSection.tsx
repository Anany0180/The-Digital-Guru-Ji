import React, { useState } from 'react';
import { BlogPost } from '../types';
import { blogData } from '../data/blogData';
import { BookOpen, Calendar, Clock, ArrowRight, User, Filter } from 'lucide-react';

interface BlogSectionProps {
  onSelectPost: (post: BlogPost) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onSelectPost }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'SEO', 'Paid Ads', 'Social Media', 'Content', 'Web Dev', 'Strategy'];

  const filteredPosts = selectedCategory === 'All'
    ? blogData
    : blogData.filter(post => post.category === selectedCategory);

  return (
    <section id="blog" className="py-20 bg-neutral-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-white">
            <BookOpen className="w-3.5 h-3.5" />
            <span>INSIGHTS & STRATEGY HUB</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Latest Digital Marketing Intelligence
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Actionable tactics on SEO, Meta Ads, social media growth, and conversion optimization published by Anany Kayal and The Digital GuruJi team.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              id={`blog-category-filter-${category.toLowerCase().replace(' ', '-')}`}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-white text-black font-bold shadow-lg'
                  : 'bg-black text-neutral-300 hover:text-white border border-neutral-800 hover:border-neutral-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              id={`blog-card-${post.id}`}
              className="bg-black border border-neutral-800 hover:border-neutral-600 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl group"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-48 overflow-hidden bg-neutral-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md border border-neutral-700 text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded">
                    {post.category}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-3 text-[11px] text-neutral-400 font-mono">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1 text-white" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1 text-neutral-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-neutral-200 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 border-t border-neutral-900 mt-2 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-neutral-400">
                  <div className="w-6 h-6 rounded-full bg-white text-black font-bold flex items-center justify-center text-[10px]">
                    AK
                  </div>
                  <span className="font-medium text-neutral-300">{post.author.name}</span>
                </div>

                <button
                  onClick={() => onSelectPost(post)}
                  id={`blog-read-more-${post.id}`}
                  className="inline-flex items-center text-xs font-bold text-white hover:underline transition-colors group/btn"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
