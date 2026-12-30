import React from 'react';
import {
  ChevronUp,
  ChevronDown,
  MessageCircle,
  Phone,
  Sparkles,
  X,
  Send,
  Clock,
} from 'lucide-react';
import { AGENT_RISHI } from '../data/agent';

interface LetsConnectDrawerProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenAiReceptionist: () => void;
  onOpenInquiryForm: () => void;
  onOpenMyInquiries: () => void;
  myInquiriesCount: number;
}

export const LetsConnectDrawer: React.FC<LetsConnectDrawerProps> = ({
  isOpen,
  onToggle,
  onOpenAiReceptionist,
  onOpenInquiryForm,
  onOpenMyInquiries,
  myInquiriesCount,
}) => {
  return (
    <>
      {/* Floating Pill Button in Bottom Left */}
      <div className="fixed bottom-4 left-3 sm:bottom-6 sm:left-6 z-40">
        <button
          onClick={onToggle}
          className="bg-white/95 text-[#1B2129] hover:bg-white border border-gray-300 shadow-xl px-3.5 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] flex items-center gap-1.5 sm:gap-2 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:border-black"
        >
          <span>Let's Connect</span>
          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-[#8E6B2D]" />
          ) : (
            <ChevronUp className="w-4 h-4 text-[#8E6B2D]" />
          )}
        </button>
      </div>

      {/* Slide-Up Expandable Connect Modal / Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-start p-4 sm:p-6 bg-black/40 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFDF9] border-2 border-[#DFCDB6] rounded-2xl sm:rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#EADFCF] mb-6">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#8E6B2D] block">
                  Private Coastal Advisory
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1B2129]">
                  Let's Connect with Rishi
                </h3>
              </div>
              <button
                onClick={onToggle}
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 hover:text-black transition-colors cursor-pointer"
                aria-label="Close connect drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Contact Points */}
            <div className="space-y-3 mb-6 bg-[#FAF6F0] p-4 rounded-xl border border-[#E8DFD3] text-xs text-[#404652]">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-500">Direct WhatsApp:</span>
                <a
                  href={AGENT_RISHI.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#25D366] hover:underline flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  {AGENT_RISHI.whatsappNumber}
                </a>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-gray-500 shrink-0">Direct Call:</span>
                <a
                  href={`tel:${AGENT_RISHI.phone.replace(/[^\d+]/g, '')}`}
                  className="font-bold text-[#8E6B2D] hover:underline flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {AGENT_RISHI.phone}
                </a>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-gray-500 shrink-0">Confidential Email:</span>
                <a
                  href={`mailto:${AGENT_RISHI.email}`}
                  className="font-semibold text-[#1B2129] hover:underline truncate"
                >
                  {AGENT_RISHI.email}
                </a>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-gray-500 shrink-0">Principal Office:</span>
                <span className="text-[#1B2129] font-medium text-right">
                  {AGENT_RISHI.officeAddress}
                </span>
              </div>
            </div>

            {/* Live Firebase Inquiry Actions */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  onToggle();
                  onOpenInquiryForm();
                }}
                className="w-full py-3.5 rounded-xl bg-[#0B1E3D] hover:bg-black text-[#F0C775] text-xs font-bold uppercase tracking-[0.16em] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Official Inquiry (Track Status)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggle();
                  onOpenMyInquiries();
                }}
                className="w-full py-3 rounded-xl bg-white hover:bg-[#FAF5EE] border-2 border-[#DFCDB6] text-[#1B2129] text-xs font-bold uppercase tracking-[0.14em] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Clock className="w-4 h-4 text-[#8E6B2D]" />
                <span>My Inquiries (Pending / Confirmed)</span>
                {myInquiriesCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#F0C775] text-[#0A172B] text-[10px] font-bold">
                    {myInquiriesCount}
                  </span>
                )}
              </button>

              <a
                href={AGENT_RISHI.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold uppercase tracking-[0.16em] text-center flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chat on WhatsApp Instantly</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onToggle();
                  onOpenAiReceptionist();
                }}
                className="w-full py-2.5 rounded-xl bg-[#FAF5EE] hover:bg-[#F2EAE0] text-[#8E6B2D] border border-[#DFCDB6] text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI Receptionist for Prices</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
