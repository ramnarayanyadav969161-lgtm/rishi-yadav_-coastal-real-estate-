import React, { useRef, useState } from 'react';
import {
  Sparkles,
  MapPin,
  MessageCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  CheckCircle2,
  Home,
  TrendingUp,
  CalendarCheck,
  Send,
} from 'lucide-react';
import { Property } from '../types/property';
import { AGENT_RISHI } from '../data/agent';

interface ShowcaseTrophyProps {
  properties: Property[];
  wishlistIds: string[];
  onToggleWishlist: (propertyId: string) => void;
  onOpenWishlist: () => void;
  onSelectProperty: (property: Property) => void;
  onOpenAiReceptionist: () => void;
  onGoToSantaMonica?: () => void;
  onGoToBarbara?: () => void;
  onGoToSearch?: () => void;
}

const LUXURY_RENTALS = [
  {
    id: 'rent-01',
    title: 'Palisades Beach Boardwalk Villa',
    location: 'Santa Monica',
    neighborhood: 'Gold Coast Santa Monica',
    monthlyRent: '$95,000 / mo',
    term: 'Seasonal / Annual',
    beds: 5,
    baths: 7,
    sqft: 7900,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'rent-02',
    title: 'Padaro Lane Beachfront Compound',
    location: 'Barbara',
    neighborhood: 'Carpinteria · Padaro Lane',
    monthlyRent: '$125,000 / mo',
    term: 'Summer / Annual',
    beds: 5,
    baths: 6,
    sqft: 7200,
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'rent-03',
    title: 'Montecito Upper Village Villa Rosa',
    location: 'Barbara',
    neighborhood: 'Montecito Upper Village',
    monthlyRent: '$68,000 / mo',
    term: 'Annual Lease',
    beds: 5,
    baths: 6,
    sqft: 6500,
    image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'rent-04',
    title: 'Ocean Park Designer Penthouse',
    location: 'Santa Monica',
    neighborhood: 'Ocean Park · Main Street',
    monthlyRent: '$38,000 / mo',
    term: '6–12 Months',
    beds: 3,
    baths: 3,
    sqft: 2850,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
  },
];

function formatShortPrice(price: number): string {
  return `$${(price / 1000000).toFixed(price % 1000000 === 0 ? 0 : 1)}M`;
}

export const ShowcaseTrophy: React.FC<ShowcaseTrophyProps> = ({
  properties,
  wishlistIds,
  onToggleWishlist,
  onOpenWishlist,
  onSelectProperty,
  onOpenAiReceptionist,
  onGoToSantaMonica,
  onGoToBarbara,
  onGoToSearch,
}) => {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell' | 'rent'>('buy');
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const rentCarouselRef = useRef<HTMLDivElement | null>(null);

  // Seller valuation state
  const [sellerAddress, setSellerAddress] = useState('');
  const [sellerLocation, setSellerLocation] = useState('Santa Monica');
  const [sellerSqft, setSellerSqft] = useState('6500');
  const [sellerContact, setSellerContact] = useState('');
  const [valuationSubmitted, setValuationSubmitted] = useState(false);

  const trophyProperties = properties.filter((p) => p.isTrophyShowcase);
  const santaMonicaCount = properties.filter((p) => p.location === 'Santa Monica').length;
  const barbaraCount = properties.filter((p) => p.location === 'Barbara').length;

  const scrollCarousel = (ref: React.RefObject<HTMLDivElement | null>, direction: 'prev' | 'next') => {
    const el = ref.current;
    if (!el) return;
    const cardWidth = el.clientWidth < 640 ? el.clientWidth * 0.86 : 360;
    el.scrollBy({
      left: direction === 'next' ? cardWidth : -cardWidth,
      behavior: 'smooth',
    });
  };

  const handleSellerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValuationSubmitted(true);
  };

  return (
    <section className="py-10 sm:py-16 bg-[#FAF7F2] border-b border-[#EADFCF]" id="showcase">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* DARK LUXURY FEATURED PROPERTIES SHOWCASE CONTAINER (Matching Reference Designs) */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#07152B] via-[#0B1D39] to-[#061022] border border-[#F0C775]/20 shadow-2xl p-4 sm:p-8 lg:p-10">
          {/* Subtle architectural twilight backdrop glow */}
          <div
            className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#F0C775]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10">
            {/* TOP HEADER: FEATURED PROPERTIES / Explore Our Properties + Wishlist + View All */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-6">
              <div>
                <span className="block text-[10px] sm:text-xs uppercase tracking-[0.24em] text-white/65 font-semibold mb-1.5">
                  Featured Properties
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-white leading-tight tracking-tight">
                  Explore Our <span className="text-[#F0C775]">Properties</span>
                </h2>
              </div>

              <div className="flex items-center gap-2 sm:gap-2.5 self-start sm:self-auto">
                {/* Direct Wishlist Option */}
                <button
                  onClick={onOpenWishlist}
                  className="px-3.5 sm:px-4 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/25 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      wishlistIds.length > 0 ? 'text-rose-400 fill-rose-400' : 'text-[#F0C775]'
                    }`}
                  />
                  <span>Wishlist</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#F0C775] text-[#0A172B] text-[10px] font-bold leading-none">
                    {wishlistIds.length}
                  </span>
                </button>

                {onGoToSearch && (
                  <button
                    onClick={onGoToSearch}
                    className="px-4 sm:px-5 py-2 rounded-full bg-white/[0.06] hover:bg-[#F0C775] text-white hover:text-[#0A172B] border border-white/25 hover:border-[#F0C775] text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* FILTER PILLS (Buy / Sell / Rent) + ICONIC SQUARE CAROUSEL ARROWS [<] [>] */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-7">
              <div className="flex items-center gap-2 sm:gap-2.5">
                <button
                  onClick={() => setActiveTab('buy')}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === 'buy'
                      ? 'bg-[#F0C775] text-[#0A172B] shadow-[0_0_20px_rgba(240,199,117,0.38)]'
                      : 'bg-white/[0.08] text-white/80 border border-white/15 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Buy</span>
                </button>

                <button
                  onClick={() => setActiveTab('sell')}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === 'sell'
                      ? 'bg-[#F0C775] text-[#0A172B] shadow-[0_0_20px_rgba(240,199,117,0.38)]'
                      : 'bg-white/[0.08] text-white/80 border border-white/15 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Sell</span>
                </button>

                <button
                  onClick={() => setActiveTab('rent')}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === 'rent'
                      ? 'bg-[#F0C775] text-[#0A172B] shadow-[0_0_20px_rgba(240,199,117,0.38)]'
                      : 'bg-white/[0.08] text-white/80 border border-white/15 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <CalendarCheck className="w-3.5 h-3.5" />
                  <span>Rent</span>
                </button>
              </div>

              {/* Clean Square Outlined Carousel Arrows [<] [>] (Like Reference Image 1) */}
              {(activeTab === 'buy' || activeTab === 'rent') && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      scrollCarousel(activeTab === 'buy' ? carouselRef : rentCarouselRef, 'prev')
                    }
                    aria-label="Previous estate"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-white/35 bg-white/[0.05] hover:bg-white hover:text-[#0A172B] text-white flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button
                    onClick={() =>
                      scrollCarousel(activeTab === 'buy' ? carouselRef : rentCarouselRef, 'next')
                    }
                    aria-label="Next estate"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-white/35 bg-white/[0.05] hover:bg-white hover:text-[#0A172B] text-white flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* =========================================================================
                TAB 1: BUY (The 4 Expensive Showcase Estates Carousel)
                ========================================================================= */}
            {activeTab === 'buy' && (
              <div className="animate-fadeIn">
                <div
                  ref={carouselRef}
                  className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 -mx-1 px-1"
                >
                  {trophyProperties.map((prop, idx) => {
                    const isWishlisted = wishlistIds.includes(prop.id);
                    return (
                      <article
                        key={prop.id}
                        className="snap-start shrink-0 w-[85%] sm:w-[325px] lg:w-[345px] group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col"
                      >
                        {/* Top Photo with For Sale + MLS/Trophy badges, Corner Heart Wishlist, & Golden Price Pill */}
                        <div className="relative aspect-[16/11] overflow-hidden bg-[#ECE4D8]">
                          <img
                            src={prop.images[0]}
                            alt={prop.title}
                            referrerPolicy="no-referrer"
                            onClick={() => onSelectProperty(prop)}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out cursor-pointer"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

                          {/* Top-Left Badges (For Sale + Trophy #) */}
                          <div className="absolute top-3 left-3 flex items-center gap-1.5">
                            <span className="px-2.5 py-1 rounded-md bg-[#1B5361]/90 backdrop-blur-xs text-white text-[10px] font-semibold tracking-wide shadow">
                              For Sale
                            </span>
                            <span className="px-2.5 py-1 rounded-md bg-[#0A172B]/80 backdrop-blur-xs text-[#F0C775] text-[10px] font-semibold tracking-wide shadow">
                              Trophy #{idx + 1}
                            </span>
                          </div>

                          {/* Top-Right Corner Wishlist Heart Icon */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(prop.id);
                            }}
                            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                            title={isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}
                            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all cursor-pointer ${
                              isWishlisted
                                ? 'bg-white text-rose-500 scale-105'
                                : 'bg-white/95 hover:bg-white text-[#1B2129] hover:text-rose-500'
                            }`}
                          >
                            <Heart
                              className={`w-4 h-4 transition-transform ${
                                isWishlisted ? 'fill-rose-500 text-rose-500 scale-110' : ''
                              }`}
                            />
                          </button>

                          {/* Bottom-Left Warm Gold Price Pill */}
                          <div className="absolute bottom-3 left-3 px-3.5 py-1 rounded-full bg-[#F0C775] text-[#0A172B] text-xs sm:text-sm font-bold shadow-lg">
                            {formatShortPrice(prop.price)} · {prop.priceFormatted}
                          </div>
                        </div>

                        {/* Clean White Card Body (Combining Image 1 & Image 2 Typography) */}
                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between text-[#1B2129]">
                          <div>
                            <h3
                              onClick={() => onSelectProperty(prop)}
                              className="text-base sm:text-lg font-bold text-[#1B2129] group-hover:text-[#8E6B2D] transition-colors line-clamp-1 cursor-pointer"
                            >
                              {prop.title}
                            </h3>

                            <p className="text-xs text-[#6B7280] flex items-center gap-1 mt-1">
                              <MapPin className="w-3.5 h-3.5 text-[#D4A64A] shrink-0" />
                              <span className="truncate">
                                {prop.neighborhood}, {prop.location}
                              </span>
                            </p>
                          </div>

                          {/* Clean Inline Specs + Circular Dark Arrow CTA */}
                          <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-[#EFE8DD]">
                            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-[#374151]">
                              <span>{prop.beds} Beds</span>
                              <span className="text-[#C5A059]">·</span>
                              <span>{prop.baths} Baths</span>
                              <span className="text-[#C5A059]">·</span>
                              <span>{prop.sqft.toLocaleString()} Sq.ft</span>
                            </div>

                            <button
                              onClick={() => onSelectProperty(prop)}
                              aria-label={`Inspect ${prop.title}`}
                              className="w-8 h-8 rounded-full bg-[#0A172B] hover:bg-[#C5A059] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-sm"
                            >
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Quick Bottom Enclave Switcher Row */}
                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <button
                    onClick={onOpenAiReceptionist}
                    className="text-[#F0C775] hover:text-white font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ask AI Receptionist about any price range</span>
                  </button>

                  <div className="flex items-center gap-3 text-white/80">
                    {onGoToSantaMonica && (
                      <button
                        onClick={onGoToSantaMonica}
                        className="hover:text-[#F0C775] transition-colors cursor-pointer"
                      >
                        Santa Monica ({santaMonicaCount}) →
                      </button>
                    )}
                    {onGoToBarbara && (
                      <button
                        onClick={onGoToBarbara}
                        className="hover:text-[#F0C775] transition-colors cursor-pointer"
                      >
                        Barbara ({barbaraCount}) →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================================
                TAB 2: SELL (Discreet Seller Advisory & Confidential Valuation)
                ========================================================================= */}
            {activeTab === 'sell' && (
              <div className="animate-fadeIn bg-white rounded-2xl p-5 sm:p-8 text-[#1B2129]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="lg:col-span-6 space-y-4 text-left">
                    <span className="inline-block text-[10px] uppercase tracking-[0.2em] font-bold text-[#8E6B2D] bg-[#FAF5EE] px-3 py-1 rounded-full border border-[#DFCDB6]">
                      Seller Advisory
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#1B2129] leading-tight">
                      List Your Coastal Estate with Rishi Yadav
                    </h3>
                    <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#EFE7DC] text-xs">
                      <div>
                        <strong className="text-sm text-[#1B2129] block">99.2% Average</strong>
                        <span className="text-[#6E6256]">List-to-Sale Ratio</span>
                      </div>
                      <div>
                        <strong className="text-sm text-[#1B2129] block">18 Days</strong>
                        <span className="text-[#6E6256]">Avg. Time to Contract</span>
                      </div>
                    </div>
                    <a
                      href={AGENT_RISHI.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span>WhatsApp for Valuation</span>
                    </a>
                  </div>

                  <div className="lg:col-span-6 bg-[#FAF7F2] p-5 rounded-2xl border border-[#E6DAC8]">
                    {valuationSubmitted ? (
                      <div className="text-center py-8 bg-emerald-50 rounded-xl border border-emerald-200 p-4">
                        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                        <h4 className="text-lg font-bold text-emerald-900">Valuation Request Received</h4>
                        <p className="text-xs text-emerald-700 mt-1">
                          Rishi Yadav will prepare your confidential {sellerLocation} CMA within 4 hours.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSellerSubmit} className="space-y-3 text-left">
                        <h4 className="text-base font-bold text-[#1B2129]">
                          Confidential Market Valuation
                        </h4>
                        <input
                          type="text"
                          required
                          value={sellerAddress}
                          onChange={(e) => setSellerAddress(e.target.value)}
                          placeholder="Estate Street Address (e.g. 512 Marguerita Ave)"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs text-[#2A231C]"
                        />
                        <div className="grid grid-cols-2 gap-2.5">
                          <select
                            value={sellerLocation}
                            onChange={(e) => setSellerLocation(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs text-[#2A231C]"
                          >
                            <option value="Santa Monica">Santa Monica</option>
                            <option value="Barbara">Barbara (Montecito)</option>
                            <option value="Hope Ranch">Hope Ranch</option>
                          </select>
                          <input
                            type="text"
                            value={sellerSqft}
                            onChange={(e) => setSellerSqft(e.target.value)}
                            placeholder="Approx Sq Ft"
                            className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs text-[#2A231C]"
                          />
                        </div>
                        <input
                          type="text"
                          required
                          value={sellerContact}
                          onChange={(e) => setSellerContact(e.target.value)}
                          placeholder="Your Phone / WhatsApp or Email"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs text-[#2A231C]"
                        />
                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-full bg-[#0A172B] hover:bg-black text-[#F0C775] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Request Valuation</span>
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* =========================================================================
                TAB 3: RENT (Coastal Luxury Leases Carousel)
                ========================================================================= */}
            {activeTab === 'rent' && (
              <div className="animate-fadeIn">
                <div
                  ref={rentCarouselRef}
                  className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 -mx-1 px-1"
                >
                  {LUXURY_RENTALS.map((rent) => (
                    <article
                      key={rent.id}
                      className="snap-start shrink-0 w-[85%] sm:w-[325px] lg:w-[345px] group bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col"
                    >
                      <div className="relative aspect-[16/11] overflow-hidden bg-[#ECE4D8]">
                        <img
                          src={rent.image}
                          alt={rent.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#3D6945]/95 text-white text-[10px] font-semibold">
                          For Rent · {rent.term}
                        </div>
                        <div className="absolute bottom-3 left-3 px-3.5 py-1 rounded-full bg-[#F0C775] text-[#0A172B] text-xs sm:text-sm font-bold shadow-lg">
                          {rent.monthlyRent}
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between text-[#1B2129]">
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-[#1B2129] line-clamp-1">
                            {rent.title}
                          </h3>
                          <p className="text-xs text-[#6B7280] flex items-center gap-1 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-[#3D6945] shrink-0" />
                            <span className="truncate">{rent.neighborhood}</span>
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-[#EFE8DD]">
                          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-[#374151]">
                            <span>{rent.beds} Beds</span>
                            <span className="text-[#C5A059]">·</span>
                            <span>{rent.baths} Baths</span>
                            <span className="text-[#C5A059]">·</span>
                            <span>{rent.sqft.toLocaleString()} Sq.ft</span>
                          </div>

                          <a
                            href={`https://wa.me/13108492741?text=${encodeURIComponent(
                              `Hello Rishi, I would like to inquire about leasing ${rent.title} (${rent.monthlyRent}).`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Inquire about ${rent.title} on WhatsApp`}
                            className="w-8 h-8 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center transition-colors shrink-0 shadow-sm"
                          >
                            <MessageCircle className="w-4 h-4 fill-white" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
