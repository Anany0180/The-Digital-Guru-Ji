import React from 'react';
import { Phone, Mail, MessageSquare, Instagram, Facebook, Linkedin, ArrowUp, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenConsultation: () => void;
  onOpenPrivacyPolicy?: () => void;
  onOpenLeadsInbox?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenPrivacyPolicy,
  onOpenLeadsInbox
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white border-t border-neutral-800 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-neutral-800/80">
          
          {/* Brand Column (2 cols wide on desktop) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <span className="text-xl font-black text-white tracking-tight">
                The Digital <span className="text-neutral-400">GuruJi</span>
              </span>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              A results-driven digital marketing agency specializing in Social Media Management, Meta & Google Ads, SEO, and High-Speed Web Development engineered for brand dominance.
            </p>

            {/* Founder Credit Line */}
            <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-lg inline-block">
              <p className="text-xs text-neutral-300 font-medium">
                👑 <span className="text-white font-bold">Founded by Anany Kayal</span>
              </p>
              <p className="text-[10px] text-neutral-500 font-mono">CEO & Founder, The Digital GuruJi</p>
            </div>
          </div>

          {/* Navigation Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              {['home', 'services', 'about', 'blog', 'reviews', 'contact', 'privacy'].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => {
                      if (id === 'privacy' && onOpenPrivacyPolicy) {
                        onOpenPrivacyPolicy();
                      } else {
                        onNavigate(id);
                      }
                    }}
                    id={`footer-nav-${id}`}
                    className="hover:text-white transition-colors capitalize text-left"
                  >
                    {id === 'about' ? 'About Us' : id === 'contact' ? 'Contact Us' : id === 'privacy' ? 'Privacy Policy' : id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Direct Contact
            </h4>
            <div className="space-y-2.5 text-xs text-neutral-300">
              <a
                href="tel:+917668763854"
                id="footer-phone"
                className="flex items-center hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 mr-2 text-white" />
                +91 7668763854
              </a>

              <a
                href="mailto:thedigitalguruji26@gmail.com"
                id="footer-email"
                className="flex items-center hover:text-white transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 mr-2 text-white shrink-0" />
                thedigitalguruji26@gmail.com
              </a>

              <a
                href="https://wa.me/917668763854"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-whatsapp"
                className="flex items-center text-white hover:underline"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-2 shrink-0 text-white" />
                WhatsApp Chat
              </a>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Follow Our Growth
            </h4>
            <p className="text-xs text-neutral-400">Join our social channels for daily marketing insights.</p>
            <div className="flex items-center space-x-2 pt-1">
              <a
                href="https://wa.me/917668763854"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-social-wa"
                className="w-8 h-8 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white hover:border-white transition-all"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/thedigitalguruji26?igsh=dGthbmVidnd6b3p4"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-social-ig"
                className="w-8 h-8 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-white transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/17oYjrZvc3/"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-social-fb"
                className="w-8 h-8 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-white transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/thedigitalguruji26/"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-social-li"
                className="w-8 h-8 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-white transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 space-y-4 sm:space-y-0">
          <div className="flex flex-wrap items-center gap-4">
            <p>© 2026 The Digital GuruJi. All rights reserved.</p>
            {onOpenPrivacyPolicy && (
              <button
                onClick={onOpenPrivacyPolicy}
                id="footer-privacy-btn"
                className="hover:text-white transition-colors underline decoration-neutral-700 underline-offset-4"
              >
                Privacy Policy
              </button>
            )}
            {onOpenLeadsInbox && (
              <button
                onClick={onOpenLeadsInbox}
                id="footer-leads-inbox-btn"
                className="text-neutral-400 hover:text-white transition-colors underline decoration-neutral-700 underline-offset-4 font-mono text-[11px]"
              >
                Agency Leads Inbox
              </button>
            )}
          </div>
          <p className="font-mono text-[11px] text-neutral-400">
            Founded by <span className="text-white font-semibold">Anany Kayal</span>, CEO & Founder
          </p>
          <button
            onClick={scrollToTop}
            id="back-to-top-btn"
            className="flex items-center space-x-1 text-neutral-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
