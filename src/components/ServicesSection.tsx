import React, { useState } from 'react';
import { Service } from '../types';
import { servicesData } from '../data/servicesData';
import { Share2, Search, PenTool, TrendingUp, Layout, Mail, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (service: Service) => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onBookService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Share2':
        return <Share2 className="w-6 h-6 text-white" />;
      case 'Search':
        return <Search className="w-6 h-6 text-white" />;
      case 'PenTool':
        return <PenTool className="w-6 h-6 text-white" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-white" />;
      case 'Layout':
        return <Layout className="w-6 h-6 text-white" />;
      case 'Mail':
        return <Mail className="w-6 h-6 text-white" />;
      default:
        return <Sparkles className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-neutral-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-white">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR CORE EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Comprehensive Digital Growth Solutions
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Every service at <span className="text-white font-semibold">The Digital GuruJi</span> is engineered with data precision, high-converting copy, and measurable ROI.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-black border border-neutral-800 hover:border-neutral-500 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black group relative overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Icon & Title */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:border-white transition-all">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-neutral-900 text-neutral-300 px-2.5 py-1 rounded border border-neutral-800">
                    {service.timeline}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neutral-200 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                {/* Key Deliverables Highlight */}
                <div className="space-y-1.5 py-3 border-t border-b border-neutral-900 mb-6">
                  {service.deliverables.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-center text-xs text-neutral-300">
                      <CheckCircle className="w-3.5 h-3.5 text-white mr-2 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectService(service)}
                    id={`service-learn-more-${service.id}`}
                    className="w-full text-center py-2 px-3 bg-neutral-900 hover:bg-neutral-800 text-white font-medium text-xs rounded-lg border border-neutral-700 transition-all"
                  >
                    Learn More
                  </button>

                  <button
                    onClick={() => onBookService(service.title)}
                    id={`service-book-now-${service.id}`}
                    className="w-full text-center py-2 px-3 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-all"
                  >
                    Book Service
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center sm:flex sm:items-center sm:justify-between sm:text-left">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white">Need a Customized Marketing Package?</h4>
            <p className="text-xs text-neutral-400">We combine multi-channel ad management, web design, and SEO tailored to your business goals.</p>
          </div>
          <button
            onClick={() => onBookService('Custom Marketing Growth Strategy')}
            id="services-custom-package-btn"
            className="mt-4 sm:mt-0 inline-flex items-center px-5 py-2.5 bg-white text-black hover:bg-neutral-200 font-bold text-xs rounded-lg transition-all"
          >
            <span>Request Custom Growth Blueprint</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>

      </div>
    </section>
  );
};
