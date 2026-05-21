'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Diamond, 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Scissors, 
  BarChart3, 
  Settings, 
  Bell,
  Search,
  Menu,
  X,
  TrendingUp,
  Clock,
  DollarSign,
  Loader2,
  CheckCircle,
  XCircle,
  HelpCircle,
  Database
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { getAdminStats, getBookingsByDate, updateBookingStatus } from '@/lib/db'
import type { Booking } from '@/lib/types'

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin', active: true },
  { icon: Calendar, label: 'Reservas', href: '/admin' },
  { icon: Users, label: 'Clientes', href: '/admin' },
  { icon: Scissors, label: 'Barberos', href: '/admin' },
  { icon: BarChart3, label: 'Reportes', href: '/admin' },
  { icon: Settings, label: 'Configuración', href: '/admin' },
]

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
  }).format(price)
}

const peakHours = [
  { hour: '09:00', bookings: 2 },
  { hour: '10:00', bookings: 4 },
  { hour: '11:00', bookings: 7 },
  { hour: '12:00', bookings: 5 },
  { hour: '14:00', bookings: 6 },
  { hour: '15:00', bookings: 8 },
  { hour: '16:00', bookings: 9 },
  { hour: '17:00', bookings: 5 },
  { hour: '18:00', bookings: 3 },
]

const maxBookings = Math.max(...peakHours.map(h => h.bookings))

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  
  // Dynamic stats
  const [statsData, setStatsData] = useState({
    todayBookings: 0,
    todayRevenue: 0,
    pendingBookings: 0,
    completedBookings: 0,
    totalBookings: 0,
    waitingListCount: 0
  })

  // Bookings list
  const [bookingsList, setBookingsList] = useState<Booking[]>([])
  
  // Env connection indicator
  const [isSupabaseLive, setIsSupabaseLive] = useState(false)

  async function loadDashboardData() {
    setIsLoading(true)
    try {
      // Check if Supabase keys exist
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      setIsSupabaseLive(!!(url && key))

      const stats = await getAdminStats()
      const todayStr = new Date().toISOString().split('T')[0]
      const todayBookings = await getBookingsByDate(todayStr)
      
      setStatsData(stats)
      setBookingsList(todayBookings)
    } catch (err) {
      console.error("Error loading dashboard metrics:", err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadDashboardData()
  }, [])

  const handleUpdateStatus = async (id: string, newStatus: Booking['status']) => {
    try {
      await updateBookingStatus(id, newStatus)
      // Reload stats and bookings list
      const stats = await getAdminStats()
      const todayStr = new Date().toISOString().split('T')[0]
      const todayBookings = await getBookingsByDate(todayStr)
      setStatsData(stats)
      setBookingsList(todayBookings)
    } catch (err) {
      console.error("Error updating booking status:", err)
    }
  }

  return (
    <div className="flex h-screen bg-black text-foreground noise-overlay">
      {/* Sidebar */}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 lg:static',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex flex-col h-full bg-card/65 backdrop-blur-md">
          {/* Logo */}
          <div className="flex items-center gap-2 p-6 border-b border-border">
            <Diamond className="w-8 h-8 text-gold fill-gold/20" />
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-wider text-white">BLACK DIAMOND</span>
              <span className="text-[10px] tracking-[0.2em] text-gold uppercase font-bold">Admin Panel</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {sidebarItems.map((item, idx) => (
              <button
                key={idx}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors w-full text-left',
                  item.active
                    ? 'bg-gold/10 text-gold border border-gold/25'
                    : 'text-muted-foreground hover:text-white hover:bg-white/5'
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mode Indicator */}
          <div className="p-4 mx-4 mb-4 rounded-xl bg-white/[0.02] border border-border/80 text-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Database Mode:</span>
              <span className={cn(
                'px-2 py-0.5 rounded font-extrabold uppercase text-[9px]',
                isSupabaseLive ? 'bg-cyan-500/10 text-cyan-400' : 'bg-gold/10 text-gold'
              )}>
                {isSupabaseLive ? 'Live' : 'Mock'}
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              {isSupabaseLive 
                ? 'Conectado a la base de datos Supabase en vivo.' 
                : 'Corriendo en modo fallback local con simulación en memoria.'}
            </p>
          </div>

          {/* Back to Site */}
          <div className="p-4 border-t border-border">
            <Link href="/" className="block">
              <Button variant="outline" className="w-full border-border hover:border-gold/30 hover:bg-gold/5 hover:text-gold transition-all">
                Volver al Sitio
              </Button>
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-background">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-border bg-card/45 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-card"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar cliente o reserva..." 
                className="pl-10 w-64 bg-card border-border text-xs"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-card">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-gold rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center">
              <span className="text-xs font-bold text-gold">AD</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6 bg-black/40">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Loader2 className="w-8 h-8 text-gold animate-spin mb-3" />
              <span className="text-sm text-muted-foreground">Actualizando métricas...</span>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Page Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                <div>
                  <h1 className="text-3xl font-bold font-serif mb-1 text-white">Panel de Control</h1>
                  <p className="text-sm text-muted-foreground">Resumen de operaciones en tiempo real - Black Diamond</p>
                </div>
                <Button 
                  onClick={loadDashboardData}
                  className="bg-gold/10 hover:bg-gold text-gold hover:text-black border border-gold/35"
                >
                  Sincronizar Datos
                </Button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {/* 1. Reservas Hoy */}
                <div className="p-5 rounded-2xl border border-border/80 bg-card/45 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center border border-gold/20">
                      <Calendar className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-xs text-green-500 font-bold flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" /> +15%
                    </span>
                  </div>
                  <p className="text-3xl font-extrabold mb-1 text-white">{statsData.todayBookings}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Reservas Hoy</p>
                </div>

                {/* 2. Ingresos Hoy */}
                <div className="p-5 rounded-2xl border border-border/80 bg-card/45 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center border border-gold/20">
                      <DollarSign className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-xs text-green-500 font-bold flex items-center gap-0.5">
                      <TrendingUp className="w-3 h-3" /> +8%
                    </span>
                  </div>
                  <p className="text-3xl font-extrabold mb-1 text-white">{formatPrice(statsData.todayRevenue)}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Caja Estimada</p>
                </div>

                {/* 3. Lista de Espera */}
                <div className="p-5 rounded-2xl border border-border/80 bg-card/45 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center border border-gold/20">
                      <Users className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-[10px] text-muted-foreground font-semibold">Citas Totales: {statsData.totalBookings}</span>
                  </div>
                  <p className="text-3xl font-extrabold mb-1 text-white">{statsData.waitingListCount}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Lista de Espera Activa</p>
                </div>

                {/* 4. Citas Pendientes */}
                <div className="p-5 rounded-2xl border border-border/80 bg-card/45 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center border border-gold/20">
                      <Clock className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-[10px] text-muted-foreground font-semibold">Completadas: {statsData.completedBookings}</span>
                  </div>
                  <p className="text-3xl font-extrabold mb-1 text-white">{statsData.pendingBookings}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Citas Pendientes</p>
                </div>
              </div>

              {/* Main Content Grid */}
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Recent Bookings Table */}
                <div className="lg:col-span-2">
                  <div className="rounded-2xl border border-border/80 bg-card/45 backdrop-blur-md p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-bold font-serif text-white">Agenda del Día</h2>
                      <span className="text-xs text-muted-foreground">Total: {bookingsList.length} citas hoy</span>
                    </div>

                    {bookingsList.length === 0 ? (
                      <div className="text-center py-12 border border-dashed border-border rounded-xl">
                        <Calendar className="w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-50" />
                        <p className="text-sm text-muted-foreground">No hay reservas registradas para hoy.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {bookingsList.map((booking) => (
                          <div 
                            key={booking.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-white/[0.01] border border-border/80 gap-4"
                          >
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center border border-gold/30 shrink-0">
                                <span className="text-sm font-bold text-gold">
                                  {booking.client_name?.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div>
                                <p className="font-semibold text-white">{booking.client_name}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  {booking.service?.name || 'Servicio'} con <span className="text-gold">{booking.barber?.name || 'Barbero'}</span>
                                </p>
                                <p className="text-xxs text-muted-foreground mt-1">
                                  Tel: {booking.client_phone} | Email: {booking.client_email}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-4">
                              <span className="text-sm font-semibold tracking-wider text-muted-foreground">{booking.start_time.substring(0, 5)}</span>
                              
                              <div className="flex items-center gap-2">
                                {/* Display Status Badge */}
                                <span className={cn(
                                  'px-2.5 py-1 rounded-full text-xxs font-bold uppercase tracking-wider border',
                                  booking.status === 'confirmed' && 'bg-green-500/10 text-green-400 border-green-500/20',
                                  booking.status === 'completed' && 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
                                  booking.status === 'pending' && 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
                                  booking.status === 'cancelled' && 'bg-red-500/10 text-red-400 border-red-500/20'
                                )}>
                                  {booking.status === 'confirmed' ? 'Confirmada' :
                                   booking.status === 'completed' ? 'Completada' :
                                   booking.status === 'pending' ? 'Pendiente' : 'Cancelada'}
                                </span>

                                {/* Quick actions */}
                                {booking.status === 'pending' && (
                                  <div className="flex items-center gap-1">
                                    <button 
                                      onClick={() => handleUpdateStatus(booking.id, 'confirmed')}
                                      className="p-1 rounded bg-green-500/20 hover:bg-green-500 text-green-400 hover:text-black transition-colors"
                                      title="Confirmar Cita"
                                    >
                                      <CheckCircle className="w-3.5 h-3.5" />
                                    </button>
                                    <button 
                                      onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
                                      className="p-1 rounded bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-black transition-colors"
                                      title="Cancelar Cita"
                                    >
                                      <XCircle className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                                {booking.status === 'confirmed' && (
                                  <button 
                                    onClick={() => handleUpdateStatus(booking.id, 'completed')}
                                    className="p-1 rounded bg-cyan-500/20 hover:bg-cyan-500 text-cyan-400 hover:text-black transition-colors"
                                    title="Marcar como Completada"
                                  >
                                    <CheckCircle className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Peak Hours Column */}
                <div className="rounded-2xl border border-border/80 bg-card/45 backdrop-blur-md p-6">
                  <h2 className="text-lg font-bold font-serif mb-6 text-white">Horas Pico Estacionales</h2>
                  <div className="space-y-4">
                    {peakHours.map((hour) => (
                      <div key={hour.hour} className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground font-semibold w-12">{hour.hour}</span>
                        <div className="flex-1 h-5 bg-black/30 border border-border/50 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-gold/50 to-gold rounded-full transition-all duration-500"
                            style={{ width: `${(hour.bookings / maxBookings) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-white w-6 text-right">{hour.bookings}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  )
}
