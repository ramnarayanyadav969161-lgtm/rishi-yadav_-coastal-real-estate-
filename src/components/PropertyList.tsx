import React, { useState, useMemo } from 'react';
import { 
  Building, 
  Palmtree, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  Filter, 
  ArrowUpDown, 
  Sparkles, 
  MessageCircle, 
  SlidersHorizontal,
  Check,
  Eye,
  Waves,
  Sun
} from 'lucide-react';
import { Property } from '../types/property';
import { AGENT_RISHI } from '../data/agent';

interface PropertyListProps {
  properties: Property[];
  selectedLocation: 'All' | 'Santa Monica' | 'Barbara';
  onLocationChange: (loc: 'All' | 'Santa Monica' | 'Barbara') => void;
  onSelectProperty: (property: Property) => void;
  onOpenAiReceptionist: () => void;
  externalSearchQuery?: string;
}

export const PropertyList: React.FC<PropertyListProps> = ({
  properties,
  selectedLocation,
  onLocationChange,
  onSelectProperty,
  onOpenAiReceptionist,
  externalSearchQuery = '',
}) => {
  const [maxPrice, setMaxPrice] = useState<number>(50000000);
  const [minBeds, setMinBeds] = useState<number>(0);
  const [selectedType, setSelectedType] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'sqft-desc'>('featured');
  const [searchInternal, setSearchInternal] = useState<string>('');

  const effectiveSearch = (externalSearchQuery || searchInternal).toLowerCase();

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      // Location check
      if (selectedLocation !== 'All' && p.location !== selectedLocation) {
        return false;
      }
      // Price check
      if (p.price > maxPrice) {
        return false;
      }
      // Beds check
      if (minBeds > 0 && p.beds < minBeds) {
        return false;
      }
      // Type check
      if (selectedType !== 'All' && p.propertyType !== selectedType) {
        return false;
      }
      // Search check
      if (effectiveSearch) {
        const titleMatch = p.title.toLowerCase().includes(effectiveSearch);
        const addressMatch = p.address.toLowerCase().includes(effectiveSearch);
        const neighborMatch = p.neighborhood.toLowerCase().includes(effectiveSearch);
        const typeMatch = p.propertyType.toLowerCase().includes(effectiveSearch);
        const descMatch = p.description.toLowerCase().includes(effectiveSearch);
        if (!titleMatch && !addressMatch && !neighborMatch && !typeMatch && !descMatch) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'sqft-desc') return b.sqft - a.sqft;
      // Default: showcase items first, then higher price
      if (a.isTrophyShowcase && !b.isTrophyShowcase) return -1;
      if (!a.isTrophyShowcase && b.isTrophyShowcase) return 1;
      return b.price - a.price;
    });
  }, [properties, selectedLocation, maxPrice, minBeds, selectedType, sortBy, effectiveSearch]);

  const santaMonicaCount = properties.filter((p) => p.location === 'Santa Monica').length;
  const barbaraCount = properties.filter((p) => p.location === 'Barbara').length;

  return (
    <section className="py-12 bg-[#FAF8F5]" id="properties-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION NAVIGATION & LOCATION TABS */}
        <div className="mb-8">
          <div className="text-center sm:text-left mb-6">
            <span className="text-[11px] uppercase tracking-widest font-bold text-[#8E6B2D] bg-[#F2EAE0] px-3 py-1 rounded-full border border-[#DFCDB6]">
              Prime California Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2A231C] mt-2">
              Explore Available Properties ({filteredProperties.length} of {properties.length})
            </h2>
            <p className="text-xs sm:text-sm text-[#7A6A58] mt-1">
              Select Santa Monica ({santaMonicaCount}) or Barbara ({barbaraCount}) to browse specific coastal sanctuaries.
            </p>
          </div>

          {/* TWO PRIMARY LOCATION ICONS / SWITCH BUTTONS */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onLocationChange('All')}
              className={`px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 border cursor-pointer ${
                selectedLocation === 'All'
                  ? 'bg-[#2A231C] text-[#FFFDF9] border-[#2A231C] shadow-md'
                  : 'bg-[#FFFDF9] text-[#554637] border-[#DFCDB6] hover:bg-[#F5EDE1]'
              }`}
            >
              <span>All Locations ({properties.length})</span>
            </button>

            {/* Icon 1: Santa Monica */}
            <button
              onClick={() => onLocationChange('Santa Monica')}
              className={`px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2.5 border cursor-pointer ${
                selectedLocation === 'Santa Monica'
                  ? 'bg-gradient-to-r from-[#C5A059] to-[#9E7A38] text-white border-[#C5A059] shadow-md shadow-[#C5A059]/20'
                  : 'bg-[#FFFDF9] text-[#554637] border-[#DFCDB6] hover:border-[#C5A059] hover:bg-[#F5EDE1]'
              }`}
            >
              <div className="w-5 h-5 rounded-md bg-[#FFFDF9]/20 flex items-center justify-center">
                <Building className="w-3.5 h-3.5" />
              </div>
              <span>Santa Monica, Los Angeles ({santaMonicaCount})</span>
            </button>

            {/* Icon 2: Barbara */}
            <button
              onClick={() => onLocationChange('Barbara')}
              className={`px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2.5 border cursor-pointer ${
                selectedLocation === 'Barbara'
                  ? 'bg-gradient-to-r from-[#5F8766] to-[#406746] text-white border-[#5F8766] shadow-md shadow-[#5F8766]/20'
                  : 'bg-[#FFFDF9] text-[#554637] border-[#DFCDB6] hover:border-[#5F8766] hover:bg-[#F5EDE1]'
              }`}
            >
              <div className="w-5 h-5 rounded-md bg-[#FFFDF9]/20 flex items-center justify-center">
                <Palmtree className="w-3.5 h-3.5" />
              </div>
              <span>Barbara / Santa Barbara ({barbaraCount})</span>
            </button>

            <button
              onClick={onOpenAiReceptionist}
              className="ml-auto px-4 py-2.5 rounded-2xl bg-[#FFFDF9] border border-[#DFCDB6] text-[#7A5B22] text-xs font-bold uppercase tracking-wider hover:bg-[#F2EAE0] transition-all flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Ask AI Property Counts</span>
            </button>
          </div>
        </div>

        {/* REFINED FILTER CONTROLS BAR (LUXURY LIGHT DESIGN) */}
        <div className="bg-[#FFFDF9] border border-[#E2D5C3] rounded-2xl p-4 sm:p-5 mb-8 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Price Filter Slider */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-[#554637]">Max Price</span>
                <span className="font-serif font-bold text-[#8E6B2D]">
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
                className="w-full accent-[#C5A059] bg-[#EFE7DC] h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#8C7D6B] mt-1">
                <span>$2M</span>
                <span>$25M</span>
                <span>$50M</span>
              </div>
            </div>

            {/* Bedrooms selector */}
            <div>
              <label className="block text-xs font-semibold text-[#554637] mb-1.5">Bedrooms</label>
              <div className="flex items-center gap-1">
                {[0, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    onClick={() => setMinBeds(num)}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                      minBeds === num
                        ? 'bg-[#C5A059] text-white border-[#C5A059]'
                        : 'bg-[#F9F5EE] text-[#554637] border-[#E8DFD3] hover:bg-[#F2EAE0]'
                    }`}
                  >
                    {num === 0 ? 'All' : `${num}+`}
                  </button>
                ))}
              </div>
            </div>

            {/* Architecture Type */}
            <div>
              <label className="block text-xs font-semibold text-[#554637] mb-1.5">Architecture Style</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full py-1.5 px-3 rounded-lg bg-[#F9F5EE] border border-[#E8DFD3] text-xs font-medium text-[#2A231C] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
              >
                <option value="All">All Architectural Styles</option>
                <option value="Modern Villa">Modern Villa</option>
                <option value="Oceanfront Estate">Oceanfront Estate</option>
                <option value="Spanish Revival">Spanish Revival</option>
                <option value="Architectural Masterpiece">Architectural Masterpiece</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Coastal Contemporary">Coastal Contemporary</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label className="block text-xs font-semibold text-[#554637] mb-1.5">Sort Listings</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full py-1.5 px-3 rounded-lg bg-[#F9F5EE] border border-[#E8DFD3] text-xs font-medium text-[#2A231C] focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
              >
                <option value="featured">Featured / Trophy First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="sqft-desc">Largest Living Area</option>
              </select>
            </div>

          </div>

          {/* Active filters summary */}
          <div className="mt-4 pt-3 border-t border-[#F2EAE0] flex flex-wrap items-center justify-between text-xs text-[#7A6A58] gap-2">
            <div className="flex items-center gap-2">
              <span>Showing <strong>{filteredProperties.length}</strong> matching luxury estates</span>
              {selectedLocation !== 'All' && (
                <span className="bg-[#EFE7DC] text-[#4A3B2B] px-2 py-0.5 rounded text-[11px] font-semibold">
                  Location: {selectedLocation}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {(maxPrice < 50000000 || minBeds > 0 || selectedType !== 'All' || effectiveSearch) && (
                <button
                  onClick={() => {
                    setMaxPrice(50000000);
                    setMinBeds(0);
                    setSelectedType('All');
                    setSearchInternal('');
                  }}
                  className="text-xs text-[#8E6B2D] font-bold hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* PROPERTIES GRID (30 PROPERTIES) */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-16 bg-[#FFFDF9] rounded-3xl border border-[#DFCDB6] p-8">
            <p className="font-serif text-xl font-bold text-[#2A231C] mb-2">
              No properties matched your exact criteria
            </p>
            <p className="text-sm text-[#7A6A58] mb-6">
              Try adjusting the price slider or ask our AI Receptionist to find matching off-market properties.
            </p>
            <button
              onClick={() => {
                setMaxPrice(50000000);
                setMinBeds(0);
                setSelectedType('All');
                onLocationChange('All');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#8E6B2D] text-white text-xs font-bold uppercase tracking-wider"
            >
              View All {properties.length} Properties
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((prop) => (
              <div
                key={prop.id}
                className="group bg-[#FFFDF9] rounded-2xl border border-[#E2D5C3] hover:border-[#C5A059] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Image */}
                <div className="relative aspect-[16/11] overflow-hidden bg-[#ECE4D8]">
                  <img
                    src={prop.images[0]}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  
                  {/* Top badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs ${
                      prop.location === 'Santa Monica'
                        ? 'bg-[#FFFDF9]/95 text-[#8E6B2D] border border-[#DFCDB6]'
                        : 'bg-[#FFFDF9]/95 text-[#3D6945] border border-[#B6D0BA]'
                    }`}>
                      {prop.location}
                    </span>

                    {prop.isTrophyShowcase && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#8E6B2D] text-white shadow-xs flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#EFE7DC]" />
                        Showcase
                      </span>
                    )}
                  </div>

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                    <span className="font-serif text-2xl font-bold drop-shadow-md text-white">
                      {prop.priceFormatted}
                    </span>
                    <span className="text-[11px] font-semibold bg-black/40 backdrop-blur-md px-2 py-0.5 rounded text-slate-100">
                      {prop.propertyType}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#2A231C] group-hover:text-[#8E6B2D] transition-colors line-clamp-1 mb-1">
                      {prop.title}
                    </h3>
                    <p className="text-xs text-[#7A6A58] flex items-center gap-1 mb-3">
                      <MapPin className="w-3 h-3 text-[#C5A059] shrink-0" />
                      <span className="truncate">{prop.neighborhood}</span>
                    </p>
                    <p className="text-xs text-[#5E5041] line-clamp-2 leading-relaxed mb-4">
                      {prop.description}
                    </p>

                    {/* Specs Row */}
                    <div className="flex items-center justify-between text-xs py-2.5 px-3 bg-[#FAF6F0] rounded-xl border border-[#EFE7DC] mb-4 text-[#554637]">
                      <span className="flex items-center gap-1 font-semibold">
                        <Bed className="w-3.5 h-3.5 text-[#8E6B2D]" />
                        {prop.beds} Beds
                      </span>
                      <span className="text-[#D8CCBD]">•</span>
                      <span className="flex items-center gap-1 font-semibold">
                        <Bath className="w-3.5 h-3.5 text-[#8E6B2D]" />
                        {prop.baths} Baths
                      </span>
                      <span className="text-[#D8CCBD]">•</span>
                      <span className="flex items-center gap-1 font-semibold">
                        <Maximize2 className="w-3.5 h-3.5 text-[#8E6B2D]" />
                        {prop.sqft.toLocaleString()} sf
                      </span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-2 pt-1 border-t border-[#F2EAE0]">
                    <button
                      onClick={() => onSelectProperty(prop)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-[#F6F0E7] hover:bg-[#8E6B2D] hover:text-white text-[#554637] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Estate</span>
                    </button>

                    <a
                      href={`https://wa.me/13108492741?text=Hi%20Rishi,%20I%20am%20interested%20in%20${encodeURIComponent(prop.title)}%20(${prop.priceFormatted},%20${prop.location})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-[#25D366] text-white hover:bg-[#20bd5a] transition-all shadow-xs"
                      title="Direct WhatsApp with Rishi"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                    </a>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
