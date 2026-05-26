// Database types for the barbershop application

export interface Barber {
  id: string
  name: string
  role?: string
  specialties?: string[]
  experience_years?: number
  rating?: number
  reviews_count?: number
  avatar_url?: string | null
  instagram?: string | null
  bio?: string | null
  is_active?: boolean
  created_at?: string
  updated_at?: string
  // Compatibility/Mock fields
  slug?: string
  specialty?: string
  experience?: number
  reviewCount?: number
  image?: string
  availability?: { day: number; slots: string[] }[]
}

export interface Service {
  id: string
  name: string
  description?: string | null
  price: number
  duration?: number
  category?: string
  is_popular?: boolean
  is_new?: boolean
  icon?: string | null
  is_active?: boolean
  created_at?: string
  updated_at?: string
  // Compatibility/Mock fields
  popular?: boolean
}

export interface Client {
  id: string
  full_name: string
  phone?: string | null
  email?: string | null
  avatar_url?: string | null
  membership_type?: string
  total_visits?: number
  total_spent?: number
  loyalty_points?: number
  preferred_barber_id?: string | null
  notes?: string | null
  created_at?: string
  updated_at?: string
}

export interface Booking {
  id: string
  client_id?: string | null
  barber_id: string
  service_id: string
  booking_date: string
  start_time: string
  end_time: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show'
  total_price: number
  notes?: string | null
  client_name?: string | null
  client_phone?: string | null
  client_email?: string | null
  created_at?: string
  updated_at?: string
  // Joined data
  barber?: Barber
  service?: Service
}

export interface BarberSchedule {
  id: string
  barber_id: string
  day_of_week: number
  start_time: string
  end_time: string
  is_available?: boolean
  created_at?: string
}

export interface GalleryItem {
  id: string
  title: string
  description?: string | null
  image_url?: string
  category: string
  barber_id?: string | null
  likes_count?: number
  is_featured?: boolean
  created_at?: string
  // Compatibility/Mock fields
  type?: string
  url?: string
}

export interface Testimonial {
  id: string
  client_id?: string | null
  client_name?: string
  client_avatar?: string | null
  rating: number
  comment?: string
  service_type?: string | null
  is_verified?: boolean
  is_featured?: boolean
  created_at?: string
  // Compatibility/Mock fields
  name?: string
  text?: string
  service?: string
  date?: string
}

export interface Membership {
  id: string
  name: string
  slug?: string
  price: number
  benefits?: string[]
  discount_percentage?: number
  priority_booking?: boolean
  free_services?: string[]
  is_active?: boolean
  created_at?: string
  // Compatibility/Mock fields
  period?: string
  color?: string
  popular?: boolean
  features?: string[]
}

export interface ClientMembership {
  id: string
  client_id: string
  membership_id: string
  start_date: string
  end_date?: string | null
  status: 'active' | 'cancelled' | 'expired'
  created_at?: string
}

export interface TimeSlot {
  time: string
  available: boolean
}

// UI helper types
export interface BookingFormData {
  service_id: string
  barber_id: string
  booking_date: string
  start_time: string
  client_name: string
  client_phone: string
  client_email: string
  notes?: string
}
