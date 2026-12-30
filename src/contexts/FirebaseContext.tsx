import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { PROPERTIES as DEFAULT_PROPERTIES } from '../data/properties';
import type { Inquiry, InquiryStatus, Property } from '../types/property';

const SAFE_ID_REGEX = /^[a-zA-Z0-9_\-]+$/;

export const formatUsdPrice = (price: number): string => {
  const safePrice = Number.isFinite(price) ? Math.max(0, Math.round(price)) : 0;
  return `$${safePrice.toLocaleString('en-US')}`;
};

export const isSafeImageUrl = (url: string): boolean => {
  const trimmed = url.trim();
  return (
    trimmed.length >= 1 &&
    trimmed.length <= 2048 &&
    (trimmed.startsWith('https://') ||
      trimmed.startsWith('http://') ||
      trimmed.startsWith('/assets/'))
  );
};

export const sanitizeId = (raw: string, fallbackPrefix = 'prop'): string => {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_\-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  if (cleaned && SAFE_ID_REGEX.test(cleaned)) return cleaned;
  return `${fallbackPrefix}-${Date.now()}`;
};

const clampString = (val: string, max: number, fallback = ''): string => {
  const s = (val ?? '').trim();
  if (!s) return fallback;
  return s.slice(0, max);
};

const clampNumber = (
  val: number,
  min: number,
  max: number,
  fallback = min
): number => {
  if (!Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, val));
};

const toMillis = (value: unknown): number => {
  if (value instanceof Timestamp) return value.toMillis();
  if (typeof value === 'object' && value !== null && 'toMillis' in value) {
    const fn = (value as { toMillis?: () => number }).toMillis;
    if (typeof fn === 'function') return fn();
  }
  return Date.now();
};

const buildValidatedPropertyWrite = (
  input: Omit<Property, 'id'> & { id?: string },
  docId: string,
  isCreate: boolean
) => {
  const price = Math.round(clampNumber(Number(input.price), 0, 1000000000, 0));
  const cleanImages = (input.images || [])
    .map((u) => u.trim())
    .filter((u) => isSafeImageUrl(u))
    .slice(0, 12);

  if (cleanImages.length === 0) {
    throw new Error('Please add at least one valid photo URL (https://...).');
  }

  const cleanFeatures = (input.features || [])
    .map((f) => f.trim().slice(0, 120))
    .filter(Boolean)
    .slice(0, 20);

  const validLocations: Property['location'][] = ['Santa Monica', 'Barbara'];
  const validTypes: Property['propertyType'][] = [
    'Modern Villa',
    'Oceanfront Estate',
    'Spanish Revival',
    'Penthouse',
    'Architectural Masterpiece',
    'Coastal Contemporary',
  ];
  const validStatuses: Property['status'][] = [
    'Active',
    'Under Offer',
    'Exclusive',
    'Off-Market',
  ];

  const payload = {
    id: docId,
    title: clampString(input.title, 120, 'Untitled Estate'),
    location: validLocations.includes(input.location)
      ? input.location
      : 'Santa Monica',
    address: clampString(input.address, 200, 'California Coast'),
    neighborhood: clampString(input.neighborhood, 120, 'Coastal Enclave'),
    price,
    priceFormatted: clampString(input.priceFormatted, 40, formatUsdPrice(price)),
    beds: Math.round(clampNumber(Number(input.beds), 0, 50, 0)),
    baths: clampNumber(Number(input.baths), 0, 50, 0),
    garage: Math.round(clampNumber(Number(input.garage ?? 0), 0, 30, 0)),
    sqft: Math.round(clampNumber(Number(input.sqft), 0, 200000, 0)),
    lotSize: clampString(input.lotSize, 60, 'N/A'),
    yearBuilt: Math.round(clampNumber(Number(input.yearBuilt), 1800, 2100, 2024)),
    propertyType: validTypes.includes(input.propertyType)
      ? input.propertyType
      : 'Modern Villa',
    images: cleanImages,
    features: cleanFeatures,
    description: clampString(input.description, 2000, 'Luxury coastal estate.'),
    isTrophyShowcase: Boolean(input.isTrophyShowcase),
    status: validStatuses.includes(input.status) ? input.status : 'Active',
    virtualTourAvailable: Boolean(input.virtualTourAvailable),
    pool: Boolean(input.pool),
    oceanView: Boolean(input.oceanView),
    updatedAt: serverTimestamp(),
  };

  if (payload.title.length < 2) {
    throw new Error('Property title must be at least 2 characters.');
  }
  if (payload.address.length < 2) {
    throw new Error('Property address must be at least 2 characters.');
  }

  return isCreate
    ? { ...payload, createdAt: serverTimestamp() }
    : payload;
};

export interface SubmitInquiryInput {
  name: string;
  phone: string;
  propertyId?: string;
  propertyTitle?: string;
  preferredDate?: string;
  message: string;
}

interface FirebaseContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;

  properties: Property[];
  loadingProperties: boolean;
  isFirestoreSeeded: boolean;
  firestorePropertyCount: number;
  propertiesError: string | null;

  inquiries: Inquiry[];
  myInquiries: Inquiry[];
  loadingInquiries: boolean;
  pendingInquiryCount: number;

  saveProperty: (
    data: Omit<Property, 'id'> & { id?: string },
    existingId?: string
  ) => Promise<string>;
  deleteProperty: (propertyId: string) => Promise<void>;
  seedDefaultProperties: () => Promise<number>;

  submitInquiry: (data: SubmitInquiryInput) => Promise<Inquiry>;
  updateInquiryStatus: (
    inquiryId: string,
    status: InquiryStatus,
    adminNote: string
  ) => Promise<void>;
  deleteInquiry: (inquiryId: string) => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [firestoreProperties, setFirestoreProperties] = useState<Property[]>([]);
  const [firestorePropertyIds, setFirestorePropertyIds] = useState<Set<string>>(
    () => new Set()
  );
  const [loadingProperties, setLoadingProperties] = useState(true);
  const [propertiesError, setPropertiesError] = useState<string | null>(null);

  const [allInquiries, setAllInquiries] = useState<Inquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  // 1. Auth readiness gate + trusted admin role verification
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthError(null);

      if (!currentUser || !currentUser.emailVerified) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (currentUser.email === ADMIN_EMAIL) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAdmin(adminDoc.exists());
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  // 2. Public live subscription to /properties (bounded with limit)
  useEffect(() => {
    const path = 'properties';
    const q = query(collection(db, path), limit(100));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: Property[] = [];
        const idSet = new Set<string>();
        snapshot.forEach((snap) => {
          const d = snap.data();
          idSet.add(snap.id);
          items.push({
            id: snap.id,
            title: String(d.title ?? ''),
            location: d.location === 'Barbara' ? 'Barbara' : 'Santa Monica',
            address: String(d.address ?? ''),
            neighborhood: String(d.neighborhood ?? ''),
            price: Number(d.price ?? 0),
            priceFormatted: String(d.priceFormatted ?? formatUsdPrice(Number(d.price ?? 0))),
            beds: Number(d.beds ?? 0),
            baths: Number(d.baths ?? 0),
            garage: Number(d.garage ?? 0),
            sqft: Number(d.sqft ?? 0),
            lotSize: String(d.lotSize ?? 'N/A'),
            yearBuilt: Number(d.yearBuilt ?? 2024),
            propertyType: d.propertyType || 'Modern Villa',
            images: Array.isArray(d.images) ? d.images.map(String) : [],
            features: Array.isArray(d.features) ? d.features.map(String) : [],
            description: String(d.description ?? ''),
            isTrophyShowcase: Boolean(d.isTrophyShowcase),
            status: d.status || 'Active',
            virtualTourAvailable: Boolean(d.virtualTourAvailable),
            pool: Boolean(d.pool),
            oceanView: Boolean(d.oceanView),
          });
        });

        items.sort((a, b) => b.price - a.price);
        setFirestoreProperties(items);
        setFirestorePropertyIds(idSet);
        setPropertiesError(null);
        setLoadingProperties(false);
      },
      (error) => {
        console.error('Properties listener error:', error);
        setPropertiesError(error.message);
        setLoadingProperties(false);
      }
    );

    return unsubscribe;
  }, []);

  // 3. Authenticated live subscription to /inquiries (strictly scoped)
  const uid = user?.uid ?? null;
  const emailVerified = Boolean(user?.emailVerified);

  useEffect(() => {
    if (!authReady || !uid || !emailVerified) {
      setAllInquiries([]);
      setLoadingInquiries(false);
      return;
    }

    setLoadingInquiries(true);
    const path = 'inquiries';
    const q = isAdmin
      ? query(collection(db, path), limit(150))
      : query(collection(db, path), where('userId', '==', uid), limit(50));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: Inquiry[] = [];
        snapshot.forEach((snap) => {
          const d = snap.data();
          list.push({
            id: snap.id,
            userId: String(d.userId ?? ''),
            userEmail: String(d.userEmail ?? ''),
            name: String(d.name ?? ''),
            phone: String(d.phone ?? ''),
            propertyId: String(d.propertyId ?? ''),
            propertyTitle: String(d.propertyTitle ?? ''),
            preferredDate: String(d.preferredDate ?? ''),
            message: String(d.message ?? ''),
            status: d.status === 'Confirmed' ? 'Confirmed' : 'Pending',
            adminNote: String(d.adminNote ?? ''),
            createdAtMs: toMillis(d.createdAt),
            updatedAtMs: toMillis(d.updatedAt),
          });
        });

        list.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAllInquiries(list);
        setLoadingInquiries(false);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
        setLoadingInquiries(false);
      }
    );

    return unsubscribe;
  }, [authReady, uid, emailVerified, isAdmin]);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error: unknown) {
      const msg =
        error instanceof Error ? error.message : 'Unable to sign in with Google.';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg);
      }
      return null;
    }
  }, []);

  const signOutUser = useCallback(async (): Promise<void> => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const properties = useMemo<Property[]>(() => {
    if (firestoreProperties.length > 0) return firestoreProperties;
    return DEFAULT_PROPERTIES.map((p) => ({
      ...p,
      garage: p.garage ?? (p.beds >= 5 ? 4 : p.beds >= 4 ? 3 : 2),
    }));
  }, [firestoreProperties]);

  const isFirestoreSeeded = firestoreProperties.length > 0;

  const myInquiries = useMemo<Inquiry[]>(() => {
    if (!uid) return [];
    return allInquiries.filter((inq) => inq.userId === uid);
  }, [allInquiries, uid]);

  const pendingInquiryCount = useMemo<number>(() => {
    return allInquiries.filter((inq) => inq.status === 'Pending').length;
  }, [allInquiries]);

  // ---------- Admin Property CRUD ----------
  const saveProperty = useCallback(
    async (
      data: Omit<Property, 'id'> & { id?: string },
      existingId?: string
    ): Promise<string> => {
      if (!isAdmin) {
        throw new Error('Admin access is required to modify properties.');
      }

      const isCreate = !existingId;
      const docId = existingId
        ? sanitizeId(existingId, 'prop')
        : sanitizeId(data.id || `${data.location === 'Barbara' ? 'sb' : 'sm'}-${Date.now()}`, 'prop');
      const path = `properties/${docId}`;

      const payload = buildValidatedPropertyWrite(data, docId, isCreate);

      try {
        if (isCreate) {
          await setDoc(doc(db, 'properties', docId), payload);
        } else {
          await updateDoc(doc(db, 'properties', docId), payload);
        }
        return docId;
      } catch (error) {
        handleFirestoreError(
          error,
          isCreate ? OperationType.CREATE : OperationType.UPDATE,
          path
        );
      }
    },
    [isAdmin]
  );

  const deleteProperty = useCallback(
    async (propertyId: string): Promise<void> => {
      if (!isAdmin) {
        throw new Error('Admin access is required to delete properties.');
      }
      const path = `properties/${propertyId}`;
      try {
        await deleteDoc(doc(db, 'properties', propertyId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin]
  );

  const seedDefaultProperties = useCallback(async (): Promise<number> => {
    if (!isAdmin) {
      throw new Error('Admin access is required to import properties.');
    }
    const batch = writeBatch(db);
    let count = 0;

    for (const p of DEFAULT_PROPERTIES) {
      if (firestorePropertyIds.has(p.id)) continue;
      const docId = sanitizeId(p.id, 'prop');
      const payload = buildValidatedPropertyWrite(
        {
          ...p,
          garage: p.garage ?? (p.beds >= 5 ? 4 : p.beds >= 4 ? 3 : 2),
        },
        docId,
        true
      );
      batch.set(doc(db, 'properties', docId), payload);
      count += 1;
    }

    if (count === 0) return 0;

    try {
      await batch.commit();
      return count;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'properties');
    }
  }, [isAdmin, firestorePropertyIds]);

  // ---------- Inquiries CRUD ----------
  const submitInquiry = useCallback(
    async (data: SubmitInquiryInput): Promise<Inquiry> => {
      const currentUser = auth.currentUser;
      if (!currentUser || !currentUser.emailVerified || !currentUser.email) {
        throw new Error('Please sign in with Google to submit and track your inquiry.');
      }

      const name = clampString(data.name, 120);
      const phone = clampString(data.phone, 40);
      if (name.length < 2) {
        throw new Error('Please enter your full name (at least 2 characters).');
      }
      if (phone.length < 5) {
        throw new Error('Please enter a valid phone or WhatsApp number.');
      }

      const rawPropId = (data.propertyId || '').trim();
      const safePropId =
        rawPropId && firestorePropertyIds.has(rawPropId) ? rawPropId : '';

      const inquiryId = `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const path = `inquiries/${inquiryId}`;

      const payload = {
        id: inquiryId,
        userId: currentUser.uid,
        userEmail: currentUser.email.slice(0, 160),
        name,
        phone,
        propertyId: safePropId,
        propertyTitle: clampString(
          data.propertyTitle || '',
          160,
          'General Advisory Inquiry'
        ),
        preferredDate: clampString(data.preferredDate || '', 60, ''),
        message: clampString(data.message || '', 1500, ''),
        status: 'Pending' as const,
        adminNote: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'inquiries', inquiryId), payload);
        return {
          ...payload,
          createdAtMs: Date.now(),
          updatedAtMs: Date.now(),
        };
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [firestorePropertyIds]
  );

  const updateInquiryStatus = useCallback(
    async (
      inquiryId: string,
      status: InquiryStatus,
      adminNote: string
    ): Promise<void> => {
      if (!isAdmin) {
        throw new Error('Admin access is required to update inquiry status.');
      }
      const path = `inquiries/${inquiryId}`;
      try {
        await updateDoc(doc(db, 'inquiries', inquiryId), {
          status,
          adminNote: clampString(adminNote, 500, ''),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [isAdmin]
  );

  const deleteInquiry = useCallback(async (inquiryId: string): Promise<void> => {
    const path = `inquiries/${inquiryId}`;
    try {
      await deleteDoc(doc(db, 'inquiries', inquiryId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }, []);

  const value = useMemo<FirebaseContextValue>(
    () => ({
      authReady,
      user,
      isAdmin,
      authError,
      signInWithGoogle,
      signOutUser,
      properties,
      loadingProperties,
      isFirestoreSeeded,
      firestorePropertyCount: firestoreProperties.length,
      propertiesError,
      inquiries: allInquiries,
      myInquiries,
      loadingInquiries,
      pendingInquiryCount,
      saveProperty,
      deleteProperty,
      seedDefaultProperties,
      submitInquiry,
      updateInquiryStatus,
      deleteInquiry,
    }),
    [
      authReady,
      user,
      isAdmin,
      authError,
      signInWithGoogle,
      signOutUser,
      properties,
      loadingProperties,
      isFirestoreSeeded,
      firestoreProperties.length,
      propertiesError,
      allInquiries,
      myInquiries,
      loadingInquiries,
      pendingInquiryCount,
      saveProperty,
      deleteProperty,
      seedDefaultProperties,
      submitInquiry,
      updateInquiryStatus,
      deleteInquiry,
    ]
  );

  return (
    <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>
  );
};

export const useFirebase = (): FirebaseContextValue => {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
};
