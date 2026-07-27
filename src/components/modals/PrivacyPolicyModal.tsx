import React from 'react';
import { X, Shield, Lock, FileText, CheckCircle2, Mail, Phone } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation?: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  isOpen,
  onClose,
  onOpenConsultation
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-black border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">Privacy Policy</h3>
              <p className="text-[10px] text-neutral-400 font-mono">Last Updated: July 2026 • The Digital GuruJi</p>
            </div>
          </div>
          <button
            onClick={onClose}
            id="close-privacy-modal-btn"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
            aria-label="Close Privacy Policy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-neutral-300 text-xs sm:text-sm leading-relaxed">
          
          {/* Summary Box */}
          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-2">
            <div className="flex items-center space-x-2 text-white font-bold text-sm">
              <Lock className="w-4 h-4 text-white" />
              <span>Your Privacy Matters to Us</span>
            </div>
            <p className="text-neutral-400 text-xs">
              At <strong className="text-white">The Digital GuruJi</strong> (founded by Anany Kayal), we respect your privacy and are committed to protecting your personal data when you interact with our website, book growth consultations, or utilize our marketing services.
            </p>
          </div>

          {/* Section 1 */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              1. Information We Collect
            </h4>
            <p>
              We collect information that you voluntarily provide to us when you fill out contact forms, schedule a strategy call, register an account, or request a service audit:
            </p>
            <ul className="list-disc list-inside space-y-1 text-neutral-400 pl-2">
              <li><strong className="text-neutral-200">Contact Details:</strong> Full name, business email address, phone number, and company name.</li>
              <li><strong className="text-neutral-200">Business Details:</strong> Monthly ad spend budgets, project scope, website URLs, and marketing objectives.</li>
              <li><strong className="text-neutral-200">Technical Data:</strong> IP address, browser type, device information, and browsing activity collected via standard cookies.</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              2. How We Use Your Data
            </h4>
            <p>
              The information we collect is strictly utilized to provide and scale our agency services:
            </p>
            <ul className="list-disc list-inside space-y-1 text-neutral-400 pl-2">
              <li>Delivering custom marketing strategies, SEO audits, and performance ad campaigns.</li>
              <li>Contacting you regarding your scheduled strategy consultation calls.</li>
              <li>Improving our website performance, user interface, and content relevance.</li>
              <li>Sending transactional confirmations and project status updates.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              3. Data Protection & Non-Disclosure
            </h4>
            <p>
              We enforce strict confidentiality standards. <strong className="text-white">We do not sell, rent, or trade your personal or business data</strong> to third parties. Data is shared strictly with trusted operational infrastructure partners (such as secure email services and analytics engines) necessary to fulfill our service commitments.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              4. Cookies & Analytics
            </h4>
            <p>
              Our website uses cookies and similar tracking technologies to analyze web traffic and optimize site performance. You can choose to disable cookies through your individual browser settings without affecting your core experience on our site.
            </p>
          </div>

          {/* Section 5 */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              5. Your Data Rights
            </h4>
            <p>
              You maintain full ownership of your personal information. You have the right to:
            </p>
            <ul className="list-disc list-inside space-y-1 text-neutral-400 pl-2">
              <li>Request access to the personal data we hold about you.</li>
              <li>Request corrections or updates to inaccurate information.</li>
              <li>Request full deletion of your personal contact records from our databases.</li>
            </ul>
          </div>

          {/* Section 6 - Contact Info */}
          <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
              Contact Privacy Compliance
            </h4>
            <p className="text-xs text-neutral-400">
              For any questions or privacy inquiries, reach out directly to our team:
            </p>
            <div className="flex flex-col sm:flex-row gap-3 text-xs text-white pt-1">
              <a
                href="mailto:thedigitalguruji26@gmail.com"
                className="inline-flex items-center space-x-2 text-neutral-300 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>thedigitalguruji26@gmail.com</span>
              </a>
              <a
                href="tel:+917668763854"
                className="inline-flex items-center space-x-2 text-neutral-300 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 7668763854</span>
              </a>
            </div>
          </div>

        </div>

        {/* Footer actions */}
        <div className="p-4 bg-black border-t border-neutral-800 flex items-center justify-between">
          <span className="text-[11px] text-neutral-500 font-mono hidden sm:inline">
            © 2026 The Digital GuruJi • All rights reserved
          </span>
          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            {onOpenConsultation && (
              <button
                onClick={() => {
                  onClose();
                  onOpenConsultation();
                }}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                Book Strategy Call
              </button>
            )}
            <button
              onClick={onClose}
              id="privacy-policy-close-action-btn"
              className="px-4 py-2 bg-white hover:bg-neutral-200 text-black text-xs font-bold rounded-lg transition-colors"
            >
              I Understand
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
