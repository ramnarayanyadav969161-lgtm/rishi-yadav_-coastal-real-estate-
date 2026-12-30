import React from 'react';
import {
  X,
  Heart,
  MapPin,
  ArrowRight,
  MessageCircle,
  Trash2,
  Search,
} from 'lucide-react';
import { Property } from '../types/property';
import { AGENT_RISHI } from '../data/agent';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  properties: Property[];
  wishlistIds: string[];
  onToggleWishlist: (propertyId: string) => void;
  onSelectProperty: (property: Property) => void;
  onBrowseAll: () => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  properties,
  wishlistIds,
  onToggleWishlist,
  onSelectProperty,
  onBrowseAll,
}) => {
  if (!isOpen) return null;

  const savedProperties = properties.filter((p) => wishlistIds.includes(p.id));

  const whatsappWishlistMessage = encodeURIComponent(
    `Hello ${AGENT_RISHI.name}, I have saved ${savedProperties.length} properties in my wishlist on your website:\n` +
      savedProperties
        .map((p, idx) => `${idx + 1}. ${p.title} (${p.priceFormatted} - ${p.location})`)
        .join('\n') +
      '\nI would love to schedule a private viewing.'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#061022]/65 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist Properties"
    >
      <div className="bg-[#FFFDF9] border-t-2 sm:border-2 border-[#DFCDB6] rounded-t-3xl sm:rounded-3xl w-full max-w-3xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 bg-gradient-to-r from-[#07152B] to-[#0E2448] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F0C775]/20 border border-[#F0C775]/50 flex items-center justify-center">
              <Heart className="w-5 h-5 text-[#F0C775] fill-[#F0C775]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
                <span>My Saved Wishlist</span>
                <span className="px-2 py-0.5 rounded-full bg-[#F0C775] text-[#0A172B] text-xs font-bold">
                  {savedProperties.length}
                </span>
              </h2>
              <p className="text-[11px] text-white/75">
                Compare and revisit your favorite Santa Monica &amp; Barbara estates
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5 bg-[#FAF7F2]">
          {savedProperties.length === 0 ? (
            <div className="text-center py-12 px-4 bg-white rounded-2xl border border-[#E6DAC8]">
              <div className="w-14 h-14 rounded-full bg-[#FAF5EE] border border-[#DFCDB6] flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-[#C5A059]" />
              </div>
              <h3 className="text-lg font-bold text-[#1B2129]">
                Your Wishlist is Empty
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6256] mt-1.5 max-w-sm mx-auto leading-relaxed">
                Tap the heart icon in the top-right corner of any estate card to save properties here for later viewing.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onBrowseAll();
                }}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#0A172B] hover:bg-black text-[#F0C775] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Explore All {properties.length} Estates</span>
              </button>
            </div>
          ) : (
            savedProperties.map((prop) => (
              <div
                key={prop.id}
                className="bg-white rounded-2xl border border-[#E6DAC8] hover:border-[#C5A059] p-3 sm:p-4 shadow-xs transition-all flex flex-col sm:flex-row gap-3.5 sm:gap-4"
              >
                {/* Thumbnail */}
                <div
                  onClick={() => {
                    onClose();
                    onSelectProperty(prop);
                  }}
                  className="relative w-full sm:w-44 h-36 sm:h-32 rounded-xl overflow-hidden bg-[#EAE1D4] shrink-0 cursor-pointer group"
                >
                  <img
                    src={prop.images[0]}
                    alt={prop.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-full bg-[#F0C775] text-[#0A172B] text-xs font-bold shadow">
                    {prop.priceFormatted}
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        onClick={() => {
                          onClose();
                          onSelectProperty(prop);
                        }}
                        className="text-sm sm:text-base font-bold text-[#1B2129] hover:text-[#8E6B2D] transition-colors cursor-pointer line-clamp-1"
                      >
                        {prop.title}
                      </h3>
                      <button
                        onClick={() => onToggleWishlist(prop.id)}
                        aria-label={`Remove ${prop.title} from wishlist`}
                        title="Remove from wishlist"
                        className="p-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-500 transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#6E6256] flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span className="truncate">
                        {prop.location} · {prop.neighborhood}
                      </span>
                    </p>

                    <div className="flex items-center gap-2.5 text-xs text-[#4A505C] font-medium mt-2">
                      <span>{prop.beds} Beds</span>
                      <span className="text-[#C5A059]">·</span>
                      <span>{prop.baths} Baths</span>
                      <span className="text-[#C5A059]">·</span>
                      <span>{prop.sqft.toLocaleString()} Sq.ft</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-[#F0E8DC]">
                    <button
                      onClick={() => {
                        onClose();
                        onSelectProperty(prop);
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#0A172B] hover:bg-black text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>View Estate</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F0C775]" />
                    </button>

                    <a
                      href={`https://wa.me/13108492741?text=${encodeURIComponent(
                        `Hello Rishi, I saved ${prop.title} (${prop.priceFormatted}) in my wishlist and would like more details.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-white" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Action Bar */}
        {savedProperties.length > 0 && (
          <div className="px-5 sm:px-7 py-4 bg-white border-t border-[#EAE1D4] flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-[#6E6256]">
              Want private viewings for all <strong>{savedProperties.length}</strong> saved homes?
            </span>
            <a
              href={`https://wa.me/13108492741?text=${whatsappWishlistMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Send Wishlist to Rishi on WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
