import React, { useState, useMemo } from 'react';
import { 
  Palmtree, 
  ArrowLeft, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  Sparkles, 
  MessageCircle, 
  Search, 
  Eye,
  SlidersHorizontal,
  Home,
  Heart
} from 'lucide-react';
import { Property } from '../types/property';
import { AGENT_RISHI } from '../data/agent';

interface BarbaraPageProps {
  properties: Property[];
  wishlistIds: string[];
  onToggleWishlist: (propertyId: string) => void;
  onOpenWishlist: () => void;
  onBackToHome: () => void;
  onSelectProperty: (property: Property) => void;
  onOpenAiReceptionist: () => void;
  onGoToSantaMonica: () => void;
}

export const BarbaraPage: React.FC<BarbaraPageProps> = ({
  properties,
  wishlistIds,
  onToggleWishlist,
  onOpenWishlist,
  onBackToHome,
  onSelectProperty,
  onOpenAiReceptionist,
  onGoToSantaMonica,
}) => {
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(50000000);
  const [minBeds, setMinBeds] = useState(0);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('All');

  const barbaraProperties = useMemo(() => {
    return properties.filter((p) => p.location === 'Barbara');
  }, [properties]);

  const santaMonicaCount = useMemo(() => {
    return properties.filter((p) => p.location === 'Santa Monica').length;
  }, [properties]);

  const priceSpan = useMemo(() => {
    if (barbaraProperties.length === 0) return { min: '$0', max: '$0', minShort: '$0', maxShort: '$0' };
    const prices = barbaraProperties.map((p) => p.price);
    const minVal = Math.min(...prices);
    const maxVal = Math.max(...prices);
    return {
      min: `$${minVal.toLocaleString()}`,
      max: `$${maxVal.toLocaleString()}`,
      minShort: `$${(minVal / 1000000).toFixed(2).replace(/\.?0+$/, '')}M`,
      maxShort: `$${(maxVal / 1000000).toFixed(1)}M`,
    };
  }, [barbaraProperties]);

  const neighborhoods = useMemo(() => {
    return ['All', ...Array.from(new Set(barbaraProperties.map((p) => p.neighborhood)))];
  }, [barbaraProperties]);

  const filteredProperties = useMemo(() => {
    return barbaraProperties.filter((p) => {
      if (p.price > maxPrice) return false;
      if (minBeds > 0 && p.beds < minBeds) return false;
      if (selectedNeighborhood !== 'All' && p.neighborhood !== selectedNeighborhood) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.neighborhood.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    }).sort((a, b) => b.price - a.price);
  }, [barbaraProperties, maxPrice, minBeds, selectedNeighborhood, search]);

  return (
    <div className="bg-[#FAF7F2] min-h-screen pt-24 pb-20">
      
      {/* Top Breadcrumb & Return Bar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-b border-[#E8DFD3]">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#737D8C]">
            <button 
              onClick={onBackToHome}
              className="flex items-center gap-1.5 hover:text-[#1B2129] font-medium transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span>/</span>
            <span className="text-[#3D6945] font-bold">Barbara (Santa Barbara &amp; Montecito)</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              onClick={onOpenWishlist}
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#DFCDB6] hover:border-[#3D6945] text-xs font-bold uppercase tracking-wider text-[#1B2129] flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Heart className={`w-3.5 h-3.5 ${wishlistIds.length > 0 ? 'fill-rose-500 text-rose-500' : 'text-[#3D6945]'}`} />
              <span>Wishlist ({wishlistIds.length})</span>
            </button>
            <button
              onClick={onGoToSantaMonica}
              className="text-xs uppercase tracking-wider font-semibold text-[#8E6B2D] hover:underline"
            >
              Switch to Santa Monica Page ({santaMonicaCount} Homes) →
            </button>
            <button
              onClick={onBackToHome}
              className="px-4 py-1.5 rounded-full bg-white border border-gray-300 text-xs font-bold uppercase tracking-wider text-[#1B2129] hover:bg-gray-50 flex items-center gap-1.5 shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dedicated Page Hero Banner */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mb-12">
        <div className="relative rounded-2xl overflow-hidden border border-[#E8DFD3] shadow-md bg-[#1B2129] text-white p-8 sm:p-12">
          <img
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1800&q=80"
            alt="Santa Barbara & Montecito Coastline"
            className="absolute inset-0 w-full h-full object-cover opacity-30 object-center"
          />
          <div className="relative z-10 max-w-3xl">
            <span className="text-[11px] uppercase tracking-[0.25em] font-bold px-3 py-1 rounded bg-[#3D6945] text-white mb-3 inline-block">
              Dedicated Portfolio
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide text-white mb-3">
              Barbara &amp; Montecito Properties
            </h1>
            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed mb-6">
              Represented by {AGENT_RISHI.name}. Explore {barbaraProperties.length} legacy compounds across Montecito Golden Quadrangle, Hope Ranch cliffside promontories, Padaro Lane, and the American Riviera. Prices from {priceSpan.min} to {priceSpan.max}.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <span className="bg-white/10 px-3.5 py-1.5 rounded border border-white/15">
                Total Available: <strong>{barbaraProperties.length} Exclusive Residences</strong>
              </span>
              <span className="bg-white/10 px-3.5 py-1.5 rounded border border-white/15">
                Price Span: <strong>{priceSpan.minShort} – {priceSpan.maxShort}</strong>
              </span>
              <button
                onClick={onOpenAiReceptionist}
                className="px-4 py-1.5 rounded bg-[#A8D5B0] text-[#111822] font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-white transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI About Barbara Prices</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mb-10">
        <div className="bg-white p-5 rounded-xl border border-[#E8DFD3] shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            
            {/* Search */}
            <div className="sm:col-span-4 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Montecito, Hope Ranch, olive grove..."
                className="w-full pl-10 pr-3 py-2 text-xs border border-gray-200 rounded bg-white text-[#1B2129]"
              />
            </div>

            {/* Neighborhood Filter */}
            <div className="sm:col-span-3">
              <select
                value={selectedNeighborhood}
                onChange={(e) => setSelectedNeighborhood(e.target.value)}
                className="w-full py-2 px-3 text-xs border border-gray-200 rounded bg-white text-[#1B2129]"
              >
                {neighborhoods.map((n) => (
                  <option key={n} value={n}>
                    {n === 'All' ? 'All Barbara Neighborhoods' : n}
                  </option>
                ))}
              </select>
            </div>

            {/* Max Price Slider */}
            <div className="sm:col-span-3">
              <div className="flex justify-between text-[11px] font-semibold text-[#1B2129] mb-1">
                <span>Max Price:</span>
                <span className="text-[#3D6945]">
                  {maxPrice >= 50000000 ? 'Any' : `$${(maxPrice / 1000000).toFixed(1)}M`}
                </span>
              </div>
              <input
                type="range"
                min={2000000}
                max={50000000}
                step={1000000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#3D6945] h-1.5 bg-gray-200 rounded cursor-pointer"
              />
            </div>

            {/* Min Beds */}
            <div className="sm:col-span-2">
              <select
                value={minBeds}
                onChange={(e) => setMinBeds(Number(e.target.value))}
                className="w-full py-2 px-3 text-xs border border-gray-200 rounded bg-white text-[#1B2129]"
              >
                <option value={0}>Any Beds</option>
                <option value={3}>3+ Bedrooms</option>
                <option value={4}>4+ Bedrooms</option>
                <option value={5}>5+ Bedrooms</option>
                <option value={6}>6+ Bedrooms</option>
              </select>
            </div>

          </div>

          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span>Showing <strong>{filteredProperties.length}</strong> of {barbaraProperties.length} Barbara Residences</span>
            {(search || maxPrice < 50000000 || minBeds > 0 || selectedNeighborhood !== 'All') && (
              <button
                onClick={() => {
                  setSearch('');
                  setMaxPrice(50000000);
                  setMinBeds(0);
                  setSelectedNeighborhood('All');
                }}
                className="text-[#3D6945] font-bold hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Properties Grid: Live Barbara Estates */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((prop) => (
            <div
              key={prop.id}
              className="group bg-[#EBE7DF] rounded-xs overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-200">
                  <img
                    src={prop.images[0]}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  
                  {/* Top-Right Wishlist Heart Icon */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(prop.id);
                    }}
                    aria-label={wishlistIds.includes(prop.id) ? 'Remove from wishlist' : 'Save to wishlist'}
                    title={wishlistIds.includes(prop.id) ? 'Saved in Wishlist' : 'Save to Wishlist'}
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all cursor-pointer z-10 ${
                      wishlistIds.includes(prop.id)
                        ? 'bg-white text-rose-500 scale-105'
                        : 'bg-white/95 hover:bg-white text-[#1B2129] hover:text-rose-500'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        wishlistIds.includes(prop.id) ? 'fill-rose-500 text-rose-500' : ''
                      }`}
                    />
                  </button>

                  {prop.isTrophyShowcase && (
                    <div className="absolute bottom-3 left-3 bg-[#E5C687] text-[#111822] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 shadow-md">
                      Trophy Showcase
                    </div>
                  )}

                  <div className="absolute top-3 left-3 bg-white/95 text-[#1B2129] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 shadow-sm">
                    {prop.neighborhood}
                  </div>
                </div>

                <div className="p-6">
                  <div className="font-sans text-3xl font-light text-[#1B2129] tracking-tight mb-1">
                    {prop.priceFormatted}
                  </div>
                  <h3 className="font-sans text-base font-bold text-[#1B2129] group-hover:text-[#3D6945] transition-colors mb-1 line-clamp-1">
                    {prop.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-4 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#3D6945]" />
                    <span className="truncate">{prop.address}</span>
                  </p>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4">
                    {prop.description}
                  </p>

                  <div className="flex items-center justify-between py-3 border-y border-black/10 text-xs text-gray-700 mb-4">
                    <span className="font-semibold">{prop.beds} Beds</span>
                    <span>•</span>
                    <span className="font-semibold">{prop.baths} Baths</span>
                    <span>•</span>
                    <span className="font-semibold">{prop.sqft.toLocaleString()} Sq Ft</span>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0 flex items-center gap-2">
                <button
                  onClick={() => onSelectProperty(prop)}
                  className="flex-1 py-2.5 bg-white border border-gray-300 hover:border-black text-[#1B2129] text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Inspect Details
                </button>
                <a
                  href={`https://wa.me/13108492741?text=Hello%20Rishi,%20I%20am%20interested%20in%20Barbara%20estate:%20${encodeURIComponent(prop.title)}%20(${prop.priceFormatted})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#25D366] text-white rounded hover:bg-[#20bd5a] transition-all"
                  title="WhatsApp Rishi"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                </a>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
