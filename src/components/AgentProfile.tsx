import React, { useState } from 'react';
import {
  Mail,
  PhoneCall,
  Trophy,
  BarChart3,
  Award,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react';
import { AGENT_RISHI } from '../data/agent';
import { ScrollReveal } from './ScrollReveal';

interface AgentProfileProps {
  onOpenConnectDrawer: () => void;
}

const CLIENT_REVIEWS = [
  {
    client: 'Roger B.',
    role: 'Montecito Estate · $48M',
    text: 'Rishi guided our family through acquiring one of the finest estates in Santa Barbara with unmatched discretion and precision.',
  },
  {
    client: 'Marcus & Elena Sterling',
    role: 'Santa Monica Canyon · $42M',
    text: 'His intimate Westside knowledge and quiet negotiation secured our dream villa completely off-market.',
  },
  {
    client: 'Dr. Soraya Vance',
    role: 'North of Montana · $15.8M',
    text: 'Sold our residence in 11 days at 99.4% of asking while uncovering our next coastal home seamlessly.',
  },
  {
    client: 'David H. Kensington',
    role: 'Padaro Lane · $24.75M',
    text: 'Rishi’s command of Santa Monica and Montecito coastal estates is truly second to none.',
  },
];

export const AgentProfile: React.FC<AgentProfileProps> = ({
  onOpenConnectDrawer,
}) => {
  const [reviewIdx, setReviewIdx] = useState(0);

  const handlePrevReview = () => {
    setReviewIdx((prev) => (prev > 0 ? prev - 1 : CLIENT_REVIEWS.length - 1));
  };

  const handleNextReview = () => {
    setReviewIdx((prev) => (prev < CLIENT_REVIEWS.length - 1 ? prev + 1 : 0));
  };

  const activeReview = CLIENT_REVIEWS[reviewIdx];

  return (
    <section
      id="agent-bio"
      className="relative bg-[#FAF7F2] py-8 sm:py-12 lg:py-16 text-[#1B2129] border-b border-[#EAE1D4] overflow-hidden"
    >
      {/* Very Lightly Blurred Uploaded Luxury Hearth Interior Background */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img
          src="/assets/aistudio/image_search_1797001995022_30fde1ee.gif"
          alt=""
          className="w-full h-full object-cover object-center blur-[0.75px] sm:blur-[1px] scale-[1.01] opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F2]/26 via-[#FAF7F2]/12 to-[#FAF7F2]/28" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* 1. SIGNATURE AGENT PROFILE CARD (Midnight Navy & Gold Luxury Layout) */}
        <ScrollReveal variant="up">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#06142A] via-[#0B1E3D] to-[#050E1E] text-white shadow-2xl border border-[#EBC474]/25">
            {/* Ambient twilight city/coast glow on left background */}
            <div className="absolute inset-0 pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=75"
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-left opacity-20 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#06142A]/55 via-[#091933]/88 to-[#061226]/96" />
              <div className="absolute -bottom-16 left-8 w-56 h-56 rounded-full bg-[#EBC474]/15 blur-3xl" />
            </div>

            <div className="relative z-10 p-4 sm:p-8 lg:p-10">
              <div className="grid grid-cols-12 gap-4 sm:gap-8 lg:gap-10 items-center">
                {/* LEFT: Agent Portrait with Glowing Golden Frame Accent */}
                <div className="col-span-5 md:col-span-5 relative flex items-center justify-center">
                  {/* Glowing Gold Rounded Rectangle Frame behind Portrait */}
                  <div
                    className="absolute -inset-1 sm:inset-2 sm:-left-1 sm:right-5 rounded-2xl border-[1.5px] sm:border-2 border-[#EBC474]/85 shadow-[0_0_24px_rgba(235,196,116,0.35),inset_0_0_14px_rgba(235,196,116,0.15)] pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative w-full max-w-[260px] aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#0A1A34]">
                    <img
                      src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85"
                      alt={AGENT_RISHI.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#06142A]/85 to-transparent" />
                  </div>
                </div>

                {/* RIGHT: Clean Badge, Name, 2 Experience Boxes, Short Quote & Call/Email Buttons */}
                <div className="col-span-7 md:col-span-7 text-left space-y-2.5 sm:space-y-4">
                  {/* Top 1% Producer Gold Pill */}
                  <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#F0C775] text-[#0A172B] text-[10px] sm:text-xs font-bold tracking-wide shadow-md">
                    Top 1% Producer
                  </span>

                  {/* Name & Specialty */}
                  <div>
                    <h2 className="text-xl sm:text-3xl lg:text-[38px] font-bold text-white leading-tight tracking-tight">
                      {AGENT_RISHI.name}
                    </h2>
                    <p className="text-[11px] sm:text-sm md:text-base text-white/80 font-normal mt-0.5">
                      Santa Monica &amp; Barbara Specialist
                    </p>
                  </div>

                  {/* 2 Dark-Glass Experience & Sales Cards */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3.5 pt-1">
                    <div className="rounded-xl sm:rounded-2xl bg-white/[0.04] backdrop-blur-xs border border-white/15 p-2.5 sm:p-4">
                      <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-[#F0C775] mb-1.5 sm:mb-2" />
                      <div className="text-sm sm:text-xl lg:text-2xl font-bold text-white leading-tight">
                        $420 Million+
                      </div>
                      <div className="text-[10px] sm:text-xs text-white/70 mt-0.5">
                        Career Sales
                      </div>
                    </div>

                    <div className="rounded-xl sm:rounded-2xl bg-white/[0.04] backdrop-blur-xs border border-white/15 p-2.5 sm:p-4">
                      <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-[#F0C775] mb-1.5 sm:mb-2" />
                      <div className="text-sm sm:text-xl lg:text-2xl font-bold text-white leading-tight">
                        {AGENT_RISHI.experienceYears}+ Years
                      </div>
                      <div className="text-[10px] sm:text-xs text-white/70 mt-0.5">
                        Coastal Exp.
                      </div>
                    </div>
                  </div>

                  {/* Desktop/Tablet Quote & CTA Buttons inside right column */}
                  <p className="hidden md:block text-sm lg:text-[15px] italic text-white/85 font-light leading-relaxed pt-1">
                    “Real estate is not just about property, it’s about building a better future.”
                  </p>

                  <div className="hidden md:flex items-center gap-3 pt-1">
                    <a
                      href={`tel:${AGENT_RISHI.phone.replace(/[^\d+]/g, '')}`}
                      className="px-6 py-2.5 rounded-full bg-[#F0C775] hover:bg-[#F5D48E] text-[#0A172B] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition-all"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Call Now</span>
                    </a>

                    <a
                      href={`mailto:${AGENT_RISHI.email}`}
                      className="px-6 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/15 border border-[#F0C775]/80 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                    >
                      <Mail className="w-4 h-4 text-[#F0C775]" />
                      <span>Email Me</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Mobile Full-Width Quote & Call/Email Pill Buttons */}
              <div className="md:hidden mt-4 pt-3.5 border-t border-white/10 space-y-3">
                <p className="text-xs italic text-white/85 font-light text-center leading-relaxed">
                  “Real estate is not just about property, it’s about building a better future.”
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${AGENT_RISHI.phone.replace(/[^\d+]/g, '')}`}
                    className="py-2.5 px-4 rounded-full bg-[#F0C775] hover:bg-[#F5D48E] text-[#0A172B] text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={`mailto:${AGENT_RISHI.email}`}
                    className="py-2.5 px-4 rounded-full bg-white/[0.05] hover:bg-white/15 border border-[#F0C775]/80 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#F0C775]" />
                    <span>Email Me</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 2. COMPACT AWARDS & EXPERIENCE STRIP (Clean frosted glass over softly blurred backdrop) */}
        <ScrollReveal variant="up" delayMs={100}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
            {AGENT_RISHI.achievements.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/90 backdrop-blur-md border border-[#E6DAC8] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-left hover:border-[#C5A059] shadow-sm transition-colors"
              >
                <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-[#8E6B2D] tracking-wider">
                  <Award className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <span>{item.year}</span>
                </div>
                <h3 className="font-bold text-xs sm:text-[13px] text-[#1B2129] mt-1.5 leading-snug line-clamp-2">
                  {item.title}
                </h3>
                <span className="text-[10px] sm:text-[11px] text-[#6E6256] block truncate mt-1">
                  {item.organization}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* 3. COMPACT CLIENT REVIEWS CARD */}
        <ScrollReveal variant="up" delayMs={160}>
          <div className="bg-white/90 backdrop-blur-md border border-[#E6DAC8] rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#EAE1D4]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                  ))}
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#1B2129]">
                  Client Reviews
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-[#7A6A58] tracking-wider">
                  0{reviewIdx + 1} / 0{CLIENT_REVIEWS.length}
                </span>
                <button
                  onClick={handlePrevReview}
                  aria-label="Previous review"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-[#DFCDB6] hover:border-[#8E6B2D] text-[#1B2129] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextReview}
                  aria-label="Next review"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-[#DFCDB6] hover:border-[#8E6B2D] text-[#1B2129] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div key={reviewIdx} className="pt-4 animate-fadeIn">
              <p className="text-xs sm:text-sm md:text-base text-[#2A231C] font-light leading-relaxed">
                “{activeReview.text}”
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 mt-3.5">
                <div>
                  <span className="text-xs sm:text-sm font-bold text-[#1B2129]">
                    — {activeReview.client}
                  </span>
                  <span className="text-[11px] text-[#7A6A58] ml-2">
                    {activeReview.role}
                  </span>
                </div>

                <button
                  onClick={onOpenConnectDrawer}
                  className="text-[11px] font-bold uppercase tracking-wider text-[#8E6B2D] hover:text-[#1B2129] transition-colors cursor-pointer"
                >
                  Connect →
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
