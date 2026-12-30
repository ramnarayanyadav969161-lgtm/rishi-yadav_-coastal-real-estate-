import React, { useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowcaseTrophy } from './components/ShowcaseTrophy';
import { AgentProfile } from './components/AgentProfile';
import { MortgageCalculator } from './components/MortgageCalculator';
import { LetsConnectDrawer } from './components/LetsConnectDrawer';
import { AiReceptionist } from './components/AiReceptionist';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { WishlistModal } from './components/WishlistModal';
import { SantaMonicaPage } from './components/SantaMonicaPage';
import { BarbaraPage } from './components/BarbaraPage';
import { SearchPage } from './components/SearchPage';
import { OfficeLocationSection } from './components/OfficeLocationSection';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { ScrollReveal } from './components/ScrollReveal';
import { AdminPanel } from './components/AdminPanel';
import { InquiryModal } from './components/InquiryModal';
import { useFirebase } from './contexts/FirebaseContext';
import { AGENT_RISHI } from './data/agent';
import { Property } from './types/property';
import { Sparkles, ShieldCheck, PhoneCall } from 'lucide-react';

const WISHLIST_STORAGE_KEY = 'rishi_yadav_wishlist';
const LEGACY_WISHLIST_STORAGE_KEY = 'julian_mercer_wishlist';

export default function App() {
  const { properties, isAdmin, pendingInquiryCount, myInquiries } = useFirebase();

  const [currentPage, setCurrentPage] = useState<'home' | 'santamonica' | 'barbara' | 'search'>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isAiReceptionistOpen, setIsAiReceptionistOpen] = useState(false);
  const [isConnectDrawerOpen, setIsConnectDrawerOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquiryTargetProperty, setInquiryTargetProperty] = useState<Property | null>(null);
  const [inquiryInitialTab, setInquiryInitialTab] = useState<'form' | 'history'>('form');
  const [isCookieBannerForced, setIsCookieBannerForced] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved =
        localStorage.getItem(WISHLIST_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_WISHLIST_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Remove stale wishlist IDs once live properties are loaded so counts stay accurate after deletions
  const validWishlistIds = useMemo(() => {
    if (properties.length === 0) return wishlistIds;
    const liveIds = new Set(properties.map((p) => p.id));
    return wishlistIds.filter((id) => liveIds.has(id));
  }, [properties, wishlistIds]);

  useEffect(() => {
    if (properties.length > 0 && validWishlistIds.length !== wishlistIds.length) {
      setWishlistIds(validWishlistIds);
    }
  }, [properties.length, validWishlistIds, wishlistIds.length]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(validWishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [validWishlistIds]);

  const toggleWishlist = (propertyId: string) => {
    setWishlistIds((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const openInquiryModal = (property: Property | null = null, tab: 'form' | 'history' = 'form') => {
    setInquiryTargetProperty(property);
    setInquiryInitialTab(tab);
    setIsInquiryModalOpen(true);
  };

  const santaMonicaCount = properties.filter((p) => p.location === 'Santa Monica').length;
  const barbaraCount = properties.filter((p) => p.location === 'Barbara').length;

  const navigateToPage = (page: 'home' | 'santamonica' | 'barbara' | 'search') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1B2129] font-sans selection:bg-[#E5C687] selection:text-[#1B2129] flex flex-col relative">
      
      {/* 1. Transparent Navigation Bar (Shows on ALL pages) */}
      <Navbar
        onNavigateToPage={navigateToPage}
        onNavigateSection={scrollToSection}
        onOpenAiReceptionist={() => setIsAiReceptionistOpen(true)}
        onOpenConnectDrawer={() => setIsConnectDrawerOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
        onOpenMyInquiries={() => openInquiryModal(null, 'history')}
        wishlistCount={validWishlistIds.length}
        myInquiriesCount={myInquiries.length}
        pendingInquiryCount={isAdmin ? pendingInquiryCount : 0}
        totalCount={properties.length}
        santaMonicaCount={santaMonicaCount}
        barbaraCount={barbaraCount}
        currentPage={currentPage}
      />

      {/* Main Multi-Page Views */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            {/* 2. Hero Section + Santa Monica & Barbara Cards below the white line */}
            <Hero
              onSearchClick={() => navigateToPage('search')}
              onSelectLocation={(loc) => navigateToPage(loc === 'Santa Monica' ? 'santamonica' : 'barbara')}
              onOpenAiReceptionist={() => setIsAiReceptionistOpen(true)}
              santaMonicaCount={santaMonicaCount}
              barbaraCount={barbaraCount}
            />

            {/* 3. Sleek Agent Profile Card + Awards & Reviews (Right below Santa Monica & Barbara properties) */}
            <AgentProfile
              onOpenConnectDrawer={() => setIsConnectDrawerOpen(true)}
            />

            {/* 4. Only the Ultra-Expensive Showcase Trophy Properties on Main Page */}
            <ScrollReveal variant="up">
              <div id="showcase-section">
                <ShowcaseTrophy
                  properties={properties}
                  wishlistIds={validWishlistIds}
                  onToggleWishlist={toggleWishlist}
                  onOpenWishlist={() => setIsWishlistOpen(true)}
                  onSelectProperty={(prop) => setSelectedProperty(prop)}
                  onOpenAiReceptionist={() => setIsAiReceptionistOpen(true)}
                  onGoToSantaMonica={() => navigateToPage('santamonica')}
                  onGoToBarbara={() => navigateToPage('barbara')}
                  onGoToSearch={() => navigateToPage('search')}
                />
              </div>
            </ScrollReveal>

            {/* 5. Luxury Mortgage & Cash Flow Planning */}
            <ScrollReveal variant="up">
              <MortgageCalculator
                onOpenAiReceptionist={() => setIsAiReceptionistOpen(true)}
              />
            </ScrollReveal>

            {/* 6. Santa Monica Office Location Section (Rishi Yadav Coastal Luxury Estate, US) */}
            <ScrollReveal variant="up">
              <OfficeLocationSection
                onOpenConnectDrawer={() => setIsConnectDrawerOpen(true)}
              />
            </ScrollReveal>
          </>
        )}

        {/* DEDICATED SEPARATE PAGE: Santa Monica Properties */}
        {currentPage === 'santamonica' && (
          <SantaMonicaPage
            properties={properties}
            wishlistIds={validWishlistIds}
            onToggleWishlist={toggleWishlist}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onBackToHome={() => navigateToPage('home')}
            onSelectProperty={(prop) => setSelectedProperty(prop)}
            onOpenAiReceptionist={() => setIsAiReceptionistOpen(true)}
            onGoToBarbara={() => navigateToPage('barbara')}
          />
        )}

        {/* DEDICATED SEPARATE PAGE: Barbara Properties */}
        {currentPage === 'barbara' && (
          <BarbaraPage
            properties={properties}
            wishlistIds={validWishlistIds}
            onToggleWishlist={toggleWishlist}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onBackToHome={() => navigateToPage('home')}
            onSelectProperty={(prop) => setSelectedProperty(prop)}
            onOpenAiReceptionist={() => setIsAiReceptionistOpen(true)}
            onGoToSantaMonica={() => navigateToPage('santamonica')}
          />
        )}

        {/* DEDICATED SEPARATE PAGE: Home Search & Complete Catalog */}
        {currentPage === 'search' && (
          <SearchPage
            properties={properties}
            wishlistIds={validWishlistIds}
            onToggleWishlist={toggleWishlist}
            onOpenWishlist={() => setIsWishlistOpen(true)}
            onBackToHome={() => navigateToPage('home')}
            onSelectProperty={(prop) => setSelectedProperty(prop)}
            onOpenAiReceptionist={() => setIsAiReceptionistOpen(true)}
            onGoToSantaMonica={() => navigateToPage('santamonica')}
            onGoToBarbara={() => navigateToPage('barbara')}
          />
        )}
      </main>

      {/* Floating "LET'S CONNECT ^" Button in Bottom Left */}
      <LetsConnectDrawer
        isOpen={isConnectDrawerOpen}
        onToggle={() => setIsConnectDrawerOpen(!isConnectDrawerOpen)}
        onOpenAiReceptionist={() => setIsAiReceptionistOpen(true)}
        onOpenInquiryForm={() => openInquiryModal(null, 'form')}
        onOpenMyInquiries={() => openInquiryModal(null, 'history')}
        myInquiriesCount={myInquiries.length}
      />

      {/* Floating Direct Call, WhatsApp Message & AI Receptionist Dock in Bottom Right */}
      <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center gap-2.5">
        {/* Direct Call Icon */}
        <a
          href={`tel:${AGENT_RISHI.phone.replace(/[^\d+]/g, '')}`}
          aria-label={`Call ${AGENT_RISHI.name}`}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-[#1B2129] text-[#1B2129] hover:text-[#E5C687] flex items-center justify-center shadow-xl hover:scale-105 transition-all cursor-pointer border-2 border-[#C5A059] group relative"
          title={`Call ${AGENT_RISHI.name}: ${AGENT_RISHI.phone}`}
        >
          <PhoneCall className="w-5 h-5" />
          <span className="hidden sm:block absolute right-full mr-3 bg-white text-[#1B2129] text-xs font-bold py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-[#E2D5C3]">
            Call Rishi · {AGENT_RISHI.phone}
          </span>
        </a>

        {/* Direct WhatsApp Message Icon */}
        <a
          href={AGENT_RISHI.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Rishi Yadav on WhatsApp"
          className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-all cursor-pointer border-2 border-white group relative"
          title={`WhatsApp ${AGENT_RISHI.name}: ${AGENT_RISHI.whatsappNumber}`}
        >
          <svg
            viewBox="0 0 32 32"
            className="w-6 h-6 fill-current"
            aria-hidden="true"
          >
            <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.29.602 4.525 1.744 6.49L3 29l6.678-1.716A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3zm0 23.62c-1.99 0-3.938-.535-5.637-1.547l-.405-.24-3.963 1.018 1.058-3.86-.263-.42A10.566 10.566 0 0 1 5.38 16c0-5.856 4.765-10.62 10.622-10.62 5.855 0 10.618 4.764 10.618 10.62 0 5.855-4.763 10.62-10.618 10.62zm5.826-7.953c-.32-.16-1.89-.932-2.182-1.038-.293-.107-.506-.16-.72.16-.213.32-.825 1.038-1.012 1.252-.186.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.588-.95-.847-1.592-1.893-1.778-2.213-.187-.32-.02-.493.14-.652.144-.144.32-.373.48-.56.16-.187.213-.32.32-.533.106-.214.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.623-.523-.538-.72-.548h-.613c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.147 3.093 1.307 3.307.16.213 2.256 3.444 5.465 4.83.763.33 1.36.526 1.825.674.767.243 1.464.209 2.016.127.615-.092 1.89-.773 2.156-1.52.267-.747.267-1.387.187-1.52-.08-.134-.293-.214-.613-.374z" />
          </svg>
          <span className="hidden sm:block absolute right-full mr-3 bg-white text-[#1B2129] text-xs font-bold py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-[#E2D5C3]">
            WhatsApp Message
          </span>
        </a>

        {/* AI Receptionist Icon */}
        <button
          onClick={() => setIsAiReceptionistOpen(true)}
          aria-label="Open AI Receptionist Aria"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1B2129] hover:bg-black text-[#E5C687] flex items-center justify-center shadow-2xl hover:scale-105 transition-all cursor-pointer border-2 border-white/25 group relative"
          title="Open AI Receptionist Aria (Property Pricing & Counts)"
        >
          <Sparkles className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-[#E5C687]" />
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
          <span className="hidden sm:block absolute right-full mr-3 bg-white text-[#1B2129] text-xs font-bold py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-[#E2D5C3]">
            Ask AI Receptionist
          </span>
        </button>
      </div>

      {/* AI Receptionist Modal (Aria) */}
      <AiReceptionist
        properties={properties}
        isOpen={isAiReceptionistOpen}
        onClose={() => setIsAiReceptionistOpen(false)}
        onSelectProperty={(prop) => setSelectedProperty(prop)}
      />

      {/* Property Details Modal */}
      <PropertyDetailModal
        property={selectedProperty}
        isWishlisted={selectedProperty ? validWishlistIds.includes(selectedProperty.id) : false}
        onToggleWishlist={toggleWishlist}
        onClose={() => setSelectedProperty(null)}
        onOpenAiReceptionist={() => setIsAiReceptionistOpen(true)}
        onSendInquiry={(prop) => openInquiryModal(prop, 'form')}
      />

      {/* Saved Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        properties={properties}
        wishlistIds={validWishlistIds}
        onToggleWishlist={toggleWishlist}
        onSelectProperty={(prop) => setSelectedProperty(prop)}
        onBrowseAll={() => navigateToPage('search')}
      />

      {/* Property Inquiry Form & Live Pending/Confirmed Tracker */}
      <InquiryModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        initialProperty={inquiryTargetProperty}
        initialTab={inquiryInitialTab}
      />

      {/* Firebase Admin Panel (Properties CRUD, Photos & Live Inquiries) */}
      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
      />

      {/* Cookie Consent Entrance Banner */}
      <CookieConsentBanner
        forceOpen={isCookieBannerForced}
        onCloseForceOpen={() => setIsCookieBannerForced(false)}
      />

      {/* Footer */}
      <footer className="bg-[#161B22] text-white border-t border-white/10 pt-12 pb-24 sm:py-16 text-xs font-light">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_dnoaccdnoaccdnoa_89e86099.png"
                  alt="Rishi Yadav Logo"
                  className="w-11 h-11 rounded-full object-cover border border-[#E5C687] shadow-md"
                />
                <div>
                  <h5 className="font-editorial font-normal text-lg tracking-[0.16em] uppercase">Rishi Yadav</h5>
                  <span className="text-[10px] text-[#E5C687] tracking-widest uppercase block font-semibold">Coastal Luxury Advisory</span>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed text-xs">
                Santa Monica &amp; Barbara Coastal Real Estate Authority. Handcrafted representation for visionary buyers and sellers.
              </p>
              <p className="text-[10px] text-white/40 uppercase tracking-wider">
                California DRE #01948215
              </p>
            </div>

            <div>
              <h6 className="font-sans font-bold uppercase tracking-[0.2em] text-white text-xs mb-4">
                Dedicated Pages
              </h6>
              <ul className="space-y-2 text-white/70 text-xs">
                <li>
                  <button onClick={() => navigateToPage('santamonica')} className="hover:text-white transition-colors cursor-pointer">
                    • Santa Monica Properties ({santaMonicaCount} Homes)
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateToPage('barbara')} className="hover:text-white transition-colors cursor-pointer">
                    • Barbara &amp; Montecito Properties ({barbaraCount} Homes)
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateToPage('search')} className="hover:text-white transition-colors cursor-pointer">
                    • Full Home Search &amp; Portfolio ({properties.length} Homes)
                  </button>
                </li>
                <li>
                  <button onClick={() => openInquiryModal(null, 'history')} className="hover:text-white transition-colors cursor-pointer">
                    • My Inquiries (Pending / Confirmed)
                  </button>
                </li>
                <li>
                  <button onClick={() => setIsAdminPanelOpen(true)} className="text-[#F0C775] hover:text-white font-semibold transition-colors cursor-pointer">
                    • Admin Control Panel
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('office-location')} className="hover:text-white transition-colors cursor-pointer">
                    • Santa Monica Office Location (US)
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h6 className="font-sans font-bold uppercase tracking-[0.2em] text-white text-xs mb-4">
                Direct Contact
              </h6>
              <ul className="space-y-2 text-white/70 text-xs">
                <li>
                  WhatsApp: <a href={AGENT_RISHI.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-bold hover:underline">{AGENT_RISHI.whatsappNumber}</a>
                </li>
                <li>
                  Email: <a href={`mailto:${AGENT_RISHI.email}`} className="text-white hover:underline">{AGENT_RISHI.email}</a>
                </li>
                <li>
                  Direct Office: {AGENT_RISHI.phone}
                </li>
                <li>
                  Address: {AGENT_RISHI.officeAddress}
                </li>
              </ul>
            </div>

            <div>
              <h6 className="font-sans font-bold uppercase tracking-[0.2em] text-white text-xs mb-4">
                Virtual Luxury Concierge
              </h6>
              <p className="text-white/70 text-xs mb-4 leading-relaxed">
                Need instant calculations or comparisons of estates in your budget? Aria is online 24/7.
              </p>
              <button
                onClick={() => setIsAiReceptionistOpen(true)}
                className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-sans text-xs font-bold uppercase tracking-[0.16em] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E5C687]" />
                <span>Launch AI Receptionist</span>
              </button>
            </div>

          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 gap-4">
            <p>© {new Date().getFullYear()} Rishi Yadav Luxury Coastal Estates. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setIsCookieBannerForced(true)}
                className="text-white/60 hover:text-[#E5C687] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Cookie Settings
              </button>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E5C687]" />
                Equal Housing Opportunity • William Raveis / Luxury Edition
              </p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
