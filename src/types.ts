export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string; // Lucide icon name
  priceRange: string;
  image: string; // Stock visual identifier or SVG representer
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string; // Initials or cartoon icon
  serviceUsed: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface LeadSubmission {
  name: string;
  email?: string;
  phone: string;
  service: string;
  address?: string;
  message?: string;
}
