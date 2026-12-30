import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  Sparkles, 
  MessageCircle, 
  Search, 
  Eye, 
  Home,
  SlidersHorizontal,
  Building,
  Palmtree,
  Waves,
  Heart
} from 'lucide-react';
import { Property } from '../types/property';
import { AGENT_RISHI } from '../data/agent';

interface SearchPageProps {
  properties: Property[];
  wishlistIds: string[];
  onToggleWishlist: (propertyId: string) => void;
  onOpenWishlist: () => void;
  onBackToHome: () => void;
  onSelectProperty: (property: Property) => void;
  onOpenAiReceptionist: () => void;
  onGoToSantaMonica: () => void;
  onGoToBarbara: () => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({
  properties,
  wishlistIds,
  onToggleWishlist,
  onOpenWishlist,
  onBackToHome,
  onSelectProperty,
  onOpenAiReceptionist,
  onGoToSantaMonica,
  onGoToBarbara,
}) => {
  const [search, setSearch] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<'All' | 'Santa Monica' | 'Barbara'>('All');
  const [maxPrice, setMaxPrice] = useState(50000000);
  const [minBeds, setMinBeds] = useState(0);
  const [onlyOceanView, setOnlyOceanView] = useState(false);
  const [onlyPool, setOnlyPool] = useState(false);
  const [sortBy, setSortBy] = useState<'price-desc' | 'price-asc' | 'sqft-desc'>('price-desc');

  const smCount = useMemo(
    () => properties.filter((p) => p.location === 'Santa Monica').length,
    [properties]
  );
  const sbCount = useMemo(
    () => properties.filter((p) => p.location === 'Barbara').length,
    [properties]
  );
  const totalCount = properties.length;

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (selectedLocation !== 'All' && p.location !== selectedLocation) return false;
      if (p.price > maxPrice) return false;
      if (minBeds > 0 && p.beds < minBeds) return false;
      if (onlyOceanView && !p.oceanView) return false;
      if (onlyPool && !p.pool) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.neighborhood.toLowerCase().includes(q) ||
          p.propertyType.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        );
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'sqft-desc') return b.sqft - a.sqft;
      return b.price - a.price;
    });
  }, [properties, selectedLocation, maxPrice, minBeds, onlyOceanView, onlyPool, search, sortBy]);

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
            <span className="text-[#8E6B2D] font-bold">Home Search &amp; Complete Portfolio</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              onClick={onOpenWishlist}
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#DFCDB6] hover:border-[#8E6B2D] text-xs font-bold uppercase tracking-wider text-[#1B2129] flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Heart className={`w-3.5 h-3.5 ${wishlistIds.length > 0 ? 'fill-rose-500 text-rose-500' : 'text-[#8E6B2D]'}`} />
              <span>Wishlist ({wishlistIds.length})</span>
            </button>
            <button
              onClick={onGoToSantaMonica}
              className="text-xs uppercase tracking-wider font-semibold text-[#8E6B2D] hover:underline"
            >
              Santa Monica ({smCount})
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={onGoToBarbara}
              className="text-xs uppercase tracking-wider font-semibold text-[#3D6945] hover:underline"
            >
              Barbara ({sbCount})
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

      {/* Page Title */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mb-8 text-center sm:text-left">
        <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-wide text-[#1B2129] mb-2">
          Coastal Real Estate Search
        </h1>
        <p className="text-sm text-gray-600 max-w-2xl">
          Search across {totalCount} exclusive estates in Santa Monica and Barbara. Filter by price, ocean views, and architectural layout.
        </p>
      </div>

      {/* Advanced Filter Box */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-[#E8DFD3] shadow-xs space-y-4">
          
          {/* Top Row: Search & Location Switcher */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by neighborhood, street, property style, or feature..."
                className="w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white text-[#1B2129]"
              />
            </div>

            <div className="md:col-span-6 flex items-center gap-2">
              <button
                onClick={() => setSelectedLocation('All')}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all ${
                  selectedLocation === 'All'
                    ? 'bg-[#1B2129] text-white border-[#1B2129]'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                All ({totalCount})
              </button>
              <button
                onClick={() => setSelectedLocation('Santa Monica')}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all flex items-center justify-center gap-1.5 ${
                  selectedLocation === 'Santa Monica'
                    ? 'bg-[#8E6B2D] text-white border-[#8E6B2D]'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <Building className="w-3.5 h-3.5" />
                <span>Santa Monica ({smCount})</span>
              </button>
              <button
                onClick={() => setSelectedLocation('Barbara')}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all flex items-center justify-center gap-1.5 ${
                  selectedLocation === 'Barbara'
                    ? 'bg-[#3D6945] text-white border-[#3D6945]'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <Palmtree className="w-3.5 h-3.5" />
                <span>Barbara ({sbCount})</span>
              </button>
            </div>
          </div>

          {/* Second Row: Sliders & Checkboxes */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-3 border-t border-gray-100">
            <div className="sm:col-span-4">
              <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                <span>Max Budget:</span>
                <span className="text-[#8E6B2D] font-bold">
                  {maxPrice >= 50000000 ? 'Any ($50M+)' : `$${(maxPrice / 1000000).toFixed(1)} Million`}
                </span>
              </div>
              <input
                type="range"
                min={2000000}
                max={50000000}
                step={1000000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#8E6B2D] h-1.5 bg-gray-200 rounded cursor-pointer"
              />
            </div>

            <div className="sm:col-span-3">
              <select
                value={minBeds}
                onChange={(e) => setMinBeds(Number(e.target.value))}
                className="w-full py-2 px-3 text-xs border border-gray-200 rounded-lg bg-white text-[#1B2129]"
              >
                <option value={0}>Any Bedroom Count</option>
                <option value={3}>3+ Bedrooms</option>
                <option value={4}>4+ Bedrooms</option>
                <option value={5}>5+ Bedrooms</option>
                <option value={6}>6+ Bedrooms</option>
              </select>
            </div>

            <div className="sm:col-span-3 flex items-center gap-4 text-xs font-medium text-gray-700">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyOceanView}
                  onChange={(e) => setOnlyOceanView(e.target.checked)}
                  className="rounded text-[#8E6B2D] accent-[#8E6B2D]"
                />
                <span>Ocean Views Only</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyPool}
                  onChange={(e) => setOnlyPool(e.target.checked)}
                  className="rounded text-[#8E6B2D] accent-[#8E6B2D]"
                />
                <span>Swimming Pool</span>
              </label>
            </div>

            <div className="sm:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full py-2 px-3 text-xs border border-gray-200 rounded-lg bg-white text-[#1B2129]"
              >
                <option value="price-desc">Price: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="sqft-desc">Living Area: Largest</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
            <span>Showing <strong>{filtered.length}</strong> matching coastal residences</span>
            <button
              onClick={onOpenAiReceptionist}
              className="text-[#8E6B2D] font-bold flex items-center gap-1 hover:underline"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Receptionist for recommendations</span>
            </button>
          </div>

        </div>
      </div>

      {/* Grid of 30 Properties */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((prop) => (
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
                    {prop.location} • {prop.neighborhood}
                  </div>
                </div>

                <div className="p-6">
                  <div className="font-sans text-3xl font-light text-[#1B2129] tracking-tight mb-1">
                    {prop.priceFormatted}
                  </div>
                  <h3 className="font-sans text-base font-bold text-[#1B2129] group-hover:text-[#8E6B2D] transition-colors mb-1 line-clamp-1">
                    {prop.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-4 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#8E6B2D]" />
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
                  href={`https://wa.me/13108492741?text=Hello%20Rishi,%20I%20am%20interested%20in:%20${encodeURIComponent(prop.title)}%20(${prop.priceFormatted},%20${prop.location})`}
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
