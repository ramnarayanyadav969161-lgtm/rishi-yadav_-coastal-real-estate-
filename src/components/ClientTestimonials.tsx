import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { AGENT_RISHI } from '../data/agent';

interface ClientTestimonialsProps {
  onOpenConnectDrawer: () => void;
}

export const ClientTestimonials: React.FC<ClientTestimonialsProps> = ({
  onOpenConnectDrawer,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);

  const testimonials = [
    {
      client: 'ROGER B.',
      role: 'Montecito Estate Buyer ($48,000,000)',
      text: 'Rishi is extremely professional. He guided our family through acquiring one of the most breathtaking estates in Santa Barbara and managed the complex escrow terms with precision. He qualifies potential properties, negotiates with authority, and produces paperwork efficiently. Truly exceptional representation.',
    },
    {
      client: 'MARCUS & ELENA STERLING',
      role: 'Tech Founders & Angel Investors (Santa Monica $42,000,000)',
      text: 'Working with Rishi was a masterclass in coastal real estate. His discretion, intimate neighborhood knowledge of Santa Monica Canyon, and relentless dedication helped us secure our dream home completely off-market before anyone else.',
    },
    {
      client: 'DR. SORAYA VANCE',
      role: 'Biotech Executive (North of Montana $15,800,000)',
      text: 'Rishi sold our home in just 11 days at 99.4% of asking price, while concurrently finding us our new modern villa. Seamless, transparent, and always available on WhatsApp day and night.',
    },
    {
      client: 'DAVID H. KENSINGTON',
      role: 'Private Equity Managing Director (Padaro Lane $24,750,000)',
      text: 'Rishi’s command of the Santa Barbara market is second to none. He understands high-net-worth confidentiality, zoning intricacies, and architectural value better than any advisor on the West Coast.',
    }
  ];

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1));
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev < testimonials.length - 1 ? prev + 1 : 0));
  };

  const current = testimonials[currentIdx];

  return (
    <section className="relative min-h-[520px] lg:min-h-[640px] flex items-center text-white overflow-hidden py-14 sm:py-24">
      
      {/* Background: Coastal homes by the beach & shoreline rocks */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=85"
          alt="Coastal California Shoreline Homes"
          className="w-full h-full object-cover object-center"
        />
        {/* Coastal blue tone overlay */}
        <div className="absolute inset-0 bg-[#284860]/85 backdrop-blur-[1px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 w-full">
        
        {/* Top Centered Title: WHAT MY CLIENTS SAY */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="font-sans text-2xl sm:text-5xl font-light tracking-[0.14em] sm:tracking-[0.25em] uppercase text-white drop-shadow-md">
            What My Clients Say
          </h2>
        </div>

        {/* Content Box: [ RY ] Square Logo Box on Left + Quote on Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Left Square Monogram Box [ RY ] - Exactly like [ EA ] in Screenshot 5 */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="w-36 h-36 sm:w-44 sm:h-44 border-2 border-white flex flex-col items-center justify-center font-serif text-5xl sm:text-6xl text-white tracking-widest bg-white/5 backdrop-blur-xs shadow-2xl">
              RY
              <span className="text-[9px] uppercase tracking-[0.3em] font-sans font-light mt-1">
                Luxury Estates
              </span>
            </div>
          </div>

          {/* Right Quote & Attribution - Screenshot 5 */}
          <div className="md:col-span-8 text-white space-y-4 text-left">
            <p className="font-sans text-base sm:text-lg md:text-xl font-light leading-relaxed text-white/95">
              "{current.text}"
            </p>

            <div className="pt-2">
              <span className="font-sans text-sm sm:text-base font-bold uppercase tracking-wider text-white block">
                — {current.client}
              </span>
              <span className="text-xs text-white/70 block font-light">
                {current.role}
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Pagination & Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 max-w-5xl mx-auto mt-10 sm:mt-16 pt-6 border-t border-white/20">
          
          {/* Pagination: 01 / 04 with controls */}
          <div className="flex items-center gap-4">
            <span className="font-sans text-sm sm:text-base font-bold tracking-widest text-white">
              0{currentIdx + 1} <span className="text-white/50">/ 0{testimonials.length}</span>
            </span>

            <div className="flex items-center gap-1">
              <button
                onClick={handlePrev}
                className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
                aria-label="Previous quote"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors"
                aria-label="Next quote"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Boxed Button */}
          <button
            onClick={onOpenConnectDrawer}
            className="px-5 sm:px-8 py-3 sm:py-3.5 border-2 border-white text-white font-sans text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] font-bold hover:bg-white hover:text-[#162738] transition-all shadow-md cursor-pointer"
          >
            View All Reviews
          </button>
        </div>

      </div>
    </section>
  );
};
