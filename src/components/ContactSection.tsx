import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Building2,
  Calendar
} from 'lucide-react';
import { AGENT_RISHI } from '../data/agent';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    targetLocation: 'Both Santa Monica & Barbara',
    budget: '$5M - $15M',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16 bg-[#FFFDF9]" id="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[11px] uppercase tracking-widest font-bold text-[#8E6B2D] bg-[#F2EAE0] px-3 py-1 rounded-full border border-[#DFCDB6]">
            Confidential Inquiries
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1914] font-bold mt-2">
            Connect With Rishi Yadav
          </h2>
          <p className="text-xs sm:text-sm text-[#7A6A58] mt-1">
            Schedule a private estate tour, discuss confidential off-market inventory, or request property valuation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Agent Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Box */}
            <div className="bg-[#FAF6F0] border-2 border-[#DFCDB6] rounded-3xl p-6 sm:p-8 shadow-xs">
              <h3 className="font-serif text-xl font-bold text-[#2A231C] mb-6">
                Principal Advisory Office
              </h3>

              <div className="space-y-5 text-sm text-[#554637]">
                
                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFDF9] border border-[#DFCDB6] flex items-center justify-center text-[#8E6B2D] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#8C7D6B] block">Office Location</span>
                    <strong className="text-[#2A231C] block">{AGENT_RISHI.officeAddress}</strong>
                    <span className="text-xs text-[#7A6A58]">{AGENT_RISHI.location}</span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#8C7D6B] block">Direct WhatsApp</span>
                    <a 
                      href={AGENT_RISHI.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#25D366] hover:underline block text-base"
                    >
                      {AGENT_RISHI.whatsappNumber}
                    </a>
                    <span className="text-xs text-[#7A6A58]">Available 7 days for verified clientele</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFDF9] border border-[#DFCDB6] flex items-center justify-center text-[#8E6B2D] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#8C7D6B] block">Confidential Email</span>
                    <a 
                      href={`mailto:${AGENT_RISHI.email}`}
                      className="font-semibold text-[#2A231C] hover:text-[#8E6B2D] transition-colors block text-sm"
                    >
                      {AGENT_RISHI.email}
                    </a>
                    <span className="text-xs text-[#7A6A58]">Encrypted private correspondence</span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFDF9] border border-[#DFCDB6] flex items-center justify-center text-[#8E6B2D] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#8C7D6B] block">Office Line</span>
                    <a 
                      href={`tel:${AGENT_RISHI.phone}`}
                      className="font-semibold text-[#2A231C] hover:text-[#8E6B2D] transition-colors block text-sm"
                    >
                      {AGENT_RISHI.phone}
                    </a>
                  </div>
                </div>

              </div>

              {/* Direct WhatsApp Callout Button */}
              <div className="mt-8 pt-6 border-t border-[#E8DFD3]">
                <a
                  href={AGENT_RISHI.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>
            </div>

            {/* Privacy Guarantee */}
            <div className="bg-[#FFF8EE] border border-[#DFCDB6] rounded-2xl p-4 flex items-center gap-3 text-xs text-[#7A5B22]">
              <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
              <span>
                All inquiries are protected by strict California Non-Disclosure &amp; Brokerage Confidentiality Standards.
              </span>
            </div>

          </div>

          {/* Right Column: Inquiries Form */}
          <div className="lg:col-span-7 bg-[#FAF6F0] border-2 border-[#DFCDB6] rounded-3xl p-6 sm:p-10 shadow-xs">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mx-auto mb-4 border border-[#A5D6A7]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#2A231C] mb-2">
                  Inquiry Received with Priority
                </h3>
                <p className="text-sm text-[#5E5041] max-w-md mx-auto mb-6">
                  Thank you, <strong>{formData.name || 'valued client'}</strong>. Rishi Yadav’s executive team will review your requirements and reach out via {formData.phone || formData.email} within 2 hours.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-xl bg-[#8E6B2D] text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Send Another Note
                  </button>
                  <a
                    href={AGENT_RISHI.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Immediately</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#2A231C] mb-1">
                  Private Estate Showing &amp; Advisory Form
                </h3>
                <p className="text-xs text-[#7A6A58] mb-6">
                  Please provide your contact preference and target coastal region.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#4A3B2B] mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Harrison Sterling"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm text-[#2A231C] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#4A3B2B] mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="harrison@sterlingcap.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm text-[#2A231C] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#4A3B2B] mb-1">Mobile / WhatsApp Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (310) 555-0199"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm text-[#2A231C] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#4A3B2B] mb-1">Target Coastal Location</label>
                    <select
                      value={formData.targetLocation}
                      onChange={(e) => setFormData({ ...formData, targetLocation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm text-[#2A231C] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                    >
                      <option value="Santa Monica (Los Angeles)">Santa Monica (Los Angeles) - 15 Listings</option>
                      <option value="Barbara (Santa Barbara / Montecito)">Barbara (Santa Barbara / Montecito) - 15 Listings</option>
                      <option value="4 Trophy Showcase Estates">4 Ultra-Showcase Trophy Estates ($34M-$48M)</option>
                      <option value="Both Santa Monica & Barbara">Both Santa Monica &amp; Barbara</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A3B2B] mb-1">Capital Investment Allocation</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm text-[#2A231C] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  >
                    <option value="Under $5M">Under $5,000,000</option>
                    <option value="$5M - $10M">$5,000,000 – $10,000,000</option>
                    <option value="$10M - $20M">$10,000,000 – $20,000,000</option>
                    <option value="$20M - $35M">$20,000,000 – $35,000,000</option>
                    <option value="$35M+ Trophy Compound">$35,000,000+ Trophy Compound</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A3B2B] mb-1">Property Interests &amp; Timeline</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Specific architectural style, timeline for acquisition, or request for confidential off-market list..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm text-[#2A231C] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#8E6B2D] to-[#715421] text-white text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Private Inquiry to Rishi Yadav</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
