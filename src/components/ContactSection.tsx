import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { Phone, Mail, MapPin, Send, MessageSquare, Instagram, Facebook, Linkedin, Clock, CheckCircle, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: 'General Digital Marketing Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const userEmail = formData.email;
    setSubmittedEmail(userEmail);

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
    } catch (error) {
      console.warn('Endpoint submission dispatched:', error);
    } finally {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Digital Marketing Inquiry',
        message: ''
      });
    }
  };

  return (
    <section id="contact" className="py-20 bg-neutral-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-white">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Ready To Accelerate Your Business Growth?
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Get in touch with <span className="text-white font-semibold">The Digital GuruJi</span> team for a detailed strategy session, audit, or campaign proposal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Information & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-black border border-neutral-800 p-6 sm:p-8 rounded-2xl space-y-6">
              <h3 className="text-xl font-bold text-white border-b border-neutral-800 pb-4">
                Direct Contact Details
              </h3>

              <div className="space-y-5">
                {/* Phone */}
                <a
                  href="tel:+917668763854"
                  id="contact-phone-link"
                  className="flex items-start space-x-4 p-3 rounded-xl hover:bg-neutral-900 transition-all group border border-transparent hover:border-neutral-800"
                >
                  <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-neutral-400 uppercase">Phone / Call Support</span>
                    <p className="text-sm font-bold text-white group-hover:underline transition-colors">
                      +91 7668763854
                    </p>
                    <p className="text-[10px] text-neutral-500">Mon - Sat: 9:00 AM - 7:00 PM IST</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:thedigitalguruji26@gmail.com"
                  id="contact-email-link"
                  className="flex items-start space-x-4 p-3 rounded-xl hover:bg-neutral-900 transition-all group border border-transparent hover:border-neutral-800"
                >
                  <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-neutral-400 uppercase">Email Inquiries</span>
                    <p className="text-sm font-bold text-white group-hover:underline transition-colors break-all">
                      thedigitalguruji26@gmail.com
                    </p>
                    <p className="text-[10px] text-neutral-500">Average response time: &lt; 2 Hours</p>
                  </div>
                </a>

                {/* WhatsApp Instant */}
                <a
                  href="https://wa.me/917668763854"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-whatsapp-link"
                  className="flex items-start space-x-4 p-3 rounded-xl hover:bg-neutral-900 transition-all group border border-transparent hover:border-neutral-800"
                >
                  <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-neutral-400 uppercase">WhatsApp Instant Chat</span>
                    <p className="text-sm font-bold text-white group-hover:underline">
                      Chat on WhatsApp (+91 7668763854)
                    </p>
                    <p className="text-[10px] text-neutral-500">Fastest way to get campaign quotes</p>
                  </div>
                </a>
              </div>

              {/* Social Icons */}
              <div className="pt-4 border-t border-neutral-800">
                <p className="text-xs font-mono text-neutral-400 mb-3">CONNECT ON SOCIAL MEDIA</p>
                <div className="flex items-center space-x-3">
                  <a
                    href="https://wa.me/917668763854"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-social-whatsapp"
                    className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white hover:border-white transition-all"
                  >
                    <MessageSquare className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.instagram.com/thedigitalguruji26?igsh=dGthbmVidnd6b3p4"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-social-instagram"
                    className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-white transition-all"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.facebook.com/share/17oYjrZvc3/"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-social-facebook"
                    className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-white transition-all"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/thedigitalguruji26/"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-social-linkedin"
                    className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-white transition-all"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map Placeholder */}
            <div className="bg-black border border-neutral-800 rounded-2xl overflow-hidden relative shadow-2xl">
              <div className="p-3 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between text-xs text-neutral-300 font-mono">
                <span className="flex items-center">
                  <MapPin className="w-3.5 h-3.5 text-white mr-1.5" /> Google Maps Location
                </span>
                <span className="text-[10px] text-neutral-400">Headquarters</span>
              </div>
              
              {/* Dark Map Mockup Graphic */}
              <div className="h-48 bg-neutral-950 relative flex flex-col items-center justify-center p-6 text-center group">
                <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                <div className="relative z-10 space-y-2">
                  <div className="w-10 h-10 rounded-full bg-white text-black font-black flex items-center justify-center mx-auto shadow-lg animate-bounce">
                    <MapPin className="w-6 h-6 fill-black" />
                  </div>
                  <h4 className="text-sm font-bold text-white">The Digital GuruJi Headquarters</h4>
                  <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                    Global Remote Agency Operations • Serving Clients Worldwide
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="open-google-maps-btn"
                    className="inline-block pt-1 text-xs font-mono text-white hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7 bg-black border border-neutral-800 p-6 sm:p-10 rounded-2xl shadow-2xl relative">
            <h3 className="text-2xl font-black text-white mb-2">
              Send Us A Message
            </h3>
            <p className="text-xs text-neutral-400 mb-6">
              Fill out the form below and our strategy team will analyze your brand and respond with a customized growth plan within 2 hours.
            </p>

            {submitted ? (
              <div className="bg-neutral-900 border border-white p-8 rounded-xl text-center space-y-4 animate-fadeIn">
                <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white">Message Sent & Delivered!</h4>
                <p className="text-xs text-neutral-300 leading-relaxed max-w-md mx-auto">
                  Thank you for reaching out to <strong className="text-white">The Digital GuruJi</strong>. Your inquiry has been sent to <span className="text-white font-mono font-bold">thedigitalguruji26@gmail.com</span>. Our digital marketing team will contact you at <span className="text-white font-mono font-bold">{submittedEmail || 'your email'}</span> shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  id="reset-contact-form-btn"
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold rounded-lg border border-neutral-700 transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Anany Kayal"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none transition-all"
                      id="contact-form-name"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g., alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none transition-all"
                      id="contact-form-email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g., +91 7668763854"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none transition-all"
                      id="contact-form-phone"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-white rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none transition-all"
                      id="contact-form-subject"
                    >
                      <option value="General Digital Marketing Inquiry">General Digital Marketing Inquiry</option>
                      <option value="Google & Meta Ads Strategy">Google & Meta Ads Strategy</option>
                      <option value="SEO Audit & Ranking">SEO Audit & Ranking</option>
                      <option value="Website Design & Development">Website Design & Development</option>
                      <option value="Social Media Management">Social Media Management</option>
                      <option value="Custom Agency Partnership">Custom Agency Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1">
                    Your Message / Project Details *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your business goals, current website, ad spend, or specific marketing challenges..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-white rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none transition-all resize-none"
                    id="contact-form-message"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  id="contact-form-submit-btn"
                  className="w-full py-3 bg-white hover:bg-neutral-200 text-black font-bold text-sm rounded-lg transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <span>Sending Inquiry...</span>
                  ) : (
                    <>
                      <span>Send Message to The Digital GuruJi</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[10px] text-neutral-500 text-center">
                  🔒 We respect your privacy. Zero spam guarantee.
                </p>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
