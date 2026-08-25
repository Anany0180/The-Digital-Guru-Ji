import React from 'react';
import { Target, Compass, Award, Shield, Zap, Sparkles, Linkedin, Instagram, Facebook, Globe, Check } from 'lucide-react';

interface AboutSectionProps {
  onOpenConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="about" className="py-20 bg-black text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-white">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR AGENCY STORY & LEADERSHIP</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            About The Digital GuruJi
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Founded with a conviction that digital marketing should be measurable, transparent, and undeniably profitable.
          </p>
        </div>

        {/* Agency Story & Mission Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              Bridging Creative Vision & Uncompromising Performance
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed">
              At <span className="text-white font-semibold underline decoration-neutral-600">The Digital GuruJi</span>, we reject passive vanities like superficial impressions and hollow follower counts. We focus on what truly moves the needle: qualified leads, customer acquisitions, high-converting digital storefronts, and sustainable revenue growth.
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Our multidisciplinary team of media buyers, search strategists, web developers, and copywriters work as an extension of your team. Whether you are an ambitious local service provider or a rapidly expanding e-commerce enterprise, we construct growth systems tailored specifically to your market.
            </p>

            {/* Quick Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              {[
                'Data-Driven ROAS Optimization',
                'Transparent Weekly Performance Reports',
                'High-Speed Web Engineering',
                'Dedicated Campaign Manager'
              ].map((pillar, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs text-neutral-200">
                  <div className="w-5 h-5 rounded-full bg-neutral-900 border border-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Agency Highlight Card */}
          <div className="lg:col-span-5 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Award className="w-32 h-32 text-white" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-white font-bold">AGENCY IMPACT</span>
              <h4 className="text-xl font-bold text-white">Why Modern Brands Partner With Us</h4>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded bg-white text-black font-bold flex items-center justify-center text-xs shrink-0 mt-1">
                  01
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Zero Guesswork</h5>
                  <p className="text-xs text-neutral-400">Every campaign is rooted in deep keyword research, buyer psychometrics, and live pixel tracking.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded bg-white text-black font-bold flex items-center justify-center text-xs shrink-0 mt-1">
                  02
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Agile Execution</h5>
                  <p className="text-xs text-neutral-400">We iterate ad creatives and landing pages rapidly to beat ad fatigue and stay ahead of competitors.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded bg-white text-black font-bold flex items-center justify-center text-xs shrink-0 mt-1">
                  03
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Direct Access</h5>
                  <p className="text-xs text-neutral-400">Direct Slack/WhatsApp line with campaign strategists — no sluggish account representative buffers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MEET THE FOUNDER BLOCK */}
        <div className="mb-20 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Founder Avatar / Graphic */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative group">
                <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl bg-neutral-900 border-2 border-white p-1.5 shadow-2xl relative overflow-hidden">
                  <div className="w-full h-full rounded-xl bg-gradient-to-tr from-neutral-950 via-neutral-900 to-neutral-800 flex flex-col items-center justify-center text-center p-4">
                    <div className="w-20 h-20 rounded-full bg-white text-black border border-white flex items-center justify-center text-2xl font-black mb-2 font-mono">
                      AK
                    </div>
                    <span className="text-sm font-bold text-white">Anany Kayal</span>
                    <span className="text-[11px] text-neutral-400">Founder & CEO</span>
                  </div>
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold font-mono px-3 py-1 rounded-full shadow">
                  FOUNDER SPOTLIGHT
                </div>
              </div>

              {/* Founder Social Links */}
              <div className="flex items-center space-x-3 mt-8">
                <a
                  href="https://www.instagram.com/kayalanany_0180?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  id="founder-instagram-link"
                  className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-white transition-all"
                  aria-label="Founder Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61577599301466"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="founder-facebook-link"
                  className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-white transition-all"
                  aria-label="Founder Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ananykayal0180"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="founder-linkedin-link"
                  className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-white transition-all"
                  aria-label="Founder LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Founder Info & Bio */}
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="space-y-1">
                <p className="text-xs font-mono text-white uppercase tracking-wider font-bold">
                  Meet The Founder
                </p>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Anany Kayal
                </h3>
                <p className="text-sm font-semibold text-neutral-400">
                  CEO & Founder, The Digital GuruJi
                </p>
              </div>

              <p className="text-sm text-neutral-300 leading-relaxed">
                "I started <strong className="text-white">The Digital GuruJi</strong> because I was tired of seeing businesses spend thousands on digital marketing agencies only to receive confusing PDF reports that failed to show actual sales or leads."
              </p>

              <p className="text-sm text-neutral-400 leading-relaxed">
                "My vision is simple: empower entrepreneurs and growing businesses with modern digital strategies—whether through profit-driven Meta ads, high-authority Google ranking, or custom lightning-fast websites. When our clients grow, we grow. That principle drives every strategy we deploy."
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-neutral-300">
                <span className="bg-neutral-900 px-3 py-1.5 rounded border border-neutral-800">
                  ⚡ 1-2+ Years Digital Growth Experience
                </span>
                <span className="bg-neutral-900 px-3 py-1.5 rounded border border-neutral-800">
                  📈 20+ Digital Marketing Skills
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* MISSION / VISION / VALUES (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl hover:border-neutral-600 transition-all space-y-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white">
              <Target className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white">Our Mission</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              To deliver end-to-end digital marketing solutions that maximize ROI, build authentic brand loyalty, and scale businesses predictably across global markets.
            </p>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl hover:border-neutral-600 transition-all space-y-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white">Our Vision</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              To become the most trusted digital marketing agency partner for brands worldwide, recognized for engineering innovation, data honesty, and unmatched campaign velocity.
            </p>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 p-6 rounded-2xl hover:border-neutral-600 transition-all space-y-3">
            <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white">
              <Shield className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white">Our Core Values</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Radical transparency, continuous strategy testing, zero fluff reporting, and treating every client's ad budget as if it were our own capital.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
