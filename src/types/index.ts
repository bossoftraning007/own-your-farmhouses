export interface PropertyUnit {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  plotSize: string; // e.g. "121 sq.yards"
  houseSize: string; // e.g. "350 sq.ft"
  highlight: string;
  badge: string;
  tag: string;
  description: string;
  features: string[];
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: 'sports' | 'leisure' | 'infrastructure' | 'security';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  unitPurchased: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export interface LocationAdvantage {
  id: string;
  place: string;
  distance: string;
  time: string;
  icon: string;
}

export interface LegalPoint {
  id: string;
  title: string;
  description: string;
  badgeText: string;
  icon: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  propertyInterest: string;
  visitDate?: string;
  visitTime?: string;
  pickupRequired?: boolean;
  message?: string;
  timestamp: string;
  source: 'contact_form' | 'site_visit' | 'whatsapp' | 'call';
}

export interface FurnitureItem {
  name: string;
  icon: string;
  qty: string;
}
