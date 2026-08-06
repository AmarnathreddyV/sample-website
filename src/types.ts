export type ServiceCategory = 'Hair' | 'Nails' | 'Skin' | 'Lash & Brow' | 'Bridal';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  durationMinutes: number;
  price: number;
  description: string;
  tags: string[];
  isPopular?: boolean;
  isOrganic?: boolean;
}

export interface Specialist {
  id: string;
  name: string;
  title: string;
  bio: string;
  photoUrl: string;
  rating: number;
  reviewCount: number;
  specialties: ServiceCategory[];
  availableDays: number[]; // 0-6 (Sun-Sat)
}

export interface TimeSlot {
  time: string;
  period: 'Morning' | 'Afternoon' | 'Evening';
  available: boolean;
}

export interface UserProfile {
  name: string;
  mobile: string;
  gender: string;
}

export interface Appointment {
  id: string;
  bookingRef: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientGender?: string;
  services: Service[];
  specialist: Specialist;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  totalAmount: number;
  totalDuration: number;
  notes?: string;
  beveragePreference?: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: ServiceCategory | 'All';
  imageUrl: string;
  description: string;
  specialistName: string;
  tags: string[];
  beforeAfterImg?: {
    before: string;
    after: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  preferredContactMethod: 'Email' | 'Phone' | 'SMS';
}
