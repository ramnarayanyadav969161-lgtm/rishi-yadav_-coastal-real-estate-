import React, { useState } from 'react';
import {
  X,
  MessageCircle,
  Sparkles,
  ChevronDown,
  Bot,
  PhoneCall,
  Heart,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { AGENT_RISHI } from '../data/agent';

interface NavbarProps {
  onNavigateToPage: (page: 'home' | 'santamonica' | 'barbara' | 'search') => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenAiReceptionist: () => void;
  onOpenConnectDrawer: () => void;
  onOpenWishlist: () => void;
  onOpenAdminPanel: () => void;
  onOpenMyInquiries: () => void;
  wishlistCount: number;
  myInquiriesCount: number;
  pendingInquiryCount: number;
  totalCount: number;
  santaMonicaCount: number;
  barbaraCount: number;
  currentPage: 'home' | 'santamonica' | 'barbara' | 'search';
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateToPage,
  onNavigateSection,
  onOpenAiReceptionist,
  onOpenConnectDrawer,
  onOpenWishlist,
  onOpenAdminPanel,
  onOpenMyInquiries,
  wishlistCount,
  myInquiriesCount,
  pendingInquiryCount,
  totalCount,
  santaMonicaCount,
  barbaraCount,
  currentPage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = currentPage === 'home';

  const handlePage = (page: 'home' | 'santamonica' | 'barbara' | 'search') => {
    onNavigateToPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSection = (sec: string) => {
    onNavigateSection(sec);
    setMobileMenuOpen(false);
  };

  const navTextBase = isHome
    ? 'text-white hover:text-white/80 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]'
    : 'text-[#1B2129] hover:text-[#8E6B2D]';

  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 bg-transparent transition-colors ${
        isHome ? 'text-white' : 'text-[#1B2129]'
      }`}
    >
      <div className="w-full px-2.5 sm:px-3.5 lg:px-5 h-17 sm:h-22 flex items-center justify-between gap-2 sm:gap-3">
        {/* Far-Left Corner: Restored Golden Circular Logo + Pure White Brand */}
        <button
          onClick={() => handlePage('home')}
          className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer shrink-0"
          aria-label="Rishi Yadav Coastal Luxury Estate Home"
        >
          <img
            src="/assets/aistudio/Gemini_Generated_Image_dnoaccdnoaccdnoa_89e86099.png"
            alt="Rishi Yadav Coastal Luxury Estate Logo"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover border border-white/80 shadow-md group-hover:scale-105 transition-transform"
          />

          <div className="leading-tight whitespace-nowrap">
            <span
              className={`block text-[13px] sm:text-[17px] font-semibold tracking-[0.05em] uppercase transition-colors ${
                isHome
                  ? 'text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
                  : 'text-[#1B2129] group-hover:text-[#8E6B2D]'
              }`}
            >
              Rishi Yadav
            </span>
            <span
              className={`block text-[8px] sm:text-[10.5px] uppercase tracking-[0.12em] sm:tracking-[0.14em] font-medium ${
                isHome
                  ? 'text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]'
                  : 'text-[#5A4F43]'
              }`}
            >
              Coastal Luxury Estate
            </span>
          </div>
        </button>

        {/* Far-Right Corner: Slightly Larger Navigation Packed Inside the Same Frosted Pill Box as AI Receptionist */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Desktop / Tablet Unified Glass Box: Home, Listings, Services, Contact + AI Receptionist */}
          <div
            className={`hidden md:flex items-center gap-0.5 lg:gap-1.5 px-2.5 lg:px-4 py-1.5 rounded-full backdrop-blur-xs border transition-all ${
              isHome
                ? 'bg-white/10 border-white/60 text-white'
                : 'bg-[#FFFDF9]/85 border-[#DFCDB6] text-[#1B2129]'
            }`}
          >
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-0.5 lg:gap-1.5 text-[14px] lg:text-[16px] uppercase tracking-[0.11em] font-medium"
            >
              <button
                onClick={() => handlePage('home')}
                className={`px-2.5 lg:px-3.5 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  currentPage === 'home'
                    ? isHome
                      ? 'bg-white/20 text-white font-semibold'
                      : 'bg-[#F3EBE0] text-[#8E6B2D] font-semibold'
                    : isHome
                      ? `${navTextBase} hover:bg-white/15`
                      : `${navTextBase} hover:bg-[#FAF5EE]`
                }`}
              >
                Home
              </button>

              {/* Listings with clean dropdown for Santa Monica / Barbara / All */}
              <div className="relative group">
                <button
                  onClick={() => handlePage('search')}
                  className={`px-2.5 lg:px-3.5 py-1.5 rounded-full flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPage === 'search' ||
                    currentPage === 'santamonica' ||
                    currentPage === 'barbara'
                      ? isHome
                        ? 'bg-white/20 text-white font-semibold'
                        : 'bg-[#F3EBE0] text-[#8E6B2D] font-semibold'
                      : isHome
                        ? `${navTextBase} hover:bg-white/15`
                        : `${navTextBase} hover:bg-[#FAF5EE]`
                  }`}
                >
                  <span>Listings</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-90 group-hover:translate-y-0.5 transition-transform" />
                </button>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 hidden group-hover:block z-50">
                  <div className="w-56 bg-[#FFFDF9] text-[#1B2129] border border-[#E2D5C3] rounded-xl shadow-xl p-1.5 animate-fadeIn">
                    <button
                      onClick={() => handlePage('search')}
                      className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[#FAF5EE] text-xs uppercase tracking-[0.12em] font-semibold flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>All Listings</span>
                      <span className="text-[11px] text-[#8E6B2D] font-bold">{totalCount}</span>
                    </button>
                    <button
                      onClick={() => handlePage('santamonica')}
                      className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[#FAF5EE] text-xs uppercase tracking-[0.12em] font-medium flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>Santa Monica</span>
                      <span className="text-[11px] text-[#7A6A58]">{santaMonicaCount}</span>
                    </button>
                    <button
                      onClick={() => handlePage('barbara')}
                      className="w-full text-left px-3.5 py-2.5 rounded-lg hover:bg-[#FAF5EE] text-xs uppercase tracking-[0.12em] font-medium flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>Barbara</span>
                      <span className="text-[11px] text-[#3D6945]">{barbaraCount}</span>
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleSection('agent-bio')}
                className={`px-2.5 lg:px-3.5 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isHome
                    ? `${navTextBase} hover:bg-white/15`
                    : `${navTextBase} hover:bg-[#FAF5EE]`
                }`}
              >
                Services
              </button>

              <button
                onClick={onOpenConnectDrawer}
                className={`px-2.5 lg:px-3.5 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isHome
                    ? `${navTextBase} hover:bg-white/15`
                    : `${navTextBase} hover:bg-[#FAF5EE]`
                }`}
              >
                Contact
              </button>
            </nav>

            <span
              className={`h-5 w-px mx-1.5 ${isHome ? 'bg-white/40' : 'bg-[#DFCDB6]'}`}
              aria-hidden="true"
            />

            <button
              onClick={onOpenWishlist}
              className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-full text-[13px] lg:text-[14px] tracking-[0.06em] uppercase font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 relative ${
                isHome
                  ? 'text-white hover:bg-white/20'
                  : 'text-[#1B2129] hover:bg-[#FAF5EE]'
              }`}
              title="View Saved Wishlist Properties"
              aria-label={`Open Saved Wishlist (${wishlistCount} properties)`}
            >
              <Heart
                className={`w-4 h-4 ${
                  wishlistCount > 0
                    ? 'text-rose-400 fill-rose-400'
                    : isHome
                      ? 'text-white'
                      : 'text-[#8E6B2D]'
                }`}
              />
              {wishlistCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#F0C775] text-[#0A172B] text-[10px] font-bold leading-none">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenMyInquiries}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[13px] tracking-[0.06em] uppercase font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 relative ${
                isHome ? 'text-white hover:bg-white/20' : 'text-[#1B2129] hover:bg-[#FAF5EE]'
              }`}
              title="My Inquiries & Pending/Confirmed Status"
              aria-label="My Inquiries"
            >
              <MessageSquare className={`w-4 h-4 ${isHome ? 'text-white' : 'text-[#8E6B2D]'}`} />
              {myInquiriesCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-emerald-400 text-[#0A172B] text-[10px] font-bold leading-none">
                  {myInquiriesCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenAdminPanel}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[12px] lg:text-[13px] tracking-[0.08em] uppercase font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 relative ${
                isHome ? 'text-[#F0C775] hover:bg-white/20' : 'text-[#8E6B2D] hover:bg-[#FAF5EE]'
              }`}
              title="Open Admin Panel"
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden xl:inline">Admin</span>
              {pendingInquiryCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold leading-none animate-pulse">
                  {pendingInquiryCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenAiReceptionist}
              className={`flex items-center gap-1.5 px-3 lg:px-3.5 py-1.5 rounded-full text-[13px] lg:text-[14px] tracking-[0.09em] uppercase font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                isHome
                  ? 'text-white hover:bg-white/20'
                  : 'text-[#1B2129] hover:bg-[#FAF5EE]'
              }`}
              title="Ask AI Receptionist about property prices"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isHome ? 'text-white' : 'text-[#8E6B2D]'}`} />
              <span>AI Receptionist</span>
            </button>
          </div>

          {/* Small-screen Wishlist Heart Button */}
          <button
            onClick={onOpenWishlist}
            aria-label={`Open Saved Wishlist (${wishlistCount} properties)`}
            title="Saved Wishlist"
            className={`flex md:hidden items-center justify-center relative w-9 h-9 rounded-full backdrop-blur-xs border transition-all cursor-pointer shrink-0 ${
              isHome
                ? 'bg-white/10 hover:bg-white/25 border-white/60 text-white'
                : 'bg-[#FFFDF9]/80 hover:bg-white border-[#DFCDB6] text-[#1B2129]'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${
                wishlistCount > 0 ? 'text-rose-400 fill-rose-400' : isHome ? 'text-white' : 'text-[#8E6B2D]'
              }`}
            />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F0C775] text-[#0A172B] text-[10px] font-bold flex items-center justify-center shadow">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Small-screen standalone AI Receptionist pill */}
          <button
            onClick={onOpenAiReceptionist}
            className={`flex md:hidden items-center gap-1.5 px-3 py-2 rounded-full backdrop-blur-xs border text-xs tracking-[0.1em] uppercase font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              isHome
                ? 'bg-white/10 hover:bg-white/25 border-white/60 text-white'
                : 'bg-[#FFFDF9]/80 hover:bg-white border-[#DFCDB6] text-[#1B2129]'
            }`}
            title="Ask AI Receptionist about property prices"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isHome ? 'text-white' : 'text-[#8E6B2D]'}`} />
            <span className="hidden sm:inline">AI Receptionist</span>
            <span className="sm:hidden">AI</span>
          </button>

          {/* Compact 2-Line Drawer Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`w-10 h-10 rounded-full backdrop-blur-xs border flex items-center justify-center transition-all cursor-pointer ${
              isHome
                ? 'bg-white/10 hover:bg-white/25 border-white/60 text-white'
                : 'bg-[#FFFDF9]/80 hover:bg-white border-[#DFCDB6] text-[#1B2129]'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 stroke-[2]" />
            ) : (
              <div className="flex flex-col gap-1.5 w-4 items-center">
                <span className={`w-4 h-[1.5px] rounded-full ${isHome ? 'bg-white' : 'bg-[#1B2129]'}`} />
                <span className={`w-3 h-[1.5px] rounded-full self-start ${isHome ? 'bg-white' : 'bg-[#1B2129]'}`} />
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Slide-over Full Drawer Menu */}
      {mobileMenuOpen && (
        <div className="bg-[#161B22]/98 backdrop-blur-md border-b border-white/10 px-6 py-8 shadow-2xl text-white animate-fadeIn">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/50 font-semibold block">
                Navigation
              </span>
              <div className="flex flex-col space-y-3 text-lg font-medium">
                <button
                  onClick={() => handlePage('home')}
                  className="text-left text-white hover:text-[#E5C687] transition-colors cursor-pointer"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenWishlist();
                  }}
                  className="text-left text-white hover:text-[#E5C687] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'fill-rose-400 text-rose-400' : 'text-[#E5C687]'}`} />
                    <span>Saved Wishlist</span>
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#F0C775] text-[#0A172B] font-bold">
                    {wishlistCount}
                  </span>
                </button>
                <button
                  onClick={() => handlePage('search')}
                  className="text-left text-white hover:text-[#E5C687] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Listings (All {totalCount})</span>
                  <span className="text-xs text-white/50">Full Catalog</span>
                </button>
                <button
                  onClick={() => handlePage('santamonica')}
                  className="text-left text-white hover:text-[#E5C687] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Santa Monica Estates</span>
                  <span className="text-xs text-white/50">{santaMonicaCount} Listings</span>
                </button>
                <button
                  onClick={() => handlePage('barbara')}
                  className="text-left text-white hover:text-[#E5C687] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Barbara / Montecito Estates</span>
                  <span className="text-xs text-white/50">{barbaraCount} Listings</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenMyInquiries();
                  }}
                  className="text-left text-white hover:text-[#E5C687] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#E5C687]" />
                    <span>My Inquiries (Status)</span>
                  </span>
                  {myInquiriesCount > 0 && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-400 text-[#0A172B] font-bold">
                      {myInquiriesCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdminPanel();
                  }}
                  className="text-left text-[#F0C775] hover:text-white transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Admin Panel</span>
                  </span>
                  {pendingInquiryCount > 0 ? (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500 text-white font-bold animate-pulse">
                      {pendingInquiryCount} Pending
                    </span>
                  ) : (
                    <span className="text-xs text-white/50">Manage</span>
                  )}
                </button>
                <button
                  onClick={() => handleSection('agent-bio')}
                  className="text-left text-white hover:text-[#E5C687] transition-colors cursor-pointer"
                >
                  Services &amp; Meet Rishi
                </button>
                <button
                  onClick={() => handleSection('showcase-section')}
                  className="text-left text-white hover:text-[#E5C687] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Showcase Estates</span>
                  <span className="text-xs text-[#E5C687]">$34M – $48M</span>
                </button>
                <button
                  onClick={() => handleSection('office-location')}
                  className="text-left text-white hover:text-[#E5C687] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>Santa Monica Office (US)</span>
                  <span className="text-xs text-white/50">Location</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConnectDrawer();
                  }}
                  className="text-left text-[#E5C687] hover:underline cursor-pointer"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/50 font-semibold block">
                Private Representation
              </span>
              <div>
                <h4 className="text-lg font-semibold text-white">{AGENT_RISHI.name}</h4>
                <p className="text-xs text-white/60">{AGENT_RISHI.location}</p>
              </div>
              <div className="space-y-2 text-xs text-white/80">
                <p>
                  WhatsApp: <strong className="text-[#25D366]">{AGENT_RISHI.whatsappNumber}</strong>
                </p>
                <p>
                  Email: <strong>{AGENT_RISHI.email}</strong>
                </p>
                <p>Office: {AGENT_RISHI.officeAddress}</p>
              </div>
              <div className="pt-2 flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={AGENT_RISHI.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${AGENT_RISHI.phone.replace(/[^\d+]/g, '')}`}
                    className="py-2.5 rounded-lg bg-[#C5A059] text-white text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAiReceptionist();
                  }}
                  className="w-full py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Bot className="w-4 h-4 text-[#E5C687]" />
                  <span>Ask AI Receptionist</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
