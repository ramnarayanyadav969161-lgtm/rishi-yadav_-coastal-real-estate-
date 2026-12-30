import React from 'react';
import { Sparkles, ArrowRight, Building, Palmtree, Bot } from 'lucide-react';
import { AGENT_RISHI } from '../data/agent';

interface EnvisionStatsProps {
  onSearchClick: () => void;
  onValuationClick: () => void;
  onConnectClick: () => void;
  onMeetAgentClick: () => void;
  onSelectSantaMonica: () => void;
  onSelectBarbara: () => void;
}

export const EnvisionStats: React.FC<EnvisionStatsProps> = ({
  onSearchClick,
  onValuationClick,
  onConnectClick,
  onMeetAgentClick,
  onSelectSantaMonica,
  onSelectBarbara,
}) => {
  return (
    <section className="bg-white py-20 border-b border-[#E8DFD3]/60">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Header - Exact wording & typography from Screenshot 2 */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-light tracking-[0.16em] uppercase text-[#1B2129] mb-4">
            Envision Your Next Move
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#606975] font-normal tracking-wide max-w-2xl mx-auto">
            From investment opportunities to dream homes, Rishi has the pulse on coastal real estate.
          </p>
        </div>

        {/* 3 Key Numerical Stats - Exact 3-column layout from Screenshot 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-4xl mx-auto mb-20">
          <div>
            <span className="block font-sans text-5xl sm:text-6xl font-light text-[#1B2129] tracking-tight">
              14
            </span>
            <span className="block font-sans text-xs sm:text-sm text-[#737D8C] uppercase tracking-[0.18em] font-medium mt-2">
              Years of Experience
            </span>
          </div>

          <div>
            <span className="block font-sans text-5xl sm:text-6xl font-light text-[#1B2129] tracking-tight">
              $420M+
            </span>
            <span className="block font-sans text-xs sm:text-sm text-[#737D8C] uppercase tracking-[0.18em] font-medium mt-2">
              Career Closed Volume
            </span>
          </div>

          <div>
            <span className="block font-sans text-5xl sm:text-6xl font-light text-[#1B2129] tracking-tight">
              165+
            </span>
            <span className="block font-sans text-xs sm:text-sm text-[#737D8C] uppercase tracking-[0.18em] font-medium mt-2">
              Clients Represented
            </span>
          </div>
        </div>

        {/* 3 Visual Action Cards - Exact layout & overlay patterns from Screenshot 2 & 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Meet Rishi / Home Search */}
          <div 
            onClick={onSearchClick}
            className="group relative aspect-[3/4] overflow-hidden rounded-xs cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
              alt="Rishi Yadav Real Estate"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35 group-hover:via-black/15 transition-all" />

            {/* Top-left scripted "Meet Rishi" */}
            <div className="absolute top-6 left-6 text-white">
              <span className="block text-xs uppercase tracking-[0.25em] font-medium text-white/80">Meet</span>
              <span className="font-serif italic text-3xl sm:text-4xl font-normal text-white drop-shadow-md">
                Rishi
              </span>
            </div>

            {/* Bottom info badge box [RY] */}
            <div className="absolute bottom-6 left-6 right-6 text-white text-center flex flex-col items-center">
              <div className="bg-white/95 text-[#1B2129] p-4 rounded-xs w-full max-w-xs shadow-lg mb-3">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_dnoaccdnoaccdnoa_89e86099.png"
                  alt="Rishi Yadav Logo"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#E5C687] mx-auto shadow-md mb-1.5"
                />
                <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#1B2129]">
                  Rishi Yadav
                </h4>
                <p className="text-[10px] uppercase tracking-widest text-[#737D8C] font-semibold">
                  Luxury Properties
                </p>
                <div className="text-[11px] font-bold text-[#8E6B2D] mt-1 border-t border-gray-200 pt-1">
                  $420M+ in Sales • Santa Monica &amp; Barbara
                </div>
              </div>

              <span className="font-sans text-xl sm:text-2xl font-light uppercase tracking-[0.2em] text-white drop-shadow-md group-hover:tracking-[0.25em] transition-all">
                Home Search
              </span>
            </div>
          </div>

          {/* Card 2: Sailboat / Home Valuation & 30 Properties */}
          <div 
            onClick={onValuationClick}
            className="group relative aspect-[3/4] overflow-hidden rounded-xs cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
              alt="Coastal California Waters"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Subtle blue/ocean darkening */}
            <div className="absolute inset-0 bg-[#162738]/50 group-hover:bg-[#162738]/40 transition-colors" />

            {/* Centered Large Bold Text: HOME VALUATION (Exact as Screenshot 2 & 3) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#E5C687] font-semibold mb-2">
                Santa Monica &amp; Barbara
              </span>
              <h3 className="font-sans text-3xl sm:text-4xl font-light uppercase tracking-[0.22em] text-white drop-shadow-lg leading-tight">
                Home <br />
                Valuation
              </h3>
              <div className="w-12 h-0.5 bg-white/60 my-4 group-hover:w-20 transition-all" />
              <p className="text-xs tracking-wider text-white/80 max-w-xs font-light">
                Discover the current market valuation of your coastal estate with Rishi's proprietary pricing data.
              </p>
            </div>
          </div>

          {/* Card 3: Lighthouse / Let's Connect (Screenshot 2 & 3) */}
          <div 
            onClick={onConnectClick}
            className="group relative aspect-[3/4] overflow-hidden rounded-xs cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <img
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
              alt="Coastal Lighthouse Pacific Shore"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-[#111A24]/45 group-hover:bg-[#111A24]/35 transition-colors" />

            {/* Bottom Centered Bold Text: LET'S CONNECT (Screenshot 2 & 3) */}
            <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 p-6 text-center text-white">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#E5C687] font-semibold mb-2">
                Private Advisory &amp; AI Concierge
              </span>
              <h3 className="font-sans text-2xl sm:text-3xl font-light uppercase tracking-[0.22em] text-white drop-shadow-md">
                Let's Connect
              </h3>
              <div className="mt-3 flex items-center gap-2 text-xs text-white/80 group-hover:text-white transition-colors">
                <span>WhatsApp • Direct Email • AI Receptionist</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
