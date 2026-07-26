import React from 'react';
import { Phone, Sparkles } from 'lucide-react';

interface MobileStickyCTAProps {
  onOpenConsultation: () => void;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({ onOpenConsultation }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-black/95 border-t border-neutral-800 p-3 shadow-2xl backdrop-blur-md flex items-center space-x-2">
      <a
        href="tel:+917668763854"
        id="mobile-sticky-call-btn"
        className="flex-1 py-2.5 bg-neutral-900 border border-neutral-700 hover:bg-neutral-800 text-white font-semibold text-xs rounded-lg flex items-center justify-center space-x-1.5"
      >
        <Phone className="w-3.5 h-3.5 text-white" />
        <span>Call Now</span>
      </a>

      <button
        onClick={onOpenConsultation}
        id="mobile-sticky-demo-btn"
        className="flex-[2] py-2.5 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg shadow-lg flex items-center justify-center space-x-1.5"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>Book Free Demo Call</span>
      </button>
    </div>
  );
};
