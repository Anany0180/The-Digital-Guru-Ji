import React from 'react';
import { Service } from '../../types';
import { X, CheckCircle2, Clock, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-black border-b border-neutral-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider">
              Service Deep-Dive
            </span>
            <h3 className="text-xl font-bold text-white">{service.title}</h3>
          </div>
          <button
            onClick={onClose}
            id="close-service-modal-btn"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          <p className="text-sm text-neutral-300 leading-relaxed">
            {service.fullDesc}
          </p>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-black p-3.5 rounded-xl border border-neutral-800">
              <span className="text-[10px] text-neutral-400 font-mono block uppercase">Proven Result Metric</span>
              <p className="text-sm font-bold text-white mt-0.5">{service.results}</p>
            </div>

            <div className="bg-black p-3.5 rounded-xl border border-neutral-800">
              <span className="text-[10px] text-neutral-400 font-mono block uppercase">Timeline & Structure</span>
              <p className="text-sm font-bold text-white mt-0.5">{service.timeline}</p>
            </div>
          </div>

          {/* Deliverables List */}
          <div>
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-3 flex items-center">
              <Sparkles className="w-3.5 h-3.5 text-white mr-1.5" /> Key Agency Deliverables Included
            </h4>
            <div className="space-y-2">
              {service.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-2.5 p-2.5 rounded-lg bg-black border border-neutral-800 text-xs text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ideal for box */}
          <div className="p-4 bg-neutral-900/60 rounded-xl border border-neutral-800 text-xs text-neutral-300 space-y-1">
            <p className="font-bold text-white">Ideal For:</p>
            <p className="text-neutral-400">{service.idealFor}</p>
          </div>

          {/* CTA */}
          <div className="pt-2 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button
              onClick={() => {
                onClose();
                onBookService(service.title);
              }}
              id={`service-modal-book-btn-${service.id}`}
              className="flex-1 py-3 bg-white hover:bg-neutral-200 text-black font-bold text-xs rounded-lg transition-all flex items-center justify-center space-x-1"
            >
              <span>Book This Service ({service.title})</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            <button
              onClick={onClose}
              id="service-modal-back-btn"
              className="py-3 px-4 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 font-semibold text-xs rounded-lg border border-neutral-700"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
