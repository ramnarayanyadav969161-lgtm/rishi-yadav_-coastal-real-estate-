import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Search,
  ChevronDown,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface HeroProps {
  onSearchClick: () => void;
  onSelectLocation: (loc: 'Santa Monica' | 'Barbara') => void;
  onOpenAiReceptionist: () => void;
  santaMonicaCount: number;
  barbaraCount: number;
}

export const Hero: React.FC<HeroProps> = ({
  onSearchClick,
  onSelectLocation,
  onOpenAiReceptionist,
  santaMonicaCount,
  barbaraCount,
}) => {
  const scrollToEnclaves = () => {
    const el = document.getElementById('coastal-enclaves');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative w-full overflow-hidden">
      {/* FULL-SCREEN (100svh) MAIN HERO CANVAS: White line comes right AFTER the full screen */}
      <div className="relative min-h-[100svh] flex flex-col justify-between pt-20 sm:pt-24">
        {/* Background Image: User Uploaded Aerial Luxury Estate (Mobile & Laptop Focal Tuned) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/aistudio/image_search_1796982107992_551de5e2.jpg"
            alt="Rishi Yadav Luxury Coastal Estate"
            className="w-full h-full object-cover object-[52%_48%] sm:object-center"
          />
          {/* Balanced cinematic scrim so sunlit estate looks crisp while pure white navbar & hero title shine clearly */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#07111F]/68 via-[#081322]/46 to-[#07111F]/76" />
        </div>

        {/* Top Spacer */}
        <div className="relative z-10 h-4 sm:h-6" aria-hidden="true" />

        {/* Centered Unique Architectural Pure Luminous White Lockup with Refined Lining (Mobile & Desktop Tuned) */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 text-center my-auto flex flex-col items-center">
          {/* Top Architectural Lining & Micro-Kicker */}
          <div className="flex items-center justify-center gap-3 mb-3.5 sm:mb-4 animate-heroRise">
            <span className="w-8 sm:w-14 h-[1px] bg-gradient-to-r from-transparent to-white/85" aria-hidden="true" />
            <span className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.28em] text-white/90 font-medium [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
              Coastal California
            </span>
            <span className="w-8 sm:w-14 h-[1px] bg-gradient-to-l from-transparent to-white/85" aria-hidden="true" />
          </div>

          {/* Main Unique Headline: Mobile Stacked with Flanking Lines / Desktop Single-Line with Center Architectural Line */}
          <h1 className="w-full flex flex-col sm:flex-row items-center justify-center text-white leading-tight [text-shadow:0_0_26px_rgba(255,255,255,0.6),0_2px_14px_rgba(0,0,0,0.55)] animate-heroRise-delay-1">
            <span className="text-[30px] sm:text-4xl md:text-[46px] lg:text-[52px] font-semibold sm:font-medium tracking-[0.14em] sm:tracking-[0.06em] uppercase sm:normal-case">
              Rishi Yadav
            </span>

            {/* Desktop Center Connector Line */}
            <span
              className="hidden sm:inline-block w-8 md:w-11 h-[1.5px] bg-gradient-to-r from-white/60 via-[#F5DFB0] to-white/60 mx-3.5 md:mx-4 shrink-0"
              aria-hidden="true"
            />

            {/* Mobile Flanking Lines around Luxury Estate */}
            <span className="flex sm:inline-flex items-center justify-center gap-3 mt-1.5 sm:mt-0">
              <span className="sm:hidden w-9 h-[1px] bg-gradient-to-r from-transparent to-white/90" aria-hidden="true" />
              <span className="text-[13px] sm:text-4xl md:text-[46px] lg:text-[52px] font-medium tracking-[0.28em] sm:tracking-[0.06em] uppercase sm:normal-case text-white/95 sm:text-white">
                Luxury Estate
              </span>
              <span className="sm:hidden w-9 h-[1px] bg-gradient-to-l from-transparent to-white/90" aria-hidden="true" />
            </span>
          </h1>

          {/* Signature Luminous Underline (Lining) */}
          <div className="flex items-center justify-center gap-2 mt-4 sm:mt-5 w-full max-w-[240px] sm:max-w-[360px] animate-lineExpand" aria-hidden="true">
            <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-white/85 to-white" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#F5DFB0] shadow-[0_0_10px_rgba(255,255,255,0.85)]" />
            <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-white/85 to-white" />
          </div>

          {/* Restored Subtitle Line */}
          <p className="mt-3.5 sm:mt-4 text-[10.5px] sm:text-xs md:text-[14px] text-white/95 font-light tracking-[0.18em] sm:tracking-[0.22em] uppercase leading-relaxed max-w-[310px] sm:max-w-none [text-shadow:0_0_12px_rgba(255,255,255,0.3),0_1px_8px_rgba(0,0,0,0.55)] animate-heroRise-delay-2">
            Luxury Properties in Santa Monica &amp; Barbara
          </p>
        </div>

        {/* Search Homes & AI Receptionist + Smooth Scroll Cue Positioned Low on Full Screen Right Above White Line */}
        <div className="relative z-10 w-full">
          <div className="max-w-5xl mx-auto px-4 sm:px-8 pb-4 sm:pb-6 grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-2.5 sm:gap-4">
            <button
              onClick={onSearchClick}
              className="w-full sm:w-auto px-3 sm:px-8 py-3 sm:py-3.5 border-2 border-white bg-black/35 backdrop-blur-xs text-white text-[11px] sm:text-sm uppercase tracking-[0.09em] sm:tracking-[0.14em] font-semibold hover:bg-white hover:text-black transition-all duration-200 shadow-lg cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Search Homes</span>
            </button>

            <button
              onClick={onOpenAiReceptionist}
              className="w-full sm:w-auto px-3 sm:px-8 py-3 sm:py-3.5 bg-white/20 backdrop-blur-md border-2 border-white/80 text-white text-[11px] sm:text-sm uppercase tracking-[0.09em] sm:tracking-[0.14em] font-semibold hover:bg-white hover:text-black transition-all duration-200 shadow-lg cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E5C687] shrink-0" />
              <span>AI Receptionist</span>
            </button>
          </div>

          {/* Subtle Smooth-Scroll Intro Cue */}
          <div className="flex justify-center pb-3">
            <button
              onClick={scrollToEnclaves}
              aria-label="Scroll to explore Santa Monica and Barbara properties"
              className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <span>Scroll to Explore</span>
              <ChevronDown className="w-3.5 h-3.5 animate-scrollCue text-[#F5DFB0]" />
            </button>
          </div>

          {/* Crisp Horizontal White Line Right After Full Screen */}
          <div className="w-full h-[3px] bg-white" />
        </div>
      </div>

      {/* BELOW THE FULL-SCREEN WHITE LINE: Compact Side-by-Side (Bagal-Bagal) Animated Cards with Softly Blurred Luxury Interior Background */}
      <div
        id="coastal-enclaves"
        className="relative overflow-hidden bg-[#FAF7F2] pt-8 sm:pt-14 pb-9 sm:pb-14 border-b border-[#E8DFD3]/70"
      >
        {/* Very Lightly Blurred Uploaded Estate Interior Background */}
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
          <img
            src="/assets/aistudio/image_search_1797001956006_994c9236.jpg"
            alt=""
            className="w-full h-full object-cover object-center blur-[0.75px] sm:blur-[1px] scale-[1.01] opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/30 via-[#FAF7F2]/14 to-[#FAF7F2]/32" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-8">
          {/* Compact Interesting Enclave Intro Header */}
          <ScrollReveal variant="up" className="text-center mb-5 sm:mb-8">
            <div className="inline-flex flex-col items-center px-4 sm:px-7 py-2.5 sm:py-3 rounded-2xl bg-[#FAF7F2]/85 backdrop-blur-xs border border-[#E6DAC8]/90 shadow-sm">
              <div className="flex items-center justify-center gap-2.5 mb-1">
                <span className="w-6 sm:w-10 h-[1px] bg-[#8E6B2D]/80" aria-hidden="true" />
                <span className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.24em] font-bold text-[#7A5920]">
                  Two Iconic Coastlines
                </span>
                <span className="w-6 sm:w-10 h-[1px] bg-[#8E6B2D]/80" aria-hidden="true" />
              </div>
              <p className="text-xs sm:text-sm text-[#2A231C] font-medium">
                Choose your destination to explore {santaMonicaCount + barbaraCount} private luxury residences
              </p>
            </div>
          </ScrollReveal>

          {/* Always Side-by-Side (grid-cols-2 on mobile AND desktop!) with staggered scroll animations */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {/* 1. Properties in Santa Monica */}
            <ScrollReveal variant="left" delayMs={60}>
              <div
                onClick={() => onSelectLocation('Santa Monica')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectLocation('Santa Monica');
                  }
                }}
                className="group relative h-40 sm:h-56 md:h-60 rounded-xl sm:rounded-2xl overflow-hidden border border-[#DFCDB6] hover:border-[#C5A059] shadow-md hover:shadow-xl active:scale-[0.98] transition-all duration-300 cursor-pointer text-left flex flex-col justify-between p-3 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
                  alt="Santa Monica Ocean Villa"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/15 group-hover:via-black/30 transition-colors" />
                {/* Specular shimmer sweep on hover */}
                <div
                  className="animate-cardShimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full"
                  aria-hidden="true"
                />

                {/* Top Compact Count Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-xs border border-white/25 text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#F5DFB0] font-semibold">
                    {santaMonicaCount} Homes
                  </span>
                  <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/15 backdrop-blur-xs border border-white/30 flex items-center justify-center text-white group-hover:bg-[#C5A059] group-hover:border-[#C5A059] transition-colors">
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>

                <div className="relative z-10">
                  <div className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#E5C687] font-semibold mb-1">
                    <span>Los Angeles Coast</span>
                  </div>

                  <h2 className="text-[14px] sm:text-2xl md:text-[28px] font-bold text-white group-hover:text-[#F5DFB0] transition-colors leading-snug tracking-tight">
                    Properties in Santa Monica
                  </h2>

                  <div className="flex items-center justify-between gap-1.5 mt-1.5 sm:mt-2.5 pt-1.5 sm:pt-2.5 border-t border-white/20 text-[10px] sm:text-xs text-white/90">
                    <span className="font-normal truncate">$2.45M – $42M</span>
                    <span className="hidden sm:inline-flex font-semibold items-center gap-1 text-[#E5C687] whitespace-nowrap shrink-0">
                      Open Page →
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* 2. Properties in Barbara */}
            <ScrollReveal variant="right" delayMs={180}>
              <div
                onClick={() => onSelectLocation('Barbara')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectLocation('Barbara');
                  }
                }}
                className="group relative h-40 sm:h-56 md:h-60 rounded-xl sm:rounded-2xl overflow-hidden border border-[#DFCDB6] hover:border-[#3D6945] shadow-md hover:shadow-xl active:scale-[0.98] transition-all duration-300 cursor-pointer text-left flex flex-col justify-between p-3 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D6945]"
              >
                <img
                  src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80"
                  alt="Barbara Montecito Spanish Revival Estate"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/15 group-hover:via-black/30 transition-colors" />
                {/* Specular shimmer sweep on hover */}
                <div
                  className="animate-cardShimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full"
                  aria-hidden="true"
                />

                {/* Top Compact Count Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-xs border border-white/25 text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#B7E3BE] font-semibold">
                    {barbaraCount} Homes
                  </span>
                  <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/15 backdrop-blur-xs border border-white/30 flex items-center justify-center text-white group-hover:bg-[#3D6945] group-hover:border-[#3D6945] transition-colors">
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>

                <div className="relative z-10">
                  <div className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#A8D5B0] font-semibold mb-1">
                    <span>American Riviera</span>
                  </div>

                  <h2 className="text-[14px] sm:text-2xl md:text-[28px] font-bold text-white group-hover:text-[#B7E3BE] transition-colors leading-snug tracking-tight">
                    Properties in Barbara
                  </h2>

                  <div className="flex items-center justify-between gap-1.5 mt-1.5 sm:mt-2.5 pt-1.5 sm:pt-2.5 border-t border-white/20 text-[10px] sm:text-xs text-white/90">
                    <span className="font-normal truncate">$3.65M – $48M</span>
                    <span className="hidden sm:inline-flex font-semibold items-center gap-1 text-[#A8D5B0] whitespace-nowrap shrink-0">
                      Open Page →
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
