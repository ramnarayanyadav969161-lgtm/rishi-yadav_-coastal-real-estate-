import React from 'react';
import {
  MapPin,
  Clock,
  PhoneCall,
  Mail,
  MessageCircle,
  Navigation,
  Building2,
  Compass,
  Calendar,
} from 'lucide-react';
import { AGENT_RISHI } from '../data/agent';

interface OfficeLocationSectionProps {
  onOpenConnectDrawer: () => void;
}

const NEARBY_LANDMARKS = [
  { label: 'Santa Monica Pier', time: '3 min walk' },
  { label: 'Palisades Park', time: '2 min walk' },
  { label: 'Beverly Hills', time: '20 min drive' },
  { label: 'Santa Barbara / Montecito', time: '90 min coast' },
];

export const OfficeLocationSection: React.FC<OfficeLocationSectionProps> = ({
  onOpenConnectDrawer,
}) => {
  const directionsUrl =
    'https://www.google.com/maps/search/?api=1&query=1540+Ocean+Avenue+Santa+Monica+CA+90401+USA';

  return (
    <section
      id="office-location"
      className="py-12 sm:py-16 bg-[#FAF7F2] border-b border-[#EADFCF]"
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#07152B] via-[#0B1D39] to-[#061022] border border-[#F0C775]/25 shadow-2xl text-white">
          {/* Subtle gold ambient glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#F0C775]/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT: Santa Monica Office Visual Map Card & Landmarks */}
            <div className="lg:col-span-6 relative min-h-[290px] sm:min-h-[380px] flex flex-col justify-between p-5 sm:p-8 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80"
                alt="Santa Monica Ocean Avenue Coastline near Rishi Yadav Office"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061124] via-[#07152B]/65 to-[#061124]/50" />

              {/* Top Coordinate Pill */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-xs border border-[#F0C775]/45 text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-[#F0C775]">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Santa Monica · California, US</span>
                </span>
                <span className="hidden sm:inline-block text-[11px] font-mono text-white/75 bg-black/40 px-2.5 py-1 rounded-full border border-white/15">
                  34.0119° N, 118.4945° W
                </span>
              </div>

              {/* Center Interactive Location Pin Card */}
              <div className="relative z-10 my-6 flex flex-col items-center text-center">
                <div className="relative">
                  <span
                    className="absolute -inset-3 rounded-full bg-[#F0C775]/25 animate-ping"
                    aria-hidden="true"
                  />
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F0C775] text-[#0A172B] flex items-center justify-center shadow-[0_0_28px_rgba(240,199,117,0.65)] border-2 border-white">
                    <MapPin className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                </div>

                <div className="mt-4 bg-[#07152B]/90 backdrop-blur-md border border-[#F0C775]/40 rounded-2xl px-4 py-3 shadow-xl max-w-xs">
                  <p className="text-xs sm:text-sm font-bold text-white">
                    Santa Monica Office
                  </p>
                  <p className="text-[11px] text-[#F0C775] font-medium mt-0.5">
                    Rishi Yadav Coastal Luxury Estate · US
                  </p>
                  <p className="text-[11px] text-white/80 mt-1">
                    1540 Ocean Avenue, Suite 400, Santa Monica, CA 90401
                  </p>
                </div>
              </div>

              {/* Bottom Nearby Landmarks Strip */}
              <div className="relative z-10 grid grid-cols-2 gap-2">
                {NEARBY_LANDMARKS.map((lm) => (
                  <div
                    key={lm.label}
                    className="bg-white/[0.08] backdrop-blur-xs border border-white/15 rounded-xl px-3 py-2 text-left"
                  >
                    <span className="block text-[11px] font-semibold text-white truncate">
                      {lm.label}
                    </span>
                    <span className="block text-[10px] text-[#F0C775]">
                      {lm.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Headquarters Info & Direct Visit Actions */}
            <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F0C775] text-[#0A172B] text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-md">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Office Location · United States</span>
                </span>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight tracking-tight">
                    Santa Monica <span className="text-[#F0C775]">Office</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 mt-1 font-medium">
                    Rishi Yadav Coastal Luxury Estate — Los Angeles, US
                  </p>
                </div>

                {/* Structured Office Details */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
                    <MapPin className="w-4 h-4 text-[#F0C775] mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-white/55 font-semibold">
                        Flagship Address
                      </span>
                      <span className="text-xs sm:text-sm text-white font-medium">
                        {AGENT_RISHI.officeAddress}, United States
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
                    <Clock className="w-4 h-4 text-[#F0C775] mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-white/55 font-semibold">
                        Private Office Hours
                      </span>
                      <span className="text-xs sm:text-sm text-white font-medium">
                        Mon – Sat: 9:00 AM – 7:00 PM PST · Sun: By Private Appointment
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={`tel:${AGENT_RISHI.phone.replace(/[^\d+]/g, '')}`}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 transition-colors"
                    >
                      <PhoneCall className="w-4 h-4 text-[#F0C775] shrink-0" />
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase tracking-wider text-white/55 font-semibold">
                          Direct Phone
                        </span>
                        <span className="text-xs text-white font-semibold truncate block">
                          {AGENT_RISHI.phone}
                        </span>
                      </div>
                    </a>

                    <a
                      href={`mailto:${AGENT_RISHI.email}`}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#F0C775] shrink-0" />
                      <div className="min-w-0">
                        <span className="block text-[10px] uppercase tracking-wider text-white/55 font-semibold">
                          Office Email
                        </span>
                        <span className="text-xs text-white font-semibold truncate block">
                          {AGENT_RISHI.email}
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-full bg-[#F0C775] hover:bg-[#F5D48E] text-[#0A172B] text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>

                <button
                  onClick={onOpenConnectDrawer}
                  className="py-2.5 px-4 rounded-full bg-white/[0.08] hover:bg-white/20 border border-[#F0C775]/70 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#F0C775]" />
                  <span>Book Visit</span>
                </button>

                <a
                  href={AGENT_RISHI.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
