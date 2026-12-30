import React, { useEffect, useState } from 'react';
import { 
  X, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize2, 
  Calendar, 
  Sparkles, 
  MessageCircle, 
  PhoneCall, 
  CheckCircle,
  Share2,
  Heart,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Property } from '../types/property';
import { AGENT_RISHI } from '../data/agent';

interface PropertyDetailModalProps {
  property: Property | null;
  isWishlisted: boolean;
  onToggleWishlist: (propertyId: string) => void;
  onClose: () => void;
  onOpenAiReceptionist: () => void;
  onSendInquiry: (property: Property) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onOpenAiReceptionist,
  onSendInquiry,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [property?.id]);

  if (!property) return null;

  const images = property.images.length > 0 ? property.images : [''];
  const safeImageIdx = Math.min(activeImageIdx, Math.max(0, images.length - 1));

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2A231C]/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FFFDF9] border-2 border-[#DFCDB6] rounded-3xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col">
        
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-5 border-b border-[#EADFCF] flex items-center justify-between bg-[#FAF5ED] sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
              property.location === 'Santa Monica'
                ? 'bg-[#EFE7DC] text-[#8E6B2D] border border-[#DFCDB6]'
                : 'bg-[#E8F0E9] text-[#3D6945] border border-[#B6D0BA]'
            }`}>
              {property.location}
            </span>

            {property.isTrophyShowcase && (
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#8E6B2D] text-white flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#EFE7DC]" />
                Trophy Showcase Estate
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWishlist(property.id)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isWishlisted ? 'bg-rose-50 border-rose-200 text-rose-500' : 'bg-white border-[#DFCDB6] text-[#7A6A58] hover:text-rose-500'
              }`}
              title={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
              aria-label={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white border border-[#DFCDB6] text-[#7A6A58] hover:text-[#2A231C] transition-colors"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] bg-[#ECE4D8] overflow-hidden">
          <img
            src={images[safeImageIdx]}
            alt={property.title}
            className="w-full h-full object-cover transition-all duration-300"
          />

          {property.images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-[#2A231C] shadow-md transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white text-[#2A231C] shadow-md transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Dots Indicator */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded-full">
              {property.images.map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeImageIdx === i ? 'bg-white scale-125' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Header Info */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#EFE7DC]">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2A231C]">
                {property.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#7A6A58] flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-[#8E6B2D]" />
                <span>{property.address}</span>
              </p>
            </div>

            <div className="sm:text-right">
              <span className="text-[11px] uppercase font-bold text-[#8C7D6B] block">Asking Price</span>
              <span className="font-serif text-3xl font-bold text-[#8E6B2D]">
                {property.priceFormatted}
              </span>
            </div>
          </div>

          {/* Key Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 p-4 rounded-2xl bg-[#FAF5EE] border border-[#DFCDB6] text-center">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#8C7D6B] font-semibold">Bedrooms</span>
              <span className="font-serif text-xl font-bold text-[#2A231C]">{property.beds}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#8C7D6B] font-semibold">Bathrooms</span>
              <span className="font-serif text-xl font-bold text-[#2A231C]">{property.baths}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#8C7D6B] font-semibold">Garage</span>
              <span className="font-serif text-xl font-bold text-[#2A231C]">{property.garage ?? 0}</span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#8C7D6B] font-semibold">Living Space</span>
              <span className="font-serif text-xl font-bold text-[#2A231C]">{property.sqft.toLocaleString()} sf</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="block text-[11px] uppercase tracking-wider text-[#8C7D6B] font-semibold">Lot Size</span>
              <span className="font-serif text-xl font-bold text-[#2A231C]">{property.lotSize}</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="font-serif text-lg font-bold text-[#2A231C] mb-2">
              Architectural &amp; Estate Narrative
            </h4>
            <p className="text-sm text-[#5E5041] leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Amenities & Luxury Features */}
          <div>
            <h4 className="font-serif text-lg font-bold text-[#2A231C] mb-3">
              Features &amp; High-End Appointments
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {property.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-[#4A3B2B] bg-[#FFF8EE] p-3 rounded-xl border border-[#E8DFD3]">
                  <CheckCircle className="w-4 h-4 text-[#8E6B2D] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Agent Representation Card */}
          <div className="bg-[#FAF5ED] border border-[#DFCDB6] rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left w-full sm:w-auto">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=128&q=80"
                alt={AGENT_RISHI.name}
                className="w-12 h-12 rounded-xl object-cover border-2 border-[#C5A059]"
              />
              <div>
                <h5 className="font-serif font-bold text-sm text-[#2A231C]">Exclusively Listed by {AGENT_RISHI.name}</h5>
                <p className="text-xs text-[#7A6A58]">{AGENT_RISHI.officeAddress}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => {
                  onClose();
                  onSendInquiry(property);
                }}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#0B1E3D] hover:bg-black text-[#F0C775] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Send Inquiry</span>
              </button>

              <a
                href={`https://wa.me/13108492741?text=Hello%20Rishi,%20I%20would%20like%20to%20schedule%20a%20private%20showing%20for%20${encodeURIComponent(property.title)}%20(${property.priceFormatted})`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-2 shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  onClose();
                  onOpenAiReceptionist();
                }}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#FFFDF9] border border-[#DFCDB6] text-[#7A5B22] text-xs font-bold uppercase tracking-wider hover:bg-[#F2EAE0] transition-colors cursor-pointer"
              >
                Ask Aria
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
