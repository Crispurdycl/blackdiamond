import { createClient } from '@/lib/supabase/client'
import type { Barber, Service, Booking, Testimonial, Membership, GalleryItem, BarberSchedule, BookingFormData } from '@/lib/types'
import { barbers as mockBarbers, services as mockServices, testimonials as mockTestimonials, memberships as mockMemberships, galleryItems as mockGalleryItems } from './data'

// Check if Supabase keys are configured
const isSupabaseConfigured = () => {
  return !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
}

// In-memory mock store for local-fallback mode
let localBookings: Booking[] = [
  {
    id: 'mock-1',
    client_id: null,
    barber_id: 'kike-leal',
    service_id: 'corte-cabello',
    booking_date: new Date().toISOString().split('T')[0],
    start_time: '09:00',
    end_time: '09:30',
    status: 'confirmed',
    total_price: 10000,
    notes: 'Corte degradado medio',
    client_name: 'Carlos Mendoza',
    client_phone: '+56 9 1234 5678',
    client_email: 'carlos@mendoza.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'mock-2',
    client_id: null,
    barber_id: 'tony-barber',
    service_id: 'experiencia-vip',
    booking_date: new Date().toISOString().split('T')[0],
    start_time: '11:00',
    end_time: '12:20',
    status: 'pending',
    total_price: 25000,
    notes: 'Preparación para boda',
    client_name: 'Roberto Silva',
    client_phone: '+56 9 8765 4321',
    client_email: 'roberto@silva.cl',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

let localWaitingList: any[] = []

// Type-mapping helpers
function mapBarber(b: any): Barber {
  return {
    id: b.id,
    name: b.name,
    role: b.specialty,
    specialties: [b.specialty],
    experience_years: b.experience,
    rating: b.rating,
    reviews_count: b.reviewCount,
    avatar_url: b.image,
    instagram: b.instagram,
    bio: b.bio,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
}

function mapService(s: any): Service {
  return {
    id: s.id,
    name: s.name,
    description: s.description,
    price: s.price,
    duration: s.duration,
    category: s.category,
    is_popular: s.popular || false,
    is_new: false,
    icon: null,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
}

// 1. BARBERS
export async function getBarbers(): Promise<Barber[]> {
  if (!isSupabaseConfigured()) {
    return mockBarbers.map(mapBarber)
  }
  
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('barbers')
      .select('*')
      .eq('is_active', true)
      .order('rating', { ascending: false })
    
    if (error) throw error
    return data || []
  } catch (err) {
    console.warn("Supabase error, falling back to mock data:", err)
    return mockBarbers.map(mapBarber)
  }
}

export async function getBarberById(id: string): Promise<Barber | null> {
  if (!isSupabaseConfigured()) {
    const b = mockBarbers.find(x => x.id === id)
    return b ? mapBarber(b) : null
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('barbers')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) return null
    return data
  } catch {
    const b = mockBarbers.find(x => x.id === id)
    return b ? mapBarber(b) : null
  }
}

// 2. SERVICES
export async function getServices(): Promise<Service[]> {
  if (!isSupabaseConfigured()) {
    return mockServices.map(mapService)
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('is_popular', { ascending: false })
    
    if (error) throw error
    return data || []
  } catch (err) {
    console.warn("Supabase error, falling back to mock data:", err)
    return mockServices.map(mapService)
  }
}

export async function getServiceById(id: string): Promise<Service | null> {
  if (!isSupabaseConfigured()) {
    const s = mockServices.find(x => x.id === id)
    return s ? mapService(s) : null
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) return null
    return data
  } catch {
    const s = mockServices.find(x => x.id === id)
    return s ? mapService(s) : null
  }
}

// 3. BARBER SCHEDULES
export async function getBarberSchedules(barberId: string): Promise<BarberSchedule[]> {
  if (!isSupabaseConfigured()) {
    const barber = mockBarbers.find(b => b.id === barberId)
    if (!barber) return []
    return barber.availability.map((av, index) => ({
      id: `sched-${barberId}-${index}`,
      barber_id: barberId,
      day_of_week: av.day,
      start_time: av.slots[0] || '09:00',
      end_time: av.slots[av.slots.length - 1] || '20:00',
      is_available: true,
      created_at: new Date().toISOString()
    }))
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('barber_schedules')
      .select('*')
      .eq('barber_id', barberId)
      .eq('is_available', true)
      .order('day_of_week')
    
    if (error) throw error
    return data || []
  } catch {
    return []
  }
}

// 4. BOOKINGS
export async function getBookingsByDate(date: string): Promise<Booking[]> {
  if (!isSupabaseConfigured()) {
    const filtered = localBookings.filter(b => b.booking_date === date)
    return filtered.map(b => ({
      ...b,
      barber: mapBarber(mockBarbers.find(bar => bar.id === b.barber_id)),
      service: mapService(mockServices.find(ser => ser.id === b.service_id))
    }))
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        barber:barbers(*),
        service:services(*)
      `)
      .eq('booking_date', date)
      .order('start_time')
    
    if (error) throw error
    return data || []
  } catch {
    return []
  }
}

export async function getBookingsByBarberAndDate(barberId: string, date: string): Promise<Booking[]> {
  if (!isSupabaseConfigured()) {
    return localBookings.filter(b => b.barber_id === barberId && b.booking_date === date && b.status !== 'cancelled')
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('barber_id', barberId)
      .eq('booking_date', date)
      .not('status', 'eq', 'cancelled')
    
    if (error) throw error
    return data || []
  } catch {
    return []
  }
}

export async function createBooking(bookingData: BookingFormData & { end_time: string; total_price: number }): Promise<Booking> {
  if (!isSupabaseConfigured()) {
    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      client_id: null,
      barber_id: bookingData.barber_id,
      service_id: bookingData.service_id,
      booking_date: bookingData.booking_date,
      start_time: bookingData.start_time,
      end_time: bookingData.end_time,
      total_price: bookingData.total_price,
      client_name: bookingData.client_name,
      client_phone: bookingData.client_phone,
      client_email: bookingData.client_email,
      notes: bookingData.notes || null,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    localBookings.push(newBooking)
    return newBooking
  }

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('bookings')
    .insert({
      service_id: bookingData.service_id,
      barber_id: bookingData.barber_id,
      booking_date: bookingData.booking_date,
      start_time: bookingData.start_time,
      end_time: bookingData.end_time,
      total_price: bookingData.total_price,
      client_name: bookingData.client_name,
      client_phone: bookingData.client_phone,
      client_email: bookingData.client_email,
      notes: bookingData.notes,
      status: 'pending'
    })
    .select()
    .single()
  
  if (error) throw error
  return data
}

export async function updateBookingStatus(bookingId: string, status: Booking['status']): Promise<void> {
  if (!isSupabaseConfigured()) {
    const booking = localBookings.find(b => b.id === bookingId)
    if (booking) {
      booking.status = status
      booking.updated_at = new Date().toISOString()
    }
    return
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('bookings')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', bookingId)
  
  if (error) throw error
}

// 5. WAITING LIST
export async function addToWaitingList(data: { client_name: string; client_phone: string; client_email: string; booking_date: string; barber_id: string; preferred_time: string }) {
  if (!isSupabaseConfigured()) {
    const entry = {
      id: `wait-${Date.now()}`,
      ...data,
      status: 'active',
      created_at: new Date().toISOString()
    }
    localWaitingList.push(entry)
    return entry
  }

  const supabase = await createClient()
  const { data: result, error } = await supabase
    .from('waiting_list')
    .insert(data)
    .select()
    .single()

  if (error) throw error
  return result
}

// 6. TESTIMONIALS
export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isSupabaseConfigured()) {
    return mockTestimonials.map((t, idx) => ({
      id: t.id,
      client_id: null,
      client_name: t.name,
      client_avatar: null,
      rating: t.rating,
      comment: t.text,
      service_type: t.service,
      is_verified: true,
      is_featured: true,
      created_at: new Date(t.date).toISOString()
    }))
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(10)
    
    if (error) throw error
    return data || []
  } catch {
    return mockTestimonials.map((t, idx) => ({
      id: t.id,
      client_id: null,
      client_name: t.name,
      client_avatar: null,
      rating: t.rating,
      comment: t.text,
      service_type: t.service,
      is_verified: true,
      is_featured: true,
      created_at: new Date(t.date).toISOString()
    }))
  }
}

// 7. MEMBERSHIPS
export async function getMemberships(): Promise<Membership[]> {
  if (!isSupabaseConfigured()) {
    return mockMemberships.map(m => ({
      id: m.id,
      name: m.name,
      slug: m.slug,
      price: m.price,
      benefits: m.features,
      discount_percentage: m.color === 'diamond' ? 30 : 15,
      priority_booking: true,
      free_services: m.color === 'diamond' ? ['Corte de Cabello Premium', 'Perfilado de Barba Imperial'] : ['Perfilado de Cejas Express'],
      is_active: true,
      created_at: new Date().toISOString()
    }))
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('memberships')
      .select('*')
      .eq('is_active', true)
      .order('price')
    
    if (error) throw error
    return data || []
  } catch {
    return mockMemberships.map(m => ({
      id: m.id,
      name: m.name,
      slug: m.slug,
      price: m.price,
      benefits: m.features,
      discount_percentage: m.color === 'diamond' ? 30 : 15,
      priority_booking: true,
      free_services: m.color === 'diamond' ? ['Corte de Cabello Premium', 'Perfilado de Barba Imperial'] : ['Perfilado de Cejas Express'],
      is_active: true,
      created_at: new Date().toISOString()
    }))
  }
}

// 8. GALLERY
export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (!isSupabaseConfigured()) {
    return mockGalleryItems.map(g => ({
      id: g.id,
      title: g.title,
      description: null,
      image_url: g.url,
      category: g.category,
      barber_id: null,
      likes_count: 42,
      is_featured: true,
      created_at: new Date().toISOString()
    }))
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('gallery_items')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  } catch {
    return mockGalleryItems.map(g => ({
      id: g.id,
      title: g.title,
      description: null,
      image_url: g.url,
      category: g.category,
      barber_id: null,
      likes_count: 42,
      is_featured: true,
      created_at: new Date().toISOString()
    }))
  }
}

// 9. ADMIN ANALYTICS
export async function getAdminStats() {
  if (!isSupabaseConfigured()) {
    const today = new Date().toISOString().split('T')[0]
    const todayBookings = localBookings.filter(b => b.booking_date === today)
    const completedBookings = localBookings.filter(b => b.status === 'completed' || b.status === 'confirmed')
    const revenue = completedBookings.reduce((sum, b) => sum + b.total_price, 0)

    return {
      todayBookings: todayBookings.length,
      todayRevenue: revenue,
      pendingBookings: localBookings.filter(b => b.status === 'pending').length,
      completedBookings: localBookings.filter(b => b.status === 'completed').length,
      totalBookings: localBookings.length,
      waitingListCount: localWaitingList.length
    }
  }

  try {
    const supabase = await createClient()
    const today = new Date().toISOString().split('T')[0]
    
    const { data: todayBookings } = await supabase
      .from('bookings')
      .select('*')
      .eq('booking_date', today)
    
    const { data: completedBookings } = await supabase
      .from('bookings')
      .select('total_price')
      .eq('booking_date', today)
      .eq('status', 'completed')
    
    const { data: totalBookingsCount } = await supabase
      .from('bookings')
      .select('id')

    const { data: waitListCount } = await supabase
      .from('waiting_list')
      .select('id')
      .eq('status', 'active')
    
    const todayRevenue = completedBookings?.reduce((sum, b) => sum + b.total_price, 0) || 0
    
    return {
      todayBookings: todayBookings?.length || 0,
      todayRevenue,
      pendingBookings: todayBookings?.filter(b => b.status === 'pending').length || 0,
      completedBookings: todayBookings?.filter(b => b.status === 'completed').length || 0,
      totalBookings: totalBookingsCount?.length || 0,
      waitingListCount: waitListCount?.length || 0
    }
  } catch {
    return {
      todayBookings: 2,
      todayRevenue: 35000,
      pendingBookings: 1,
      completedBookings: 1,
      totalBookings: 2,
      waitingListCount: 0
    }
  }
}
