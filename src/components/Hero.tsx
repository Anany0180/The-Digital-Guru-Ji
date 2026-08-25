import React, { useState } from 'react';
import { Sparkles, ArrowRight, TrendingUp, ShieldCheck, Star, Users, Target, BarChart2, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onExploreServices }) => {
  // Campaign Growth Estimator Widget state
  const [dailyBudget, setDailyBudget] = useState<number>(1000); // ₹1000 per day default
  const [industry, setIndustry] = useState<string>('ecommerce');

  // Metrics based on industry category
  const categoryData: Record<string, { imprPerRupee: number; viewsPerRupee: number; avgLeadCost: number }> = {
    ecommerce: { imprPerRupee: 20, viewsPerRupee: 15, avgLeadCost: 150 },   // ₹1,000/day => 20,000 impr, 15,000 views
    b2b: { imprPerRupee: 18, viewsPerRupee: 14, avgLeadCost: 450 },         // ₹1,000/day => 18,000 impr, 14,000 views
    realestate: { imprPerRupee: 16, viewsPerRupee: 12, avgLeadCost: 800 },  // ₹1,000/day => 16,000 impr, 12,000 views
    local: { imprPerRupee: 22, viewsPerRupee: 16, avgLeadCost: 120 }        // ₹1,000/day => 22,000 impr, 16,000 views
  };

  const currentCat = categoryData[industry] || categoryData['ecommerce'];
  
  // Daily & Monthly Calculations
  const dailyImpressions = Math.round(dailyBudget * currentCat.imprPerRupee);
  const monthlyImpressions = dailyImpressions * 30;
  
  const dailyViews = Math.round(dailyBudget * currentCat.viewsPerRupee);
  const monthlyViews = dailyViews * 30;

  const monthlyBudget = dailyBudget * 30;
  const projectedLeads = Math.round(monthlyBudget / currentCat.avgLeadCost);

  return (
    <section id="home" className="relative pt-32 sm:pt-36 md:pt-40 lg:pt-44 pb-16 md:pb-24 overflow-hidden bg-black text-white">
      {/* Background Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      {/* Ambient radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 font-mono tracking-wide">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              <span>THE DIGITAL GURUJI • RESULTS-FIRST MARKETING AGENCY</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] font-sans">
              Transforming Clicks Into <span className="text-white underline underline-offset-8 decoration-neutral-500">Revenue</span> & Market Dominance.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              We eliminate marketing guesswork. High-performance Social Media Management, Meta & Google Ads, Precision SEO, and High-Speed Web Engineering built to scale ambitious brands.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
              <button
                onClick={onOpenConsultation}
                id="hero-primary-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-bold text-black bg-white hover:bg-neutral-200 active:scale-95 rounded-lg shadow-xl transition-all cursor-pointer group"
              >
                <span>Book a Free Demo Consultation</span>
                <Sparkles className="w-4 h-4 ml-2 text-black group-hover:rotate-12 transition-transform" />
              </button>

              <button
                onClick={onExploreServices}
                id="hero-secondary-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 rounded-lg transition-all cursor-pointer group"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-neutral-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center lg:text-left">
              <div>
                <p className="text-2xl font-black text-white font-mono">10+</p>
                <p className="text-xs text-neutral-400 font-medium">Trusted Clients</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white font-mono">50+</p>
                <p className="text-xs text-neutral-400 font-medium">Active Campaigns</p>
              </div>
              <div>
                <div className="flex items-center justify-center lg:justify-start text-white space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-white text-white" />
                  ))}
                  <span className="text-white text-xs font-bold ml-1">4.9★</span>
                </div>
                <p className="text-xs text-neutral-400 font-medium">Verified Client Rating</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white font-mono">1+</p>
                <p className="text-xs text-neutral-400 font-medium">Years Operational Experience</p>
              </div>
            </div>
          </div>

          {/* Right Interactive ROI Calculator Widget */}
          <div className="lg:col-span-5">
            <div className="bg-neutral-900/90 border border-neutral-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl relative group hover:border-neutral-700 transition-all">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                      Growth Estimator
                    </h3>
                    <p className="text-[11px] text-neutral-400">Estimate your digital ad campaign return</p>
                  </div>
                </div>
                <span className="text-[10px] bg-neutral-800 text-white border border-neutral-700 px-2 py-0.5 rounded font-mono">
                  LIVE ESTIMATOR
                </span>
              </div>

              {/* Controls */}
              <div className="space-y-4 py-4">
                {/* Category selector */}
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Select your business category:
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-700 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-white font-medium"
                    id="hero-calculator-industry-select"
                  >
                    <option value="ecommerce">E Commerce & D2C Brands</option>
                    <option value="b2b">B2B Saas & Professional Services</option>
                    <option value="realestate">Real Estate & High- Ticket Services</option>
                    <option value="local">Local Businesses & Healthcare</option>
                  </select>
                </div>

                {/* Daily Ad Budget Slider */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="text-neutral-300 font-medium">Daily Ad Budget:</span>
                    <div className="text-right">
                      <span className="font-mono text-base font-bold text-white">
                        ₹{dailyBudget.toLocaleString('en-IN')}<span className="text-xs text-neutral-400 font-normal">/day</span>
                      </span>
                      <span className="text-[10px] text-neutral-400 block font-mono">
                        (~₹{monthlyBudget.toLocaleString('en-IN')}/mo)
                      </span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="500"
                    value={dailyBudget}
                    onChange={(e) => setDailyBudget(Number(e.target.value))}
                    className="w-full accent-white bg-neutral-800 h-2 rounded-lg cursor-pointer"
                    id="hero-calculator-spend-slider"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-500 font-mono mt-1">
                    <span>₹1,000/day</span>
                    <span>₹10,000/day</span>
                    <span>₹50,000/day</span>
                  </div>
                </div>

                {/* Calculated Results Grid */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  {/* Ads Views Box */}
                  <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800 space-y-0.5">
                    <p className="text-[11px] text-neutral-400 font-medium flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1 text-white" /> Est. Ads Views
                    </p>
                    <p className="text-lg font-black text-white font-mono">
                      ~{dailyViews.toLocaleString('en-IN')} <span className="text-xs text-neutral-400 font-normal">/day</span>
                    </p>
                    <p className="text-[10px] text-neutral-400 font-mono">
                      (~{monthlyViews >= 100000 
                        ? `${(monthlyViews / 100000).toFixed(2)} Lakh` 
                        : monthlyViews.toLocaleString('en-IN')} /mo)
                    </p>
                  </div>

                  {/* Impressions Box */}
                  <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800 space-y-0.5">
                    <p className="text-[11px] text-neutral-400 font-medium flex items-center">
                      <BarChart2 className="w-3 h-3 mr-1 text-white" /> Est. Impressions
                    </p>
                    <p className="text-lg font-black text-white font-mono">
                      ~{dailyImpressions.toLocaleString('en-IN')} <span className="text-xs text-neutral-400 font-normal">/day</span>
                    </p>
                    <p className="text-[10px] text-neutral-400 font-mono">
                      (~{monthlyImpressions >= 100000 
                        ? `${(monthlyImpressions / 100000).toFixed(2)} Lakh` 
                        : monthlyImpressions.toLocaleString('en-IN')} /mo)
                    </p>
                  </div>
                </div>

                {/* Additional Row: Projected Leads & Est Cost Per View */}
                <div className="p-3 bg-neutral-950/60 rounded-xl border border-neutral-800/80 flex items-center justify-between text-xs text-neutral-300">
                  <span className="flex items-center text-neutral-400">
                    <Target className="w-3.5 h-3.5 text-white mr-1.5" /> Projected Monthly Leads:
                  </span>
                  <span className="font-mono font-bold text-white">~{projectedLeads.toLocaleString('en-IN')} Leads</span>
                </div>
              </div>

              {/* Bottom Callout in Calculator */}
              <button
                onClick={onOpenConsultation}
                id="hero-calculator-claim-btn"
                className="w-full text-center py-2.5 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-all flex items-center justify-center space-x-1"
              >
                <span>Unlock This Strategy in a Free Demo Call</span>
                <ArrowRight className="w-3.5 h-3.5 text-black" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
