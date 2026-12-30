import React, { useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck,
  X,
  Plus,
  Pencil,
  Trash2,
  Search,
  Home,
  MessageSquare,
  LayoutDashboard,
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  Image as ImageIcon,
  ArrowUp,
  ArrowDown,
  UploadCloud,
  Bed,
  Bath,
  Car,
  Phone,
  Mail,
  MessageCircle,
  AlertCircle,
  Save,
  Star,
  Lock,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  formatUsdPrice,
  isSafeImageUrl,
  useFirebase,
} from '../contexts/FirebaseContext';
import { ADMIN_EMAIL } from '../lib/firebase';
import type { Inquiry, Property } from '../types/property';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type AdminTab = 'overview' | 'properties' | 'inquiries';

const PROPERTY_TYPES: Property['propertyType'][] = [
  'Modern Villa',
  'Oceanfront Estate',
  'Spanish Revival',
  'Penthouse',
  'Architectural Masterpiece',
  'Coastal Contemporary',
];

const PROPERTY_STATUSES: Property['status'][] = [
  'Active',
  'Under Offer',
  'Exclusive',
  'Off-Market',
];

const LUXURY_PHOTO_PRESETS = [
  {
    label: 'Ocean Villa',
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
  },
  {
    label: 'Pool Courtyard',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Modern Interior',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Spanish Estate',
    url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
  },
];

const EMPTY_FORM: Omit<Property, 'id'> = {
  title: '',
  location: 'Santa Monica',
  address: '',
  neighborhood: '',
  price: 5500000,
  priceFormatted: '$5,500,000',
  beds: 4,
  baths: 5,
  garage: 3,
  sqft: 4500,
  lotSize: '0.28 Acres',
  yearBuilt: 2024,
  propertyType: 'Modern Villa',
  images: [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
  ],
  features: ['Ocean View Terrace', 'Heated Saltwater Pool', 'Smart Home Automation'],
  description: '',
  isTrophyShowcase: false,
  status: 'Active',
  virtualTourAvailable: true,
  pool: true,
  oceanView: true,
};

export const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const {
    authReady,
    user,
    isAdmin,
    authError,
    signInWithGoogle,
    signOutUser,
    properties,
    isFirestoreSeeded,
    firestorePropertyCount,
    inquiries,
    pendingInquiryCount,
    saveProperty,
    deleteProperty,
    seedDefaultProperties,
    updateInquiryStatus,
    deleteInquiry,
  } = useFirebase();

  const [isPinUnlocked, setIsPinUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [verifyingPin, setVerifyingPin] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState<'All' | 'Santa Monica' | 'Barbara'>('All');
  const [inquiryFilter, setInquiryFilter] = useState<'All' | 'Pending' | 'Confirmed'>('All');

  // Re-lock admin entry gate whenever the modal closes
  useEffect(() => {
    if (!isOpen) {
      setIsPinUnlocked(false);
      setPinInput('');
      setPinError(null);
      setShowPin(false);
      setVerifyingPin(false);
    }
  }, [isOpen]);

  const handleUnlockPin = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (!cleaned || verifyingPin) return;

    setVerifyingPin(true);
    setPinError(null);
    try {
      const response = await fetch('/api/admin/verify-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: cleaned }),
      });
      const data = await response.json().catch(() => ({ ok: false }));

      if (response.ok && data?.ok) {
        setIsPinUnlocked(true);
        setPinError(null);
        setPinInput('');
      } else {
        setPinError(
          typeof data?.error === 'string'
            ? data.error
            : 'Incorrect passcode. Please enter the valid admin lock code.'
        );
        setPinInput('');
      }
    } catch {
      setPinError('Unable to verify lock code right now. Please try again.');
    } finally {
      setVerifyingPin(false);
    }
  };

  // Property Form Modal State
  const [isEditingModalOpen, setIsEditingModalOpen] = useState(false);
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Omit<Property, 'id'>>(EMPTY_FORM);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [replacingPhotoIdx, setReplacingPhotoIdx] = useState<number | null>(null);
  const [replacePhotoValue, setReplacePhotoValue] = useState('');
  const [newFeature, setNewFeature] = useState('');

  // Status / Feedback State
  const [busyAction, setBusyAction] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmDeletePropId, setConfirmDeletePropId] = useState<string | null>(null);
  const [confirmDeleteInqId, setConfirmDeleteInqId] = useState<string | null>(null);
  const [adminNotesDraft, setAdminNotesDraft] = useState<Record<string, string>>({});

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3800);
  };

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchLoc = locationFilter === 'All' || p.location === locationFilter;
      const q = searchTerm.toLowerCase().trim();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q);
      return matchLoc && matchSearch;
    });
  }, [properties, locationFilter, searchTerm]);

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inq) => {
      if (inquiryFilter === 'All') return true;
      return inq.status === inquiryFilter;
    });
  }, [inquiries, inquiryFilter]);

  const santaMonicaCount = properties.filter((p) => p.location === 'Santa Monica').length;
  const barbaraCount = properties.filter((p) => p.location === 'Barbara').length;
  const confirmedCount = inquiries.filter((i) => i.status === 'Confirmed').length;

  if (!isOpen) return null;

  const openAddProperty = () => {
    setEditingPropertyId(null);
    setFormState(EMPTY_FORM);
    setNewPhotoUrl('');
    setReplacingPhotoIdx(null);
    setNewFeature('');
    setIsEditingModalOpen(true);
  };

  const openEditProperty = (prop: Property) => {
    setEditingPropertyId(prop.id);
    setFormState({
      title: prop.title,
      location: prop.location,
      address: prop.address,
      neighborhood: prop.neighborhood,
      price: prop.price,
      priceFormatted: prop.priceFormatted,
      beds: prop.beds,
      baths: prop.baths,
      garage: prop.garage ?? 0,
      sqft: prop.sqft,
      lotSize: prop.lotSize,
      yearBuilt: prop.yearBuilt,
      propertyType: prop.propertyType,
      images: [...prop.images],
      features: [...prop.features],
      description: prop.description,
      isTrophyShowcase: Boolean(prop.isTrophyShowcase),
      status: prop.status,
      virtualTourAvailable: Boolean(prop.virtualTourAvailable),
      pool: Boolean(prop.pool),
      oceanView: Boolean(prop.oceanView),
    });
    setNewPhotoUrl('');
    setReplacingPhotoIdx(null);
    setNewFeature('');
    setIsEditingModalOpen(true);
  };

  const handleSeedDatabase = async () => {
    setBusyAction(true);
    try {
      const added = await seedDefaultProperties();
      showToast(
        'success',
        added > 0
          ? `Imported ${added} properties into Firebase Firestore!`
          : 'All 30 default properties are already in Firestore.'
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to import properties.');
    } finally {
      setBusyAction(false);
    }
  };

  const handleSaveProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFirestoreSeeded && editingPropertyId) {
      showToast(
        'error',
        'Please import the 30 properties to Firebase first from Overview tab before editing defaults.'
      );
      return;
    }

    setBusyAction(true);
    try {
      await saveProperty(formState, editingPropertyId || undefined);
      setIsEditingModalOpen(false);
      showToast(
        'success',
        editingPropertyId ? 'Property updated in Firebase!' : 'New property added to Firebase!'
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to save property.');
    } finally {
      setBusyAction(false);
    }
  };

  const handleConfirmDeleteProperty = async (id: string) => {
    setBusyAction(true);
    try {
      await deleteProperty(id);
      setConfirmDeletePropId(null);
      showToast('success', 'Property deleted from Firebase.');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to delete property.');
    } finally {
      setBusyAction(false);
    }
  };

  const handleAddPhoto = (urlToAdd?: string) => {
    const clean = (urlToAdd ?? newPhotoUrl).trim();
    if (!isSafeImageUrl(clean)) {
      showToast('error', 'Enter a valid image URL starting with https:// or /assets/');
      return;
    }
    if (formState.images.length >= 12) {
      showToast('error', 'Maximum 12 photos allowed per property.');
      return;
    }
    setFormState((prev) => ({ ...prev, images: [...prev.images, clean] }));
    if (!urlToAdd) setNewPhotoUrl('');
  };

  const handleApplyReplacePhoto = (idx: number) => {
    const clean = replacePhotoValue.trim();
    if (!isSafeImageUrl(clean)) {
      showToast('error', 'Enter a valid replacement photo URL (https://...)');
      return;
    }
    setFormState((prev) => {
      const next = [...prev.images];
      next[idx] = clean;
      return { ...prev, images: next };
    });
    setReplacingPhotoIdx(null);
    setReplacePhotoValue('');
  };

  const handleMovePhoto = (idx: number, dir: -1 | 1) => {
    setFormState((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.images.length) return prev;
      const next = [...prev.images];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      return { ...prev, images: next };
    });
  };

  const handleRemovePhoto = (idx: number) => {
    if (formState.images.length <= 1) {
      showToast('error', 'A property must have at least 1 photo.');
      return;
    }
    setFormState((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const handleAddFeature = () => {
    const f = newFeature.trim().slice(0, 120);
    if (!f) return;
    if (formState.features.length >= 20) {
      showToast('error', 'Maximum 20 features allowed.');
      return;
    }
    setFormState((prev) => ({ ...prev, features: [...prev.features, f] }));
    setNewFeature('');
  };

  const handleInquiryStatus = async (inq: Inquiry, nextStatus: 'Pending' | 'Confirmed') => {
    setBusyAction(true);
    const note =
      adminNotesDraft[inq.id] !== undefined ? adminNotesDraft[inq.id] : inq.adminNote;
    try {
      await updateInquiryStatus(inq.id, nextStatus, note);
      showToast(
        'success',
        nextStatus === 'Confirmed'
          ? `Inquiry from ${inq.name} marked Confirmed!`
          : `Inquiry from ${inq.name} moved back to Pending.`
      );
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to update inquiry.');
    } finally {
      setBusyAction(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#07111F]/80 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div className="bg-[#FAF7F2] w-full h-full sm:max-w-7xl sm:h-[92vh] sm:rounded-3xl border-0 sm:border-2 border-[#C5A059]/60 shadow-2xl flex flex-col overflow-hidden text-[#1B2129]">
        {/* Top Admin Header */}
        <header className="bg-gradient-to-r from-[#06142A] via-[#0B1E3D] to-[#06142A] text-white px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 shrink-0 border-b border-[#F0C775]/30">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#F0C775]/15 border border-[#F0C775]/60 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#F0C775]" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-bold tracking-wide truncate">
                Admin Control Panel
              </h2>
              <p className="text-[10px] sm:text-xs text-white/70 truncate">
                Firebase Live Backend · Properties, Photos &amp; Inquiries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isPinUnlocked && user && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs">
                <span className="truncate max-w-[180px]">{user.email}</span>
                <button
                  type="button"
                  onClick={signOutUser}
                  className="text-[#F0C775] hover:text-white flex items-center gap-1 cursor-pointer"
                  title="Sign out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close Admin Panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Toast Message */}
        {toast && (
          <div
            className={`px-4 py-2.5 text-xs font-semibold flex items-center justify-between gap-2 shrink-0 ${
              toast.type === 'success'
                ? 'bg-emerald-600 text-white'
                : 'bg-rose-600 text-white'
            }`}
          >
            <span className="flex items-center gap-2">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              {toast.text}
            </span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Entry Lock Gate (Shown BEFORE Admin Sign-In) */}
        {!isPinUnlocked ? (
          <div className="flex-1 flex items-center justify-center p-5 sm:p-8 bg-gradient-to-br from-[#FAF7F2] via-[#F4EEE4] to-[#FAF7F2]">
            <form
              onSubmit={handleUnlockPin}
              className="max-w-sm w-full bg-gradient-to-br from-[#06142A] via-[#0B1E3D] to-[#050E1E] text-white border-2 border-[#F0C775]/50 rounded-3xl p-7 sm:p-8 text-center shadow-2xl space-y-5"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#F0C775]/15 border border-[#F0C775]/70 flex items-center justify-center mx-auto shadow-inner">
                <Lock className="w-8 h-8 text-[#F0C775]" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#F0C775] font-bold block">
                  Protected Entry
                </span>
                <h3 className="text-xl font-bold tracking-wide">
                  Admin Panel Locked
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  Enter the 4-digit security lock code to continue to Admin Sign-In.
                </p>
              </div>

              <div className="relative">
                <input
                  type={showPin ? 'text' : 'password'}
                  inputMode="numeric"
                  autoFocus
                  maxLength={8}
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    if (pinError) setPinError(null);
                  }}
                  placeholder="Enter Lock Code"
                  aria-label="Admin panel lock code"
                  className="w-full px-4 py-3.5 pr-11 rounded-xl bg-white/10 border border-[#F0C775]/50 focus:border-[#F0C775] text-white placeholder-white/40 text-center text-lg tracking-[0.35em] font-bold focus:outline-none focus:ring-2 focus:ring-[#F0C775]/30 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-[#F0C775] transition-colors cursor-pointer"
                  aria-label={showPin ? 'Hide lock code' : 'Show lock code'}
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {pinError && (
                <div className="text-xs text-rose-200 bg-rose-500/20 border border-rose-400/40 rounded-xl px-3 py-2 flex items-center justify-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{pinError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={!pinInput.trim() || verifyingPin}
                className="w-full py-3 rounded-full bg-[#F0C775] hover:bg-[#F5D48E] disabled:opacity-45 text-[#0A172B] text-xs font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{verifyingPin ? 'Verifying...' : 'Unlock Admin Panel'}</span>
              </button>
            </form>
          </div>
        ) : !authReady ? (
          <div className="flex-1 flex items-center justify-center p-6 text-sm text-[#6E6256]">
            Verifying Firebase session...
          </div>
        ) : !user ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-white border border-[#DFCDB6] rounded-3xl p-8 text-center shadow-lg space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-[#06142A] flex items-center justify-center mx-auto border border-[#F0C775]/60">
                <ShieldCheck className="w-8 h-8 text-[#F0C775]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#1B2129]">Admin Sign-In Required</h3>
                <p className="text-xs sm:text-sm text-[#6E6256] leading-relaxed">
                  Sign in with your verified Google account (<strong>{ADMIN_EMAIL}</strong>) to add, edit, or delete properties, manage photos, and confirm client inquiries.
                </p>
              </div>
              {authError && (
                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={signInWithGoogle}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#06142A] to-[#0B1E3D] text-[#F0C775] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:brightness-110 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In with Google</span>
              </button>
            </div>
          </div>
        ) : !isAdmin ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-white border border-rose-200 rounded-3xl p-8 text-center shadow-lg space-y-4">
              <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
              <h3 className="text-xl font-bold text-[#1B2129]">Access Restricted</h3>
              <p className="text-xs sm:text-sm text-[#6E6256] leading-relaxed">
                You are signed in as <strong>{user.email}</strong>, which does not have admin privileges. Please sign in with <strong>{ADMIN_EMAIL}</strong> to access the Admin Panel.
              </p>
              <button
                type="button"
                onClick={signOutUser}
                className="px-6 py-2.5 rounded-full bg-[#1B2129] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Switch Account</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Admin Tab Bar */}
            <nav className="bg-white border-b border-[#E6DAC8] px-3 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all ${
                  activeTab === 'overview'
                    ? 'bg-[#0B1E3D] text-[#F0C775]'
                    : 'text-[#5A4F43] hover:bg-[#FAF5EE]'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Overview</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('properties')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all ${
                  activeTab === 'properties'
                    ? 'bg-[#0B1E3D] text-[#F0C775]'
                    : 'text-[#5A4F43] hover:bg-[#FAF5EE]'
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span>Properties ({properties.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('inquiries')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all ${
                  activeTab === 'inquiries'
                    ? 'bg-[#0B1E3D] text-[#F0C775]'
                    : 'text-[#5A4F43] hover:bg-[#FAF5EE]'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Inquiries</span>
                {pendingInquiryCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold leading-none animate-pulse">
                    {pendingInquiryCount}
                  </span>
                )}
              </button>

              <div className="ml-auto hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={openAddProperty}
                  className="px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#B28E48] text-[#0A172B] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Property</span>
                </button>
              </div>
            </nav>

            {/* Main Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-5">
              {/* Firestore Seed Notice */}
              {!isFirestoreSeeded && (
                <div className="bg-gradient-to-r from-amber-50 to-[#FFF9EE] border-2 border-[#C5A059] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-bold text-[#1B2129] flex items-center gap-2">
                      <UploadCloud className="w-5 h-5 text-[#8E6B2D]" />
                      Sync Default 30 Properties to Firebase
                    </h4>
                    <p className="text-xs text-[#6E6256]">
                      Right now the site displays built-in sample listings. Click the button to import all 30 luxury estates into Firestore so you can edit, delete, and manage every property live.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={busyAction}
                    onClick={handleSeedDatabase}
                    className="px-5 py-2.5 rounded-xl bg-[#0B1E3D] hover:bg-black disabled:opacity-50 text-[#F0C775] text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer shrink-0 shadow-md"
                  >
                    {busyAction ? 'Importing...' : 'Import 30 Properties'}
                  </button>
                </div>
              )}

              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    <div className="bg-white border border-[#E6DAC8] rounded-2xl p-4 shadow-xs">
                      <span className="text-[11px] uppercase font-bold text-[#7A6A58]">Total Listings</span>
                      <div className="text-2xl sm:text-3xl font-bold text-[#1B2129] mt-1">{properties.length}</div>
                      <span className="text-[11px] text-[#8E6B2D] font-semibold">
                        {isFirestoreSeeded ? `${firestorePropertyCount} live in Firebase` : 'Sample preview mode'}
                      </span>
                    </div>
                    <div className="bg-white border border-[#E6DAC8] rounded-2xl p-4 shadow-xs">
                      <span className="text-[11px] uppercase font-bold text-[#7A6A58]">Markets</span>
                      <div className="text-lg sm:text-xl font-bold text-[#1B2129] mt-1">
                        {santaMonicaCount} SM · {barbaraCount} SB
                      </div>
                      <span className="text-[11px] text-[#6E6256]">Santa Monica &amp; Barbara</span>
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 shadow-xs">
                      <span className="text-[11px] uppercase font-bold text-amber-800">Pending Inquiries</span>
                      <div className="text-2xl sm:text-3xl font-bold text-amber-900 mt-1">{pendingInquiryCount}</div>
                      <span className="text-[11px] text-amber-700">Needs confirmation</span>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 shadow-xs">
                      <span className="text-[11px] uppercase font-bold text-emerald-800">Confirmed Inquiries</span>
                      <div className="text-2xl sm:text-3xl font-bold text-emerald-900 mt-1">{confirmedCount}</div>
                      <span className="text-[11px] text-emerald-700">Approved &amp; notified</span>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={openAddProperty}
                      className="p-4 rounded-2xl bg-[#0B1E3D] text-white text-left hover:brightness-110 transition-all shadow-md cursor-pointer space-y-1"
                    >
                      <Plus className="w-5 h-5 text-[#F0C775]" />
                      <div className="text-sm font-bold">Add New Property</div>
                      <p className="text-[11px] text-white/70">Create listing with rooms, garage &amp; photos</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('properties')}
                      className="p-4 rounded-2xl bg-white border border-[#DFCDB6] text-left hover:border-[#8E6B2D] transition-all shadow-xs cursor-pointer space-y-1"
                    >
                      <Pencil className="w-5 h-5 text-[#8E6B2D]" />
                      <div className="text-sm font-bold text-[#1B2129]">Edit &amp; Manage Listings</div>
                      <p className="text-[11px] text-[#6E6256]">Update bedrooms, bathrooms, garage, prices &amp; photos</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('inquiries')}
                      className="p-4 rounded-2xl bg-white border border-[#DFCDB6] text-left hover:border-[#8E6B2D] transition-all shadow-xs cursor-pointer space-y-1"
                    >
                      <MessageSquare className="w-5 h-5 text-[#8E6B2D]" />
                      <div className="text-sm font-bold text-[#1B2129]">Review Client Inquiries</div>
                      <p className="text-[11px] text-[#6E6256]">Confirm bookings and send status updates live</p>
                    </button>
                  </div>

                  {/* Recent Pending Inquiries Preview */}
                  {inquiries.length > 0 && (
                    <div className="bg-white border border-[#E6DAC8] rounded-2xl p-4 sm:p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-[#1B2129]">
                          Latest Inquiries
                        </h4>
                        <button
                          type="button"
                          onClick={() => setActiveTab('inquiries')}
                          className="text-xs font-bold text-[#8E6B2D] hover:underline cursor-pointer"
                        >
                          View All →
                        </button>
                      </div>
                      <div className="divide-y divide-[#EFE7DC]">
                        {inquiries.slice(0, 4).map((inq) => (
                          <div key={inq.id} className="py-2.5 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#1B2129] truncate">
                                {inq.name} — <span className="font-normal text-[#6E6256]">{inq.propertyTitle}</span>
                              </p>
                              <p className="text-[11px] text-[#7A6A58]">{inq.phone} · {inq.userEmail}</p>
                            </div>
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase shrink-0 ${
                                inq.status === 'Confirmed'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {inq.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* PROPERTIES TAB */}
              {activeTab === 'properties' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-2.5 sm:items-center justify-between">
                    <div className="flex flex-wrap items-center gap-2 flex-1">
                      <div className="relative flex-1 min-w-[200px]">
                        <Search className="w-4 h-4 text-[#8C7D6B] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="Search title, address, neighborhood..."
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm focus:outline-none focus:border-[#8E6B2D]"
                        />
                      </div>
                      <div className="flex items-center gap-1 bg-white border border-[#DFCDB6] rounded-xl p-1">
                        {(['All', 'Santa Monica', 'Barbara'] as const).map((loc) => (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => setLocationFilter(loc)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                              locationFilter === loc
                                ? 'bg-[#0B1E3D] text-[#F0C775]'
                                : 'text-[#5A4F43] hover:bg-[#FAF5EE]'
                            }`}
                          >
                            {loc}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={openAddProperty}
                      className="sm:hidden w-full py-2.5 rounded-xl bg-[#C5A059] text-[#0A172B] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Property</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    {filteredProperties.map((prop) => (
                      <div
                        key={prop.id}
                        className="bg-white border border-[#E6DAC8] rounded-2xl overflow-hidden shadow-xs hover:border-[#C5A059] transition-all flex flex-col sm:flex-row"
                      >
                        <div className="relative sm:w-40 h-36 sm:h-auto shrink-0 bg-[#ECE4D8]">
                          <img
                            src={prop.images[0]}
                            alt={prop.title}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/65 text-white text-[10px] font-bold">
                            {prop.images.length} Photos
                          </span>
                          {prop.isTrophyShowcase && (
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-[#F0C775] text-[#0A172B] text-[10px] font-bold flex items-center gap-1">
                              <Star className="w-2.5 h-2.5 fill-current" /> Trophy
                            </span>
                          )}
                        </div>

                        <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5 min-w-0">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <span
                                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                                  prop.location === 'Santa Monica'
                                    ? 'bg-[#EFE7DC] text-[#8E6B2D]'
                                    : 'bg-[#E8F0E9] text-[#3D6945]'
                                }`}
                              >
                                {prop.location} · {prop.status}
                              </span>
                              <span className="text-sm font-bold text-[#8E6B2D] whitespace-nowrap">
                                {prop.priceFormatted}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-[#1B2129] mt-1.5 truncate">
                              {prop.title}
                            </h4>
                            <p className="text-[11px] text-[#7A6A58] truncate">{prop.address}</p>

                            <div className="flex items-center gap-3 mt-2 text-[11px] font-semibold text-[#4A3B2B]">
                              <span className="inline-flex items-center gap-1">
                                <Bed className="w-3.5 h-3.5 text-[#8E6B2D]" /> {prop.beds} Beds
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Bath className="w-3.5 h-3.5 text-[#8E6B2D]" /> {prop.baths} Baths
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Car className="w-3.5 h-3.5 text-[#8E6B2D]" /> {prop.garage ?? 0} Gar
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-2 border-t border-[#F0E8DC]">
                            <button
                              type="button"
                              onClick={() => openEditProperty(prop)}
                              className="flex-1 py-1.5 px-3 rounded-lg bg-[#0B1E3D] hover:bg-black text-[#F0C775] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>

                            {confirmDeletePropId === prop.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  disabled={busyAction}
                                  onClick={() => handleConfirmDeleteProperty(prop.id)}
                                  className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeletePropId(null)}
                                  className="px-2 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-[11px] font-bold cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                disabled={!isFirestoreSeeded}
                                onClick={() => setConfirmDeletePropId(prop.id)}
                                className="py-1.5 px-3 rounded-lg bg-rose-50 hover:bg-rose-100 disabled:opacity-40 text-rose-700 border border-rose-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                                title={
                                  isFirestoreSeeded
                                    ? 'Delete property'
                                    : 'Import properties to Firebase first'
                                }
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* INQUIRIES TAB */}
              {activeTab === 'inquiries' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    {(['All', 'Pending', 'Confirmed'] as const).map((status) => {
                      const count =
                        status === 'All'
                          ? inquiries.length
                          : inquiries.filter((i) => i.status === status).length;
                      return (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setInquiryFilter(status)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors border ${
                            inquiryFilter === status
                              ? status === 'Confirmed'
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : status === 'Pending'
                                  ? 'bg-amber-500 text-white border-amber-500'
                                  : 'bg-[#0B1E3D] text-[#F0C775] border-[#0B1E3D]'
                              : 'bg-white text-[#5A4F43] border-[#DFCDB6] hover:border-[#8E6B2D]'
                          }`}
                        >
                          {status} ({count})
                        </button>
                      );
                    })}
                  </div>

                  {filteredInquiries.length === 0 ? (
                    <div className="bg-white border border-[#E6DAC8] rounded-2xl p-10 text-center space-y-2">
                      <MessageSquare className="w-10 h-10 text-[#C5A059] mx-auto opacity-60" />
                      <p className="text-sm font-bold text-[#1B2129]">
                        No {inquiryFilter === 'All' ? '' : inquiryFilter.toLowerCase()} inquiries yet
                      </p>
                      <p className="text-xs text-[#7A6A58]">
                        When visitors submit the inquiry form on any property, it appears here live.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredInquiries.map((inq) => {
                        const isConfirmed = inq.status === 'Confirmed';
                        const noteValue =
                          adminNotesDraft[inq.id] !== undefined
                            ? adminNotesDraft[inq.id]
                            : inq.adminNote;
                        return (
                          <div
                            key={inq.id}
                            className={`bg-white rounded-2xl border-2 p-4 sm:p-5 shadow-xs space-y-3 ${
                              isConfirmed ? 'border-emerald-300' : 'border-amber-300'
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="text-base font-bold text-[#1B2129]">
                                    {inq.name}
                                  </h4>
                                  <span
                                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                                      isConfirmed
                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                                    }`}
                                  >
                                    {isConfirmed ? (
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                    ) : (
                                      <Clock className="w-3.5 h-3.5" />
                                    )}
                                    {inq.status}
                                  </span>
                                </div>
                                <p className="text-xs font-semibold text-[#8E6B2D]">
                                  Property: {inq.propertyTitle || 'General Advisory Inquiry'}
                                </p>
                                <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E6256]">
                                  <a
                                    href={`tel:${inq.phone.replace(/[^\d+]/g, '')}`}
                                    className="inline-flex items-center gap-1 hover:text-[#1B2129]"
                                  >
                                    <Phone className="w-3.5 h-3.5 text-[#8E6B2D]" /> {inq.phone}
                                  </a>
                                  <a
                                    href={`mailto:${inq.userEmail}`}
                                    className="inline-flex items-center gap-1 hover:text-[#1B2129]"
                                  >
                                    <Mail className="w-3.5 h-3.5 text-[#8E6B2D]" /> {inq.userEmail}
                                  </a>
                                  <a
                                    href={`https://wa.me/${inq.phone.replace(/\D/g, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[#1B9E4B] font-semibold hover:underline"
                                  >
                                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                                  </a>
                                  {inq.preferredDate && (
                                    <span className="text-[#4A3B2B]">
                                      Preferred: <strong>{inq.preferredDate}</strong>
                                    </span>
                                  )}
                                  <span className="text-[#9E907F]">
                                    {new Date(inq.createdAtMs).toLocaleString()}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {inq.message && (
                              <p className="text-xs sm:text-sm text-[#2A231C] bg-[#FAF7F2] rounded-xl px-3.5 py-2.5 border border-[#EFE7DC]">
                                {inq.message}
                              </p>
                            )}

                            {/* Admin Note & Confirm Controls */}
                            <div className="pt-2 border-t border-[#EFE7DC] flex flex-col sm:flex-row gap-2.5">
                              <input
                                type="text"
                                maxLength={500}
                                value={noteValue}
                                onChange={(e) =>
                                  setAdminNotesDraft((prev) => ({
                                    ...prev,
                                    [inq.id]: e.target.value,
                                  }))
                                }
                                placeholder="Add confirmation note (e.g. Tour confirmed Sat 3 PM)..."
                                className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#DFCDB6] text-xs focus:outline-none focus:border-[#8E6B2D]"
                              />
                              <div className="flex items-center gap-2 shrink-0">
                                {!isConfirmed ? (
                                  <button
                                    type="button"
                                    disabled={busyAction}
                                    onClick={() => handleInquiryStatus(inq, 'Confirmed')}
                                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    <span>Confirm</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    disabled={busyAction}
                                    onClick={() => handleInquiryStatus(inq, 'Pending')}
                                    className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-bold uppercase tracking-wider cursor-pointer"
                                  >
                                    Set Pending
                                  </button>
                                )}

                                {confirmDeleteInqId === inq.id ? (
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={async () => {
                                        await deleteInquiry(inq.id);
                                        setConfirmDeleteInqId(null);
                                        showToast('success', 'Inquiry deleted.');
                                      }}
                                      className="px-2.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
                                    >
                                      Yes
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteInqId(null)}
                                      className="px-2 py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-bold cursor-pointer"
                                    >
                                      No
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteInqId(inq.id)}
                                    className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 cursor-pointer"
                                    aria-label="Delete inquiry"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* ADD / EDIT PROPERTY FULL MODAL */}
      {isEditingModalOpen && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5">
          <form
            onSubmit={handleSaveProperty}
            className="bg-[#FFFDF9] border-2 border-[#C5A059] rounded-3xl w-full max-w-4xl max-h-[94vh] flex flex-col shadow-2xl overflow-hidden text-[#1B2129]"
          >
            <div className="bg-[#0B1E3D] text-white px-5 py-4 flex items-center justify-between shrink-0">
              <h3 className="text-base sm:text-lg font-bold">
                {editingPropertyId ? 'Edit Property Details & Photos' : 'Add New Luxury Property'}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingModalOpen(false)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-[#5A4F43] mb-1">
                    Property Title *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={formState.title}
                    onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    placeholder="e.g. Sunset Bluff Modern Villa"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-sm focus:outline-none focus:border-[#8E6B2D]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#5A4F43] mb-1">
                    Location *
                  </label>
                  <select
                    value={formState.location}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        location: e.target.value as 'Santa Monica' | 'Barbara',
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-sm focus:outline-none focus:border-[#8E6B2D]"
                  >
                    <option value="Santa Monica">Santa Monica</option>
                    <option value="Barbara">Barbara</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#5A4F43] mb-1">
                    Neighborhood / Enclave *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={formState.neighborhood}
                    onChange={(e) =>
                      setFormState({ ...formState, neighborhood: e.target.value })
                    }
                    placeholder="e.g. North of Montana / Montecito"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-sm focus:outline-none focus:border-[#8E6B2D]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-[#5A4F43] mb-1">
                    Full Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={200}
                    value={formState.address}
                    onChange={(e) => setFormState({ ...formState, address: e.target.value })}
                    placeholder="e.g. 412 Ocean Avenue, Santa Monica, CA 90402"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-sm focus:outline-none focus:border-[#8E6B2D]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#5A4F43] mb-1">
                    Price (USD) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={1000000000}
                    value={formState.price}
                    onChange={(e) => {
                      const val = Number(e.target.value) || 0;
                      setFormState({
                        ...formState,
                        price: val,
                        priceFormatted: formatUsdPrice(val),
                      });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-sm focus:outline-none focus:border-[#8E6B2D]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#5A4F43] mb-1">
                    Display Price Label
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={formState.priceFormatted}
                    onChange={(e) =>
                      setFormState({ ...formState, priceFormatted: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-sm focus:outline-none focus:border-[#8E6B2D]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#5A4F43] mb-1">
                    Property Type
                  </label>
                  <select
                    value={formState.propertyType}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        propertyType: e.target.value as Property['propertyType'],
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-sm focus:outline-none focus:border-[#8E6B2D]"
                  >
                    {PROPERTY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#5A4F43] mb-1">
                    Listing Status
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        status: e.target.value as Property['status'],
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-sm focus:outline-none focus:border-[#8E6B2D]"
                  >
                    {PROPERTY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Specs: Bedrooms, Bathrooms, Garage, Sqft, Lot, Year */}
              <div className="bg-[#FAF5EE] border border-[#E6DAC8] rounded-2xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8E6B2D]">
                  Rooms, Garage &amp; Dimensions
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#5A4F43] mb-1">
                      Bedrooms
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={50}
                      value={formState.beds}
                      onChange={(e) =>
                        setFormState({ ...formState, beds: Number(e.target.value) || 0 })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#DFCDB6] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#5A4F43] mb-1">
                      Bathrooms
                    </label>
                    <input
                      type="number"
                      step={0.5}
                      min={0}
                      max={50}
                      value={formState.baths}
                      onChange={(e) =>
                        setFormState({ ...formState, baths: Number(e.target.value) || 0 })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#DFCDB6] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#5A4F43] mb-1">
                      Garage Spaces
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={30}
                      value={formState.garage ?? 0}
                      onChange={(e) =>
                        setFormState({ ...formState, garage: Number(e.target.value) || 0 })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#DFCDB6] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#5A4F43] mb-1">
                      Sq. Ft.
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={200000}
                      value={formState.sqft}
                      onChange={(e) =>
                        setFormState({ ...formState, sqft: Number(e.target.value) || 0 })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#DFCDB6] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#5A4F43] mb-1">
                      Lot Size
                    </label>
                    <input
                      type="text"
                      maxLength={60}
                      value={formState.lotSize}
                      onChange={(e) =>
                        setFormState({ ...formState, lotSize: e.target.value })
                      }
                      placeholder="0.45 Acres"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#DFCDB6] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#5A4F43] mb-1">
                      Year Built
                    </label>
                    <input
                      type="number"
                      min={1800}
                      max={2100}
                      value={formState.yearBuilt}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          yearBuilt: Number(e.target.value) || 2024,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#DFCDB6] text-sm"
                    />
                  </div>
                </div>

                {/* Boolean Toggles */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {[
                    { key: 'isTrophyShowcase', label: 'Trophy Showcase' },
                    { key: 'oceanView', label: 'Ocean View' },
                    { key: 'pool', label: 'Pool' },
                    { key: 'virtualTourAvailable', label: 'Virtual Tour' },
                  ].map((item) => {
                    const checked = Boolean(formState[item.key as keyof typeof formState]);
                    return (
                      <label
                        key={item.key}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#0B1E3D] text-[#F0C775] border-[#0B1E3D]'
                            : 'bg-white text-[#5A4F43] border-[#DFCDB6]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setFormState({ ...formState, [item.key]: e.target.checked })
                          }
                          className="sr-only"
                        />
                        <span>{checked ? '✓ ' : ''}{item.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* PHOTO MANAGER (Add, Replace, Reorder, Delete) */}
              <div className="bg-white border border-[#DFCDB6] rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#8E6B2D] flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4" />
                    Property Photos ({formState.images.length} / 12)
                  </h4>
                  <span className="text-[11px] text-[#7A6A58]">
                    First photo is the main cover image
                  </span>
                </div>

                {/* Add New Photo URL */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    placeholder="Paste image URL (https://images.unsplash.com/...)"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-[#DFCDB6] text-xs focus:outline-none focus:border-[#8E6B2D]"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddPhoto()}
                    className="px-4 py-2 rounded-xl bg-[#0B1E3D] text-[#F0C775] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Photo</span>
                  </button>
                </div>

                {/* Quick Presets */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase text-[#8C7D6B]">Quick Add:</span>
                  {LUXURY_PHOTO_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handleAddPhoto(preset.url)}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-[#FAF5EE] hover:bg-[#EFE7DC] border border-[#DFCDB6] text-[#5A4F43] cursor-pointer"
                    >
                      + {preset.label}
                    </button>
                  ))}
                </div>

                {/* Existing Photos Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {formState.images.map((url, idx) => (
                    <div
                      key={`${url}-${idx}`}
                      className="border border-[#E6DAC8] rounded-xl p-2 bg-[#FAF7F2] space-y-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={url}
                          alt={`Property photo ${idx + 1}`}
                          className="w-20 h-16 rounded-lg object-cover bg-[#ECE4D8] shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <span className="text-[10px] font-bold uppercase text-[#8E6B2D] block">
                            {idx === 0 ? '★ Main Cover' : `Photo ${idx + 1}`}
                          </span>
                          <p className="text-[10px] text-[#7A6A58] truncate">{url}</p>
                          <div className="flex items-center gap-1 pt-0.5">
                            <button
                              type="button"
                              onClick={() => handleMovePhoto(idx, -1)}
                              disabled={idx === 0}
                              className="p-1 rounded bg-white border border-[#DFCDB6] disabled:opacity-30 cursor-pointer"
                              title="Move up"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMovePhoto(idx, 1)}
                              disabled={idx === formState.images.length - 1}
                              className="p-1 rounded bg-white border border-[#DFCDB6] disabled:opacity-30 cursor-pointer"
                              title="Move down"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setReplacingPhotoIdx(replacingPhotoIdx === idx ? null : idx);
                                setReplacePhotoValue(url);
                              }}
                              className="px-2 py-1 rounded bg-white border border-[#DFCDB6] text-[10px] font-bold text-[#0B1E3D] cursor-pointer"
                            >
                              Replace
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemovePhoto(idx)}
                              className="p-1 rounded bg-rose-50 border border-rose-200 text-rose-600 cursor-pointer ml-auto"
                              title="Remove photo"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {replacingPhotoIdx === idx && (
                        <div className="flex gap-1.5">
                          <input
                            type="url"
                            value={replacePhotoValue}
                            onChange={(e) => setReplacePhotoValue(e.target.value)}
                            placeholder="New photo URL..."
                            className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#C5A059] text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => handleApplyReplacePhoto(idx)}
                            className="px-3 py-1.5 rounded-lg bg-[#0B1E3D] text-[#F0C775] text-[11px] font-bold cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities / Features */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold uppercase text-[#5A4F43]">
                  Features &amp; Amenities ({formState.features.length} / 20)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={120}
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddFeature();
                      }
                    }}
                    placeholder="e.g. Private Wine Cellar, Rooftop Deck..."
                    className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#DFCDB6] text-xs focus:outline-none focus:border-[#8E6B2D]"
                  />
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="px-4 py-2 rounded-xl bg-[#FAF5EE] border border-[#DFCDB6] text-xs font-bold text-[#1B2129] cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {formState.features.map((feat, i) => (
                    <span
                      key={`${feat}-${i}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EFE7DC] text-[#2A231C] text-xs"
                    >
                      {feat}
                      <button
                        type="button"
                        onClick={() =>
                          setFormState((prev) => ({
                            ...prev,
                            features: prev.features.filter((_, idx) => idx !== i),
                          }))
                        }
                        className="text-[#7A6A58] hover:text-rose-600 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#5A4F43] mb-1">
                  Property Description *
                </label>
                <textarea
                  rows={4}
                  required
                  maxLength={2000}
                  value={formState.description}
                  onChange={(e) =>
                    setFormState({ ...formState, description: e.target.value })
                  }
                  placeholder="Describe the architecture, views, luxury finishes, and lifestyle..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-sm focus:outline-none focus:border-[#8E6B2D]"
                />
              </div>
            </div>

            <div className="bg-[#FAF5EE] border-t border-[#E6DAC8] px-5 py-3.5 flex items-center justify-end gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsEditingModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-white border border-[#DFCDB6] text-xs font-bold uppercase tracking-wider text-[#5A4F43] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busyAction}
                className="px-6 py-2.5 rounded-xl bg-[#0B1E3D] hover:bg-black disabled:opacity-50 text-[#F0C775] text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>
                  {busyAction
                    ? 'Saving...'
                    : editingPropertyId
                      ? 'Save Changes'
                      : 'Create Property'}
                </span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
