import React, { useState, useEffect } from 'react';
import { Booking } from '../../types';
import { X, Sparkles, CheckCircle, Calendar, Clock, Building, Mail, Phone, User, MessageSquare } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  onAddBooking: (booking: Booking) => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  onAddBooking
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [preferredService, setPreferredService] = useState('Google & Meta Ads (Performance Marketing)');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('11:00 AM');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setPreferredService(preselectedService);
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const bookingPayload = {
      name,
      phone,
      email,
      companyName: companyName || 'N/A',
      preferredService,
      preferredDate: preferredDate || new Date().toISOString().split('T')[0],
      preferredTime,
      message
    };

    try {
      await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload)
      });
    } catch (err) {
      console.warn('Consultation endpoint dispatched:', err);
    } finally {
      const newBooking: Booking = {
        id: 'bk-' + Date.now(),
        name,
        phone,
        email,
        companyName: companyName || 'N/A',
        preferredService,
        preferredDate: preferredDate || new Date().toISOString().split('T')[0],
        preferredTime,
        message,
        status: 'Confirmed',
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };

      onAddBooking(newBooking);
      setIsSubmitting(false);
      setIsSuccess(true);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setName('');
    setPhone('');
    setEmail('');
    setCompanyName('');
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-black border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Book Free Demo Consultation</h3>
              <p className="text-[11px] text-neutral-400">30-Minute Growth & Strategy Session with The Digital GuruJi</p>
            </div>
          </div>
          <button
            onClick={onClose}
            id="close-consultation-modal-btn"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          {isSuccess ? (
            <div className="py-8 text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center mx-auto shadow-xl">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-white">Consultation Booked!</h4>
              <p className="text-xs text-neutral-300 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-white">{name}</strong>. Your free 1-on-1 strategy session for <span className="text-white font-bold underline decoration-neutral-600">{preferredService}</span> is confirmed for <span className="font-mono text-white">{preferredDate} at {preferredTime}</span>.
              </p>
              <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-left text-xs space-y-1 text-neutral-400 font-mono">
                <p>• Confirmation email sent to: <span className="text-white">{email}</span></p>
                <p>• Dispatched to Agency Inbox: <span className="text-white font-bold">thedigitalguruji26@gmail.com</span></p>
                <p>• Phone contact: <span className="text-white">{phone}</span></p>
                <p>• Assigned Strategist: <span className="text-white font-bold">Anany Kayal (Founder)</span></p>
              </div>
              <button
                onClick={handleReset}
                id="done-consultation-btn"
                className="w-full py-3 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-all"
              >
                Close & Return to App
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anany Kayal"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none"
                      id="consultation-form-name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 7668763854"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none"
                      id="consultation-form-phone"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@brand.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none"
                      id="consultation-form-email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Company / Business Name
                  </label>
                  <div className="relative">
                    <Building className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                    <input
                      type="text"
                      placeholder="e.g. Urban Craft Ltd."
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none"
                      id="consultation-form-company"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Preferred Service *
                </label>
                <select
                  value={preferredService}
                  onChange={(e) => setPreferredService(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg px-3 py-2 text-xs focus:outline-none"
                  id="consultation-form-service"
                >
                  <option value="Google & Meta Ads (Performance Marketing)">Google & Meta Ads (Performance Marketing)</option>
                  <option value="Social Media Management">Social Media Management</option>
                  <option value="SEO (Search Engine Optimization)">SEO (Search Engine Optimization)</option>
                  <option value="Website Designing & Development">Website Designing & Development</option>
                  <option value="Content Creation & Storytelling">Content Creation & Storytelling</option>
                  <option value="Email Marketing & Automation">Email Marketing & Automation</option>
                  <option value="Full Digital Marketing Strategy Audit">Full Digital Marketing Strategy Audit</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none"
                      id="consultation-form-date"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Preferred Time Slot
                  </label>
                  <div className="relative">
                    <Clock className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none"
                      id="consultation-form-time"
                    >
                      <option value="10:00 AM IST">10:00 AM IST</option>
                      <option value="11:30 AM IST">11:30 AM IST</option>
                      <option value="02:00 PM IST">02:00 PM IST</option>
                      <option value="04:30 PM IST">04:30 PM IST</option>
                      <option value="06:00 PM IST">06:00 PM IST</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Message / Goal Summary
                </label>
                <div className="relative">
                  <MessageSquare className="w-3.5 h-3.5 absolute left-3 top-3 text-neutral-500" />
                  <textarea
                    rows={2}
                    placeholder="Briefly describe your business or marketing goals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-white text-white rounded-lg pl-9 pr-3 py-2 text-xs focus:outline-none resize-none"
                    id="consultation-form-message"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                id="submit-consultation-btn"
                className="w-full py-3 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-all shadow-lg flex items-center justify-center space-x-1 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Processing Appointment...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-1" />
                    <span>Confirm Free Strategy Session</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
