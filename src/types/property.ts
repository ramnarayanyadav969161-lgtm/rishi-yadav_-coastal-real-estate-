export interface Property {
  id: string;
  title: string;
  location: 'Santa Monica' | 'Barbara';
  address: string;
  neighborhood: string;
  price: number; // in USD
  priceFormatted: string;
  beds: number;
  baths: number;
  garage?: number;
  sqft: number;
  lotSize: string;
  yearBuilt: number;
  propertyType: 'Modern Villa' | 'Oceanfront Estate' | 'Spanish Revival' | 'Penthouse' | 'Architectural Masterpiece' | 'Coastal Contemporary';
  images: string[];
  features: string[];
  description: string;
  isTrophyShowcase?: boolean; // 4 expensive showcase properties
  status: 'Active' | 'Under Offer' | 'Exclusive' | 'Off-Market';
  virtualTourAvailable: boolean;
  pool: boolean;
  oceanView: boolean;
}

export type InquiryStatus = 'Pending' | 'Confirmed';

export interface Inquiry {
  id: string;
  userId: string;
  userEmail: string;
  name: string;
  phone: string;
  propertyId: string;
  propertyTitle: string;
  preferredDate: string;
  message: string;
  status: InquiryStatus;
  adminNote: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AgentInfo {
  name: string;
  title: string;
  licenseNumber: string;
  brokerage: string;
  location: string;
  experienceYears: number;
  salesVolume: string;
  closedTransactions: number;
  whatsappNumber: string;
  whatsappLink: string;
  email: string;
  phone: string;
  officeAddress: string;
  bio: string[];
  achievements: {
    year: string;
    title: string;
    organization: string;
    description: string;
  }[];
  pressHighlights: {
    outlet: string;
    quote: string;
    date: string;
  }[];
  testimonials: {
    client: string;
    role: string;
    property: string;
    text: string;
    rating: number;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  matchingProperties?: Property[];
  actionLink?: string;
  actionText?: string;
}
