export interface ImageSet {
  studio?: string;
  lifestyle?: string;
  banner?: string;
  thumbnail?: string;
  cutout?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  description_short?: string;
  description_long?: string;
  longDescription?: string;
  price: number; // in INR
  originalPrice?: number; // for discount look
  category: string;
  subcategory: string;
  image: string;
  images?: ImageSet;
  rating: number; // 1 to 5
  reviewsCount: number;
  inStock: boolean;
  specs: Record<string, string>;
  isBestseller?: boolean;
  
  // Advanced Ecommerce Fields
  brand?: string;
  features?: string[];
  seo_title?: string;
  seo_description?: string;
  tags?: string[];
  search_keywords?: string[];
  tank_compatibility?: string[];
  care_level?: "Beginner" | "Intermediate" | "Advanced";
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  serviceType: "custom-aquarium" | "aquarium-maint" | "pet-boarding" | "expert-consultation";
  preferredDate: string;
  sizeSpecification?: string; // e.g., "3 Feet Bowfront", "4 Feet Standard", "Not Applicable"
  notes: string;
  status: "pending" | "confirmed";
}

export interface ChatMessage {
  role: "user" | "model";
  content: string;
}
