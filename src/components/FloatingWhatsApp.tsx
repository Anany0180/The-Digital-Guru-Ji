import React from 'react';
import { MessageSquare } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href="https://wa.me/917668763854"
      target="_blank"
      rel="noopener noreferrer"
      id="floating-whatsapp-btn"
      aria-label="Chat on WhatsApp with The Digital GuruJi"
      className="fixed bottom-6 right-6 z-40 bg-neutral-900 hover:bg-white hover:text-black text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group border border-neutral-700"
    >
      <MessageSquare className="w-6 h-6 fill-current" />
      
      {/* Tooltip on Hover */}
      <span className="absolute right-14 bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-md border border-neutral-700 shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Chat with Anany Kayal (+91 7668763854)
      </span>

      {/* Pulse ring animation */}
      <span className="absolute inset-0 rounded-full bg-neutral-700 animate-ping opacity-30 pointer-events-none" />
    </a>
  );
};
