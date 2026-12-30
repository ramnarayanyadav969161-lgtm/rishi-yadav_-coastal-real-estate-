import React, { useEffect, useState } from 'react';
import {
  X,
  Send,
  Clock,
  CheckCircle2,
  Building2,
  Calendar,
  Phone,
  LogIn,
  Trash2,
  MessageSquare,
} from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import type { Property } from '../types/property';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProperty?: Property | null;
  initialTab?: 'form' | 'history';
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  initialProperty = null,
  initialTab = 'form',
}) => {
  const {
    user,
    authError,
    signInWithGoogle,
    submitInquiry,
    myInquiries,
    loadingInquiries,
    deleteInquiry,
  } = useFirebase();

  const [tab, setTab] = useState<'form' | 'history'>(initialTab);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedStatus, setSubmittedStatus] = useState<'Pending' | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setError(null);
      setSubmittedStatus(null);
      if (user?.displayName && !name) {
        setName(user.displayName);
      }
      if (initialProperty) {
        setMessage(
          `I would like to schedule a private viewing and receive full details for ${initialProperty.title} (${initialProperty.priceFormatted}).`
        );
      } else {
        setMessage('');
      }
    }
  }, [isOpen, initialTab, initialProperty?.id, user?.displayName]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await submitInquiry({
        name,
        phone,
        propertyId: initialProperty?.id || '',
        propertyTitle: initialProperty?.title || 'General Advisory Inquiry',
        preferredDate,
        message,
      });
      setSubmittedStatus('Pending');
      setPhone('');
      setPreferredDate('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FFFDF9] border-2 border-[#DFCDB6] rounded-3xl w-full max-w-xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-[#1B2129]">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#06142A] via-[#0B1E3D] to-[#06142A] text-white p-4 sm:p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.22em] text-[#F0C775] block">
              Private Client Concierge
            </span>
            <h3 className="text-lg sm:text-xl font-bold mt-0.5">
              Property Inquiry &amp; Status
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close inquiry modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="grid grid-cols-2 border-b border-[#EADFCF] bg-[#FAF5EE] p-1.5 gap-1.5">
          <button
            type="button"
            onClick={() => {
              setTab('form');
              setSubmittedStatus(null);
            }}
            className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              tab === 'form'
                ? 'bg-[#1B2129] text-[#F0C775] shadow-sm'
                : 'text-[#6E6256] hover:bg-white/70'
            }`}
          >
            Submit Inquiry
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              tab === 'history'
                ? 'bg-[#1B2129] text-[#F0C775] shadow-sm'
                : 'text-[#6E6256] hover:bg-white/70'
            }`}
          >
            <span>My Inquiries</span>
            {myInquiries.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#F0C775] text-[#0A172B] text-[10px] leading-none">
                {myInquiries.length}
              </span>
            )}
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {!user ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FAF5EE] border border-[#DFCDB6] flex items-center justify-center mx-auto text-[#8E6B2D]">
                <MessageSquare className="w-7 h-7" />
              </div>
              <div className="space-y-1.5 max-w-sm mx-auto">
                <h4 className="text-lg font-bold text-[#1B2129]">
                  Sign in to Send &amp; Track Inquiries
                </h4>
                <p className="text-xs text-[#6E6256] leading-relaxed">
                  Continue with Google to send your private inquiry directly to the Admin Panel and see live{' '}
                  <strong className="text-amber-700">Pending</strong> or{' '}
                  <strong className="text-emerald-700">Confirmed</strong> status updates.
                </p>
              </div>
              {authError && (
                <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={signInWithGoogle}
                className="px-6 py-3 rounded-full bg-[#1B2129] hover:bg-black text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-lg cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-[#F0C775]" />
                <span>Continue with Google</span>
              </button>
            </div>
          ) : tab === 'form' ? (
            submittedStatus ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-amber-50 border-2 border-amber-300 flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8 text-amber-600" />
                </div>
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider border border-amber-300">
                    <Clock className="w-3.5 h-3.5" />
                    Status: Pending
                  </span>
                  <h4 className="text-xl font-bold text-[#1B2129]">
                    Inquiry Submitted Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6E6256] max-w-sm mx-auto leading-relaxed">
                    Your inquiry is now live on the Admin Panel. As soon as our team reviews and approves it, the status will update to{' '}
                    <strong className="text-emerald-700">Confirmed</strong>.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setTab('history')}
                    className="px-5 py-2.5 rounded-full bg-[#1B2129] text-[#F0C775] text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Track Status in My Inquiries
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full bg-white border border-[#DFCDB6] text-[#1B2129] text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {initialProperty && (
                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF5EE] border border-[#E6DAC8]">
                    <img
                      src={initialProperty.images[0]}
                      alt={initialProperty.title}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#DFCDB6]"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-bold text-[#8E6B2D] block">
                        Selected Property
                      </span>
                      <p className="text-sm font-bold text-[#1B2129] truncate">
                        {initialProperty.title}
                      </p>
                      <p className="text-xs text-[#6E6256]">
                        {initialProperty.location} · {initialProperty.priceFormatted}
                      </p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5A4F43] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm focus:outline-none focus:border-[#8E6B2D]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5A4F43] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={40}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (310) ..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm focus:outline-none focus:border-[#8E6B2D]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5A4F43] mb-1">
                    Preferred Visit Date (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={60}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    placeholder="e.g. This Saturday afternoon, 3 PM"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm focus:outline-none focus:border-[#8E6B2D]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5A4F43] mb-1">
                    Message / Requirements
                  </label>
                  <textarea
                    rows={3}
                    maxLength={1500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your preferred home, timeline, or questions..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm focus:outline-none focus:border-[#8E6B2D]"
                  />
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px] text-[#7A6A58]">
                  <span>Submitting as: <strong>{user.email}</strong></span>
                  <span className="text-amber-700 font-semibold">Initial status: Pending</span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#06142A] to-[#0B1E3D] hover:brightness-110 disabled:opacity-50 text-[#F0C775] text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            )
          ) : (
            <div className="space-y-3">
              {loadingInquiries ? (
                <div className="py-8 text-center text-xs text-[#7A6A58]">
                  Loading your inquiries...
                </div>
              ) : myInquiries.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <Building2 className="w-10 h-10 text-[#C5A059] mx-auto opacity-60" />
                  <p className="text-sm font-semibold text-[#1B2129]">
                    No inquiries submitted yet
                  </p>
                  <p className="text-xs text-[#7A6A58]">
                    Submit an inquiry to track its Pending / Confirmed status right here.
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('form')}
                    className="px-5 py-2 rounded-full bg-[#1B2129] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Submit First Inquiry
                  </button>
                </div>
              ) : (
                myInquiries.map((inq) => {
                  const isConfirmed = inq.status === 'Confirmed';
                  return (
                    <div
                      key={inq.id}
                      className={`p-4 rounded-2xl border bg-white shadow-xs space-y-2.5 ${
                        isConfirmed ? 'border-emerald-300' : 'border-amber-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h5 className="text-sm font-bold text-[#1B2129] truncate">
                            {inq.propertyTitle || 'General Advisory Inquiry'}
                          </h5>
                          <p className="text-[11px] text-[#7A6A58] mt-0.5 flex items-center gap-2 flex-wrap">
                            <span>{new Date(inq.createdAtMs).toLocaleDateString()}</span>
                            {inq.phone && (
                              <span className="inline-flex items-center gap-1">
                                <Phone className="w-3 h-3" /> {inq.phone}
                              </span>
                            )}
                            {inq.preferredDate && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> {inq.preferredDate}
                              </span>
                            )}
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shrink-0 ${
                            isConfirmed
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-amber-100 text-amber-800 border border-amber-300'
                          }`}
                        >
                          {isConfirmed ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Clock className="w-3.5 h-3.5" />
                          )}
                          {inq.status}
                        </span>
                      </div>

                      {inq.message && (
                        <p className="text-xs text-[#4A3B2B] leading-relaxed bg-[#FAF7F2] rounded-xl px-3 py-2 border border-[#EFE7DC]">
                          {inq.message}
                        </p>
                      )}

                      {inq.adminNote && (
                        <div className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                          <strong className="uppercase text-[10px] tracking-wider block text-emerald-700 mb-0.5">
                            Office Response
                          </strong>
                          {inq.adminNote}
                        </div>
                      )}

                      <div className="flex justify-end pt-1">
                        {confirmDeleteId === inq.id ? (
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="text-rose-700 font-semibold">Withdraw inquiry?</span>
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteInquiry(inq.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold cursor-pointer"
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700 font-bold cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(inq.id)}
                            className="text-[11px] text-[#7A6A58] hover:text-rose-600 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
