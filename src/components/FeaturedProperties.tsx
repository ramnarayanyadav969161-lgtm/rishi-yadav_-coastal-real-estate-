import React, { useState, useMemo } from 'react';
import { 
  Building, 
  Palmtree, 
  Sparkles, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  ArrowRight, 
  MessageCircle, 
  Search,
  Filter,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import { Property } from '../types/property';
import { AGENT_RISHI } from '../data/agent';

interface FeaturedPropertiesProps {
  properties: Property[];
  selectedLocation: 'All' | 'Santa Monica' | 'Barbara';
  onLocationChange: (loc: 'All' | 'Santa Monica' | 'Barbara') => void;
  onSelectProperty: (property: Property) => void;
  onOpenAiReceptionist: () => void;
}

export const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({
  properties,
  selectedLocation,
  onLocationChange,
  onSelectProperty,
  onOpenAiReceptionist,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(50000000);
  const [minBeds, setMinBeds] = useState(0);
  const [showOnlyShowcase, setShowOnlyShowcase] = useState(false);

  const santaMonicaCount = properties.filter((p) => p.location === 'Santa Monica').length;
  const barbaraCount = properties.filter((p) => p.location === 'Barbara').length;
  const showcaseCount = properties.filter((p) => p.isTrophyShowcase).length;

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      if (selectedLocation !== 'All' && p.location !== selectedLocation) return false;
      if (showOnlyShowcase && !p.isTrophyShowcase) return false;
      if (p.price > maxPrice) return false;
      if (minBeds > 0 && p.beds < minBeds) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchAddress = p.address.toLowerCase().includes(q);
        const matchNeighbor = p.neighborhood.toLowerCase().includes(q);
        const matchType = p.propertyType.toLowerCase().includes(q);
        if (!matchTitle && !matchAddress && !matchNeighbor && !matchType) return false;
      }
      return true;
    }).sort((a, b) => {
      // Trophy showcase estates highlighted first
      if (a.isTrophyShowcase && !b.isTrophyShowcase) return -1;
      if (!a.isTrophyShowcase && b.isTrophyShowcase) return 1;
      return b.price - a.price;
    });
  }, [properties, selectedLocation, showOnlyShowcase, maxPrice, minBeds, searchQuery]);

  return (
    <section id="featured-properties" className="bg-[#FAF7F2] py-20 lg:py-28 border-b border-[#E8DFD3]/60">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Headline - Exact pattern from Screenshot 6 (FEATURED PROPERTIES) */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-light tracking-[0.2em] uppercase text-[#1B2129] mb-4">
            Featured Properties
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#606975] font-light max-w-2xl mx-auto">
            Explore {properties.length} signature coastal estates across Santa Monica and Barbara. Filter by enclave or consult our AI Receptionist for pricing.
          </p>
        </div>

        {/* 2 PROMINENT LOCATION ICONS & SHOWCASE FILTERS */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          
          {/* All Listings */}
          <button
            onClick={() => {
              setShowOnlyShowcase(false);
              onLocationChange('All');
            }}
            className={`px-6 py-3.5 rounded-xs text-xs font-bold uppercase tracking-[0.18em] transition-all cursor-pointer border ${
              selectedLocation === 'All' && !showOnlyShowcase
                ? 'bg-[#1B2129] text-white border-[#1B2129] shadow-md'
                : 'bg-white text-[#1B2129] border-gray-300 hover:border-black'
            }`}
          >
            All Estates ({properties.length})
          </button>

          {/* Icon 1: Santa Monica */}
          <button
            onClick={() => {
              setShowOnlyShowcase(false);
              onLocationChange('Santa Monica');
            }}
            className={`px-6 py-3.5 rounded-xs text-xs font-bold uppercase tracking-[0.18em] transition-all flex items-center gap-2.5 cursor-pointer border ${
              selectedLocation === 'Santa Monica' && !showOnlyShowcase
                ? 'bg-[#8E6B2D] text-white border-[#8E6B2D] shadow-md'
                : 'bg-white text-[#1B2129] border-gray-300 hover:border-[#8E6B2D]'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Properties in Santa Monica ({santaMonicaCount})</span>
          </button>

          {/* Icon 2: Barbara */}
          <button
            onClick={() => {
              setShowOnlyShowcase(false);
              onLocationChange('Barbara');
            }}
            className={`px-6 py-3.5 rounded-xs text-xs font-bold uppercase tracking-[0.18em] transition-all flex items-center gap-2.5 cursor-pointer border ${
              selectedLocation === 'Barbara' && !showOnlyShowcase
                ? 'bg-[#3D6945] text-white border-[#3D6945] shadow-md'
                : 'bg-white text-[#1B2129] border-gray-300 hover:border-[#3D6945]'
            }`}
          >
            <Palmtree className="w-4 h-4" />
            <span>Properties in Barbara ({barbaraCount})</span>
          </button>

          {/* Trophy Showcase Estates Filter */}
          <button
            onClick={() => setShowOnlyShowcase(!showOnlyShowcase)}
            className={`px-6 py-3.5 rounded-xs text-xs font-bold uppercase tracking-[0.18em] transition-all flex items-center gap-2 cursor-pointer border ${
              showOnlyShowcase
                ? 'bg-[#E5C687] text-[#1B2129] border-[#E5C687] shadow-md'
                : 'bg-white text-[#8E6B2D] border-[#DFCDB6] hover:bg-[#FAF5EE]'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#8E6B2D]" />
            <span>{showcaseCount} Showcase Trophy Estates ($34M-$48M)</span>
          </button>

          {/* AI Receptionist Button */}
          <button
            onClick={onOpenAiReceptionist}
            className="px-5 py-3.5 rounded-xs text-xs font-bold uppercase tracking-[0.18em] bg-[#FAF5EE] text-[#8E6B2D] border border-[#DFCDB6] hover:border-[#8E6B2D] transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask AI Property Counts</span>
          </button>
        </div>

        {/* Refined Search & Filter Toolbar */}
        <div className="bg-white border border-[#E8DFD3] p-4 rounded-xs mb-10 max-w-4xl mx-auto shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            
            {/* Search */}
            <div className="sm:col-span-6 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Ocean Ave, Montecito, address, style..."
                className="w-full pl-10 pr-3 py-2 text-xs text-[#1B2129] border border-gray-200 rounded-xs focus:outline-none focus:border-black"
              />
            </div>

            {/* Price Slider */}
            <div className="sm:col-span-4">
              <div className="flex justify-between text-[11px] font-semibold text-[#1B2129] mb-1">
                <span>Max Price:</span>
                <span className="text-[#8E6B2D]">
                  {maxPrice >= 50000000 ? 'Any ($50M+)' : `$${(maxPrice / 1000000).toFixed(1)}M`}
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

            {/* Beds */}
            <div className="sm:col-span-2">
              <select
                value={minBeds}
                onChange={(e) => setMinBeds(Number(e.target.value))}
                className="w-full py-2 px-2 text-xs border border-gray-200 rounded-xs bg-white text-[#1B2129]"
              >
                <option value={0}>Any Beds</option>
                <option value={3}>3+ Beds</option>
                <option value={4}>4+ Beds</option>
                <option value={5}>5+ Beds</option>
                <option value={6}>6+ Beds</option>
              </select>
            </div>

          </div>
        </div>

        {/* 2-COLUMN & 3-COLUMN EDITORIAL PROPERTY GRID (Exact pattern from Screenshot 6) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProperties.map((prop, idx) => {
            // Assign luxury badges similar to Screenshot 6 (FOR LEASE, POCKET LISTING, EXCLUSIVE)
            const badgeText = prop.isTrophyShowcase 
              ? 'EXCLUSIVE SHOWCASE' 
              : prop.status === 'Off-Market' 
              ? 'POCKET LISTING' 
              : prop.price < 5000000 
              ? 'FEATURED RESIDENCE' 
              : 'FOR SALE';

            return (
              <div
                key={prop.id}
                className="group flex flex-col bg-[#EBE7DF] rounded-xs overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
              >
                {/* Photo Area matching Screenshot 6 */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-200">
                  <img
                    src={prop.images[0]}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Top Right Blue Badge (Exact as in Screenshot 6: FOR LEASE / POCKET LISTING) */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-[#2B7D9E] text-white text-[10px] font-bold uppercase tracking-[0.16em] px-3.5 py-1.5 shadow-md">
                      {badgeText}
                    </span>
                  </div>

                  {/* Top Left Location Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/95 text-[#1B2129] text-[10px] font-bold uppercase tracking-wider px-3 py-1 shadow-sm">
                      {prop.location}
                    </span>
                  </div>

                  {/* Script annotation over image like "long island sound" in Screenshot 6 */}
                  <div className="absolute bottom-3 left-4 text-white/90">
                    <span className="font-serif italic text-xl drop-shadow-md">
                      {prop.neighborhood}
                    </span>
                  </div>
                </div>

                {/* Details Section under Photo (Warm stone background from Screenshot 6) */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Big Clean Price formatted (Screenshot 6: $1,895,000) */}
                    <div className="font-sans text-3xl sm:text-4xl font-light text-[#1B2129] tracking-tight mb-2">
                      {prop.priceFormatted}
                    </div>

                    {/* Property Title & Address */}
                    <h3 className="font-sans text-lg font-bold text-[#1B2129] group-hover:text-[#8E6B2D] transition-colors mb-1">
                      {prop.title}
                    </h3>
                    <p className="text-xs text-[#606975] flex items-center gap-1 mb-4">
                      <MapPin className="w-3.5 h-3.5 text-[#8E6B2D]" />
                      <span>{prop.address}</span>
                    </p>

                    <p className="text-xs text-[#525B68] line-clamp-2 leading-relaxed mb-4">
                      {prop.description}
                    </p>

                    {/* Specs Row */}
                    <div className="flex items-center gap-6 py-3 border-y border-black/10 text-xs text-[#404652] mb-4">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Bed className="w-4 h-4 text-[#8E6B2D]" />
                        <strong>{prop.beds}</strong> Beds
                      </span>
                      <span className="flex items-center gap-1.5 font-medium">
                        <Bath className="w-4 h-4 text-[#8E6B2D]" />
                        <strong>{prop.baths}</strong> Baths
                      </span>
                      <span className="flex items-center gap-1.5 font-medium">
                        <Maximize2 className="w-4 h-4 text-[#8E6B2D]" />
                        <strong>{prop.sqft.toLocaleString()}</strong> Sq Ft
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => onSelectProperty(prop)}
                      className="flex-1 py-3 px-4 bg-white border border-gray-300 hover:border-black text-[#1B2129] text-xs font-bold uppercase tracking-[0.16em] transition-all text-center"
                    >
                      Inspect Estate
                    </button>

                    <a
                      href={`https://wa.me/13108492741?text=Hello%20Rishi,%20I%20would%20like%20details%20for%20${encodeURIComponent(prop.title)}%20(${prop.priceFormatted},%20${prop.location})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 bg-[#25D366] text-white hover:bg-[#20bd5a] transition-all flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                      title="WhatsApp Rishi"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      <span className="hidden sm:inline">WhatsApp</span>
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
