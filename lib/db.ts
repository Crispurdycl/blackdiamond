import { createClient } from '@/lib/supabase/client'
import type { Barber, Service, Booking, Testimonial, Membership, GalleryItem, BarberSchedule, BookingFormData } from '@/lib/types'
import { barbers as mockBarbers, services as mockServices, testimonials as mockTestimonials, memberships as mockMemberships, galleryItems as mockGalleryItems } from './data'

const DEFAULT_TENANT_ID = process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID || '00000000-0000-0000-0000-000000000001'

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

// Convert database UTC timestamptz into local Santiago time string (HH:mm:ss)
function formatToTenantTime(timeValue: string | null | undefined): string {
  if (!timeValue) return '09:00'
  // If it's already HH:mm or HH:mm:ss format, just return it
  if (timeValue.includes(':') && !timeValue.includes('-') && !timeValue.includes('T')) {
    return timeValue
  }
  try {
    const date = new Date(timeValue)
    const timeString = date.toLocaleTimeString('en-US', {
      timeZone: 'America/Santiago',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
    return timeString
  } catch (e) {
    const match = timeValue.match(/T(\d{2}:\d{2}:\d{2})/)
    return match ? match[1] : timeValue
  }
}

// Type-mapping helpers
function mapBarber(b: any): Barber {
  return {
    id: b.id,
    name: b.name,
    role: b.specialty || b.role,
    specialties: b.specialties || [b.specialty || 'Barbero'],
    experience_years: b.experience ?? b.experience_years ?? 5,
    rating: Number(b.rating) || 4.8,
    reviews_count: b.review_count ?? b.reviewCount ?? 0,
    avatar_url: b.avatar_url ?? b.image ?? null,
    instagram: b.instagram || null,
    bio: b.bio || null,
    is_active: b.is_active ?? true,
    created_at: b.created_at || new Date().toISOString(),
    updated_at: b.updated_at || new Date().toISOString(),
  }
}

function mapService(s: any): Service {
  return {
    id: s.id,
    name: s.name,
    description: s.description || null,
    price: s.price,
    duration: s.duration || s.duration_minutes || 30,
    category: s.category || 'haircut',
    is_popular: s.is_popular || s.popular || false,
    is_new: s.is_new || false,
    icon: s.icon || null,
    is_active: s.is_active ?? true,
    created_at: s.created_at || new Date().toISOString(),
    updated_at: s.updated_at || new Date().toISOString(),
  }
}

function mapBooking(b: any): Booking {
  const start_time = formatToTenantTime(b.start_time)
  const end_time = formatToTenantTime(b.end_time)

  return {
    id: b.id,
    client_id: b.customer_id,
    barber_id: b.barber_id,
    service_id: b.service_id,
    booking_date: b.booking_date,
    start_time,
    end_time,
    status: b.status,
    total_price: b.total_price,
    notes: b.notes || null,
    client_name: b.customer?.name || b.client_name || null,
    client_phone: b.customer?.phone || b.client_phone || null,
    client_email: b.customer?.email || b.client_email || null,
    created_at: b.created_at || new Date().toISOString(),
    updated_at: b.updated_at || new Date().toISOString(),
    barber: b.barber ? mapBarber(b.barber) : undefined,
    service: b.service ? mapService(b.service) : undefined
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
      .eq('tenant_id', DEFAULT_TENANT_ID)
      .eq('is_active', true)
      .order('rating', { ascending: false })
    
    if (error) throw error
    return (data || []).map(mapBarber)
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
      .eq('tenant_id', DEFAULT_TENANT_ID)
      .eq('id', id)
      .single()
    
    if (error) return null
    return mapBarber(data)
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
      .eq('tenant_id', DEFAULT_TENANT_ID)
      .eq('is_active', true)
      .order('is_popular', { ascending: false })
    
    if (error) throw error
    return (data || []).map(mapService)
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
      .eq('tenant_id', DEFAULT_TENANT_ID)
      .eq('id', id)
      .single()
    
    if (error) return null
    return mapService(data)
  } catch {
    const s = mockServices.find(x => x.id === id)
    return s ? mapService(s) : null
  }
}

// 3. BARBER SCHEDULES
export async function getBarberSchedules(barberId: string): Promise<BarberSchedule[]> {
  if (!isSupabaseConfigured()) {
    const barber = mockBarbers.find(b => b.id === barberId)
    if (!barber || !barber.availability) return []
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
      .eq('tenant_id', DEFAULT_TENANT_ID)
      .eq('barber_id', barberId)
      .order('day_of_week')
    
    if (error) throw error
    return (data || []).map(row => ({
      id: row.id,
      barber_id: row.barber_id,
      day_of_week: row.day_of_week,
      start_time: row.start_time,
      end_time: row.end_time,
      is_available: true,
      created_at: row.created_at || new Date().toISOString()
    }))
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
        customer:customers(*),
        barber:barbers(*),
        service:services(*)
      `)
      .eq('tenant_id', DEFAULT_TENANT_ID)
      .eq('booking_date', date)
      .order('start_time')
    
    if (error) throw error
    return (data || []).map(mapBooking)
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
      .select(`
        *,
        customer:customers(*),
        barber:barbers(*),
        service:services(*)
      `)
      .eq('tenant_id', DEFAULT_TENANT_ID)
      .eq('barber_id', barberId)
      .eq('booking_date', date)
      .not('status', 'eq', 'cancelled')
    
    if (error) throw error
    return (data || []).map(mapBooking)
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
  
  // 1. Customer Upsert Loop
  let customerId = null
  if (bookingData.client_email || bookingData.client_phone) {
    let query = supabase
      .from('customers')
      .select('id, is_blocked')
      .eq('tenant_id', DEFAULT_TENANT_ID)
    
    if (bookingData.client_email && bookingData.client_phone) {
      query = query.or(`email.eq.${bookingData.client_email},phone.eq.${bookingData.client_phone}`)
    } else if (bookingData.client_email) {
      query = query.eq('email', bookingData.client_email)
    } else {
      query = query.eq('phone', bookingData.client_phone)
    }
    
    const { data: customerData } = await query.limit(1)
    if (customerData && customerData.length > 0) {
      if (customerData[0].is_blocked) {
        throw new Error("Tu cuenta está temporalmente inhabilitada para reservas online. Por favor contáctanos vía WhatsApp para agendar.")
      }
      customerId = customerData[0].id
    }
  }

  if (!customerId) {
    const { data: newCustomer, error: insertCustomerError } = await supabase
      .from('customers')
      .insert({
        tenant_id: DEFAULT_TENANT_ID,
        name: bookingData.client_name,
        email: bookingData.client_email || null,
        phone: bookingData.client_phone || null
      })
      .select('id')
      .single()
    
    if (insertCustomerError) throw insertCustomerError
    customerId = newCustomer.id
  }

  // 2. Format local time to Santiago timezone string for PostgreSQL timestamptz
  const start_time = `${bookingData.booking_date} ${bookingData.start_time}:00 America/Santiago`
  const end_time = `${bookingData.booking_date} ${bookingData.end_time}:00 America/Santiago`

  const { data, error } = await supabase
    .from('bookings')
    .insert({
      tenant_id: DEFAULT_TENANT_ID,
      customer_id: customerId,
      barber_id: bookingData.barber_id,
      service_id: bookingData.service_id,
      booking_date: bookingData.booking_date,
      start_time,
      end_time,
      total_price: bookingData.total_price,
      status: 'pending',
      notes: bookingData.notes || null
    })
    .select(`
      *,
      customer:customers(*),
      barber:barbers(*),
      service:services(*)
    `)
    .single()
  
  if (error) throw error
  return mapBooking(data)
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
    .eq('tenant_id', DEFAULT_TENANT_ID)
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
    .insert({
      tenant_id: DEFAULT_TENANT_ID,
      client_name: data.client_name,
      client_phone: data.client_phone,
      client_email: data.client_email,
      booking_date: data.booking_date,
      barber_id: data.barber_id,
      preferred_time: data.preferred_time,
      status: 'active'
    })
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
      client_name: t.name || '',
      client_avatar: null,
      rating: t.rating,
      comment: t.text || '',
      service_type: t.service || null,
      is_verified: true,
      is_featured: true,
      created_at: new Date(t.date || '').toISOString()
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
      client_name: t.name || '',
      client_avatar: null,
      rating: t.rating,
      comment: t.text || '',
      service_type: t.service || null,
      is_verified: true,
      is_featured: true,
      created_at: new Date(t.date || '').toISOString()
    }))
  }
}

// 7. MEMBERSHIPS
export async function getMemberships(): Promise<Membership[]> {
  if (!isSupabaseConfigured()) {
    return mockMemberships.map(m => ({
      id: m.id,
      name: m.name,
      slug: m.slug || '',
      price: m.price,
      benefits: m.features || [],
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
      slug: m.slug || '',
      price: m.price,
      benefits: m.features || [],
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
      image_url: g.url || '',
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
      image_url: g.url || '',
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
    
    // Fetch today's bookings for this tenant
    const { data: todayBookings } = await supabase
      .from('bookings')
      .select('*')
      .eq('tenant_id', DEFAULT_TENANT_ID)
      .eq('booking_date', today)
    
    // Fetch total bookings count
    const { data: totalBookingsCount } = await supabase
      .from('bookings')
      .select('id')
      .eq('tenant_id', DEFAULT_TENANT_ID)

    // Fetch active waiting list count
    const { data: waitListCount } = await supabase
      .from('waiting_list')
      .select('id')
      .eq('tenant_id', DEFAULT_TENANT_ID)
      .eq('status', 'active')
    
    // Compute revenue from completed and confirmed bookings
    const todayRevenue = todayBookings
      ?.filter(b => b.status === 'completed' || b.status === 'confirmed')
      ?.reduce((sum, b) => sum + b.total_price, 0) || 0
    
    const pendingBookings = todayBookings?.filter(b => b.status === 'pending').length || 0
    const completedBookings = todayBookings?.filter(b => b.status === 'completed').length || 0

    return {
      todayBookings: todayBookings?.length || 0,
      todayRevenue,
      pendingBookings,
      completedBookings,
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
