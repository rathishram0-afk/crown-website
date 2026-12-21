export type AvailabilityStatus = 'Available' | 'Booked' | 'Upcoming';

export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'In Discussion'
  | 'Quotation Sent'
  | 'Converted'
  | 'Closed';

export interface Service {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  category: string;
  main_image: string;
  gallery: string[];
  features: string[];
  specs: { label: string; value: string }[];
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
}

export interface LocationItem {
  id: string;
  slug: string;
  name: string;
  area: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  format: string;
  dimensions: string;
  lighting: string;
  availability: AvailabilityStatus;
  nearby_landmarks: string[];
  description: string;
  images: string[];
  is_featured: boolean;
  is_published: boolean;
  is_demo?: boolean;
}

export interface Campaign {
  id: string;
  slug: string;
  title: string;
  client_name: string;
  format: string;
  location_name: string;
  area: string;
  description: string;
  image_url: string;
  completion_date: string;
  is_published: boolean;
  is_demo?: boolean;
}

export interface ClientItem {
  id: string;
  name: string;
  industry: string;
  logo_url: string;
  description?: string;
  is_published: boolean;
}

export interface Enquiry {
  id: string;
  full_name: string;
  company_name: string;
  phone: string;
  email: string;
  service_names: string[];
  preferred_locations: string[];
  start_date: string;
  duration: string;
  budget?: string;
  requirements?: string;
  status: EnquiryStatus;
  internal_notes?: string;
  created_at: string;
}
