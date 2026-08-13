import React, { useState, useEffect } from 'react';
import { X, Mail, Phone, Calendar, User, CheckCircle2, AlertCircle, Send, RefreshCw, Download, Inbox, MessageSquare, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';

export interface SavedLead {
  id: string;
  type: 'contact' | 'consultation';
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  companyName?: string;
  preferredService?: string;
  preferredDate?: string;
  preferredTime?: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'archived';
  deliveryStatus?: string;
}

interface LeadsInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeadsInboxModal: React.FC<LeadsInboxModalProps> = ({ isOpen, onClose }) => {
  const [leads, setLeads] = useState<SavedLead[]>([]);
  const [loading, setLoading] = useState(false);
  const [activationLoading, setActivationLoading] = useState(false);
  const [activationMsg, setActivationMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'contact' | 'consultation'>('all');
  const [testLeadLoading, setTestLeadLoading] = useState(false);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/leads');
      const data = await res.json();
      if (data && data.leads) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.warn('Could not fetch stored leads:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLeads();
    }
  }, [isOpen]);

  const triggerActivationPing = async () => {
    setActivationLoading(true);
    setActivationMsg(null);
    try {
      const res = await fetch('/api/activate-email', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setActivationMsg("Activation email triggered! Open your inbox at thedigitalguruji26@gmail.com (check Spam/Promotions too) and click 'Activate Form' from FormSubmit.");
      } else {
        setActivationMsg("Ping dispatched. Please check inbox at thedigitalguruji26@gmail.com");
      }
    } catch (err) {
      setActivationMsg("Dispatched activation ping. Check inbox at thedigitalguruji26@gmail.com");
    } finally {
      setActivationLoading(false);
    }
  };

  const sendTestLead = async () => {
    setTestLeadLoading(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Test Client (Anany Kayal)',
          email: 'thedigitalguruji26@gmail.com',
          phone: '+91 7668763854',
          subject: 'Lead Delivery Verification',
          message: 'This is a test lead sent from your website control panel to verify contact form delivery.'
        })
      });
      await fetchLeads();
    } catch (err) {
      console.error(err);
    } finally {
      setTestLeadLoading(false);
    }
  };

  if (!isOpen) return null;

  const filteredLeads = leads.filter(lead => {
    if (activeTab === 'all') return true;
    return lead.type === activeTab;
  });

  const exportCSV = () => {
    if (leads.length === 0) return;
    const headers = ['ID', 'Type', 'Name', 'Email', 'Phone', 'Subject/Service', 'Message', 'Date'];
    const rows = leads.map(l => [
      l.id,
      l.type,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.email.replace(/"/g, '""')}"`,
      `"${(l.phone || '').replace(/"/g, '""')}"`,
      `"${(l.subject || l.preferredService || '').replace(/"/g, '""')}"`,
      `"${l.message.replace(/"/g, '""')}"`,
      new Date(l.createdAt).toLocaleString()
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `digital_guruji_leads_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl relative max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-black border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white relative">
              <Inbox className="w-5 h-5" />
              {leads.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {leads.length}
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white tracking-wide">Agency Leads Inbox & Delivery Center</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Live Tracker</span>
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                Target Email: <strong className="text-white">thedigitalguruji26@gmail.com</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={fetchLeads}
              disabled={loading}
              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors border border-neutral-800 text-xs flex items-center space-x-1"
              title="Refresh Leads"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors"
              aria-label="Close Leads Inbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Email Setup / Activation Banner */}
        <div className="p-4 bg-neutral-900/90 border-b border-neutral-800 space-y-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <p className="text-white font-bold">
                  Why emails might be pending in your inbox:
                </p>
                <p className="text-neutral-400 leading-relaxed">
                  FormSubmit requires a <strong>one-time activation click</strong> sent to <span className="text-amber-300 font-mono font-semibold">thedigitalguruji26@gmail.com</span> for the first submission. Once activated, every website lead is instantly emailed to you!
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={triggerActivationPing}
                disabled={activationLoading}
                className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{activationLoading ? 'Sending Ping...' : 'Trigger Activation Link'}</span>
              </button>
              <button
                onClick={sendTestLead}
                disabled={testLeadLoading}
                className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>{testLeadLoading ? 'Sending...' : 'Send Test Lead'}</span>
              </button>
            </div>
          </div>

          {activationMsg && (
            <div className="p-2.5 bg-amber-950/60 border border-amber-800/80 rounded-lg text-xs text-amber-200 flex items-center space-x-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
              <span>{activationMsg}</span>
            </div>
          )}
        </div>

        {/* Filter Bar & Export */}
        <div className="px-6 py-3 bg-black border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'all'
                  ? 'bg-white text-black font-bold'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              All Leads ({leads.length})
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'contact'
                  ? 'bg-white text-black font-bold'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              Contact Messages ({leads.filter(l => l.type === 'contact').length})
            </button>
            <button
              onClick={() => setActiveTab('consultation')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'consultation'
                  ? 'bg-white text-black font-bold'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white'
              }`}
            >
              Strategy Bookings ({leads.filter(l => l.type === 'consultation').length})
            </button>
          </div>

          <button
            onClick={exportCSV}
            disabled={leads.length === 0}
            className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-colors disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>

        {/* Leads List Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {filteredLeads.length === 0 ? (
            <div className="py-12 text-center space-y-3 bg-neutral-900/40 rounded-2xl border border-dashed border-neutral-800">
              <Inbox className="w-10 h-10 text-neutral-600 mx-auto" />
              <h4 className="text-sm font-bold text-neutral-300">No Leads Recorded Yet</h4>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                Any message submitted via the website contact form or strategy consultation modal will appear here instantly!
              </p>
              <button
                onClick={sendTestLead}
                disabled={testLeadLoading}
                className="px-4 py-2 bg-white text-black font-bold text-xs rounded-lg hover:bg-neutral-200 transition-colors inline-flex items-center space-x-2"
              >
                <span>Generate Test Lead</span>
              </button>
            </div>
          ) : (
            filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="p-5 bg-neutral-900/90 border border-neutral-800 rounded-xl space-y-3 hover:border-neutral-700 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider ${
                      lead.type === 'consultation'
                        ? 'bg-purple-950 text-purple-300 border border-purple-800'
                        : 'bg-blue-950 text-blue-300 border border-blue-800'
                    }`}>
                      {lead.type === 'consultation' ? '🔥 Strategy Booking' : '💬 Contact Message'}
                    </span>
                    <span className="text-[11px] text-neutral-500 font-mono">
                      {new Date(lead.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 text-xs">
                    <a
                      href={`mailto:${lead.email}?subject=Re: ${encodeURIComponent(lead.subject || 'The Digital GuruJi Inquiry')}`}
                      className="px-3 py-1 bg-white text-black hover:bg-neutral-200 font-bold rounded-lg transition-colors flex items-center space-x-1"
                    >
                      <Mail className="w-3 h-3" />
                      <span>Reply via Email</span>
                    </a>
                    {lead.phone && (
                      <a
                        href={`tel:${lead.phone}`}
                        className="px-2.5 py-1 bg-neutral-800 text-neutral-200 hover:text-white hover:bg-neutral-700 rounded-lg transition-colors flex items-center space-x-1 font-mono"
                      >
                        <Phone className="w-3 h-3" />
                        <span>Call</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Main Client Info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-neutral-500 block text-[10px] uppercase font-mono">Client Name</span>
                    <span className="font-bold text-white text-sm">{lead.name}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[10px] uppercase font-mono">Email Address</span>
                    <span className="font-mono text-neutral-200">{lead.email}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block text-[10px] uppercase font-mono">Phone Number</span>
                    <span className="font-mono text-neutral-200">{lead.phone || 'Not provided'}</span>
                  </div>
                </div>

                {/* Consultation details if applicable */}
                {lead.type === 'consultation' && (
                  <div className="p-3 bg-black/60 rounded-lg border border-neutral-800/80 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-neutral-500 block text-[10px] font-mono">Company / Project:</span>
                      <span className="text-neutral-300 font-medium">{lead.companyName || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-[10px] font-mono">Service Requested:</span>
                      <span className="text-white font-bold">{lead.preferredService || 'General Strategy'}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-[10px] font-mono">Schedule Preference:</span>
                      <span className="text-neutral-300">{lead.preferredDate} ({lead.preferredTime})</span>
                    </div>
                  </div>
                )}

                {/* Message Body */}
                <div className="p-3 bg-black/80 rounded-lg border border-neutral-800/80 space-y-1">
                  <span className="text-neutral-500 text-[10px] uppercase font-mono block">Message / Inquiry Details:</span>
                  <p className="text-xs text-neutral-300 leading-relaxed whitespace-pre-wrap">
                    {lead.message}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-black border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
          <span>Target Recipient: <strong className="text-white font-mono">thedigitalguruji26@gmail.com</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white text-black font-bold rounded-lg hover:bg-neutral-200 transition-colors"
          >
            Close Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};
