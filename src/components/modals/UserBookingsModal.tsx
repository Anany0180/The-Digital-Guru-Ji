import React from 'react';
import { User, Booking } from '../../types';
import { X, Calendar, Clock, CheckCircle, Phone, Mail, Sparkles, AlertCircle } from 'lucide-react';

interface UserBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  bookings: Booking[];
  onOpenConsultation: () => void;
}

export const UserBookingsModal: React.FC<UserBookingsModalProps> = ({
  isOpen,
  onClose,
  user,
  bookings,
  onOpenConsultation
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-black border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white text-black font-black flex items-center justify-center text-sm font-mono">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{user.name}</h3>
              <p className="text-xs text-neutral-400">{user.email}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            id="close-user-bookings-modal-btn"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                My Scheduled Consultations ({bookings.length})
              </h4>
              <p className="text-xs text-neutral-400">Track your strategy sessions with The Digital GuruJi team</p>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              id="bookings-modal-new-session-btn"
              className="px-3 py-1.5 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-all flex items-center space-x-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Book New Session</span>
            </button>
          </div>

          {bookings.length === 0 ? (
            <div className="py-12 text-center bg-black border border-neutral-800 rounded-xl space-y-3">
              <Calendar className="w-10 h-10 text-neutral-600 mx-auto" />
              <p className="text-sm font-bold text-neutral-300">No Consultations Scheduled Yet</p>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                Book a free 30-minute growth demo to get a customized ad and SEO audit for your business.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onOpenConsultation();
                }}
                id="empty-bookings-book-now-btn"
                className="px-4 py-2 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg"
              >
                Book Free Consultation
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-black border border-neutral-800 p-5 rounded-xl space-y-3 relative hover:border-neutral-700 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-neutral-400 uppercase">Service Requested</span>
                      <h5 className="text-sm font-bold text-white">{b.preferredService}</h5>
                    </div>
                    <span className="px-2.5 py-1 bg-neutral-900 border border-neutral-700 text-white text-[10px] font-mono font-bold rounded-full flex items-center">
                      <CheckCircle className="w-3 h-3 mr-1" /> {b.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono text-neutral-300 pt-2 border-t border-neutral-900">
                    <div>
                      <span className="text-[10px] text-neutral-500 block font-sans">Date & Time</span>
                      <span className="font-bold">{b.preferredDate} @ {b.preferredTime}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 block font-sans">Phone Contact</span>
                      <span>{b.phone}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 block font-sans">Company</span>
                      <span>{b.companyName}</span>
                    </div>
                  </div>

                  {b.message && (
                    <div className="p-2.5 bg-neutral-900 rounded-lg text-xs text-neutral-400 italic">
                      "{b.message}"
                    </div>
                  )}

                  <div className="text-[10px] text-neutral-500 font-mono text-right pt-1">
                    Booked on: {b.createdAt}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Contact help line */}
          <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
            <span>Need to reschedule? Call our founder directly:</span>
            <a href="tel:+917668763854" className="text-white font-bold hover:underline">
              +91 7668763854
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
