'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, isBefore, startOfDay } from 'date-fns'
import { es } from 'date-fns/locale'
import { Calendar } from '@/components/ui/calendar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Check, ChevronLeft, ChevronRight, Clock, User, Mail, Phone, Scissors, CalendarDays, Loader2, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getBarbers, getServices, getBookingsByBarberAndDate, createBooking, addToWaitingList } from '@/lib/db'
import type { Barber, Service } from '@/lib/types'
import { businessInfo } from '@/lib/data'

type BookingStep = 'service' | 'barber' | 'datetime' | 'details' | 'confirmation' | 'waitlist'

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
  }).format(price)
}

interface BookingSectionProps {
  preselectedServiceId?: string | null
  preselectedBarberId?: string | null
  onClearPreselections?: () => void
}

export function BookingSection({ preselectedServiceId, preselectedBarberId, onClearPreselections }: BookingSectionProps) {
  const [step, setStep] = useState<BookingStep>('service')
  
  // Database state
  const [barbersList, setBarbersList] = useState<Barber[]>([])
  const [servicesList, setServicesList] = useState<Service[]>([])
  const [isLoadingData, setIsLoadingData] = useState(true)

  // Selection states
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [selectedBarber, setSelectedBarber] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [availableSlots, setAvailableSlots] = useState<string[]>([])
  const [isLoadingSlots, setIsLoadingSlots] = useState(false)

  // Client Details
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [isWaitlisted, setIsWaitlisted] = useState(false)

  // Fetch initial data
  useEffect(() => {
    async function loadData() {
      setIsLoadingData(true)
      try {
        const [b, s] = await Promise.all([getBarbers(), getServices()])
        setBarbersList(b)
        setServicesList(s)
      } catch (err) {
        console.error("Error loading booking options:", err)
      } finally {
        setIsLoadingData(false)
      }
    }
    loadData()
  }, [])

  // Listen to AI recommendations
  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedService(preselectedServiceId)
      setStep('barber')
    }
    if (preselectedBarberId) {
      setSelectedBarber(preselectedBarberId)
      if (preselectedServiceId) {
        setStep('datetime')
      }
    }
  }, [preselectedServiceId, preselectedBarberId])

  // Load real-time available time slots when barber or date changes
  useEffect(() => {
    async function fetchSlots() {
      if (!selectedBarber || !selectedDate) {
        setAvailableSlots([])
        return
      }

      setIsLoadingSlots(true)
      try {
        const dateStr = format(selectedDate, 'yyyy-MM-dd')
        
        // 1. Get barber details to find standard slots for this day of week
        const currentBarber = barbersList.find(b => b.id === selectedBarber)
        if (!currentBarber) return

        const dayOfWeek = selectedDate.getDay()
        
        // Find general schedule (mock availability has this structured, Supabase maps similarly)
        // Check for general schedule slots
        // Default standard slots if unavailable
        let defaultSlots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']
        if (dayOfWeek === 6) { // Saturday
          defaultSlots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00']
        }

        // 2. Fetch already booked slots for this barber and date
        const booked = await getBookingsByBarberAndDate(selectedBarber, dateStr)
        const bookedTimes = booked.map(b => b.start_time.substring(0, 5)) // e.g. "10:00:00" -> "10:00"

        // 3. Filter out booked slots
        const activeSlots = defaultSlots.filter(time => !bookedTimes.includes(time))
        setAvailableSlots(activeSlots)
      } catch (err) {
        console.error("Error loading time slots:", err)
      } finally {
        setIsLoadingSlots(false)
      }
    }

    fetchSlots()
  }, [selectedBarber, selectedDate, barbersList])

  const steps: { key: BookingStep; label: string; icon: React.ReactNode }[] = [
    { key: 'service', label: 'Servicio', icon: <Scissors className="w-4 h-4" /> },
    { key: 'barber', label: 'Barbero', icon: <User className="w-4 h-4" /> },
    { key: 'datetime', label: 'Fecha y Hora', icon: <CalendarDays className="w-4 h-4" /> },
    { key: 'details', label: 'Tus Datos', icon: <Mail className="w-4 h-4" /> },
    { key: 'confirmation', label: 'Confirmación', icon: <Check className="w-4 h-4" /> },
  ]

  const currentStepIndex = steps.findIndex(s => s.key === step)

  const handleNext = () => {
    const stepOrder: BookingStep[] = ['service', 'barber', 'datetime', 'details', 'confirmation']
    const currentIndex = stepOrder.indexOf(step)
    if (currentIndex < stepOrder.length - 1) {
      setStep(stepOrder[currentIndex + 1])
    }
  }

  const handleBack = () => {
    if (step === 'waitlist') {
      setStep('datetime')
      return
    }
    const stepOrder: BookingStep[] = ['service', 'barber', 'datetime', 'details', 'confirmation']
    const currentIndex = stepOrder.indexOf(step)
    if (currentIndex > 0) {
      setStep(stepOrder[currentIndex - 1])
    }
  }

  const handleBookNow = async () => {
    if (!selectedService || !selectedBarber || !selectedDate || !selectedTime) return
    setIsSubmitting(true)

    try {
      const selectedServiceData = servicesList.find(s => s.id === selectedService)
      if (!selectedServiceData) return

      const dateStr = format(selectedDate, 'yyyy-MM-dd')
      
      // Calculate end time based on service duration
      const [hours, minutes] = selectedTime.split(':').map(Number)
      const totalMinutes = hours * 60 + minutes + (selectedServiceData.duration || 30)
      const endHours = Math.floor(totalMinutes / 60).toString().padStart(2, '0')
      const endMinutes = (totalMinutes % 60).toString().padStart(2, '0')
      const endTimeStr = `${endHours}:${endMinutes}`

      await createBooking({
        service_id: selectedService,
        barber_id: selectedBarber,
        booking_date: dateStr,
        start_time: selectedTime,
        end_time: endTimeStr,
        total_price: selectedServiceData.price,
        client_name: formData.name,
        client_phone: formData.phone,
        client_email: formData.email,
        notes: formData.notes
      })

      setIsComplete(true)
      if (onClearPreselections) onClearPreselections()
      setStep('confirmation')
    } catch (err) {
      console.error("Booking error:", err)
      alert("Hubo un error al procesar tu cita. Inténtalo nuevamente.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleJoinWaitlist = async () => {
    if (!selectedDate || !selectedBarber) return
    setIsSubmitting(true)

    try {
      const dateStr = format(selectedDate, 'yyyy-MM-dd')
      await addToWaitingList({
        client_name: formData.name,
        client_phone: formData.phone,
        client_email: formData.email,
        booking_date: dateStr,
        barber_id: selectedBarber,
        preferred_time: 'Cualquier horario'
      })

      setIsWaitlisted(true)
      if (onClearPreselections) onClearPreselections()
      setStep('confirmation')
    } catch (err) {
      console.error("Waitlist error:", err)
      alert("Hubo un problema al unirte a la lista de espera.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const canProceed = () => {
    switch (step) {
      case 'service':
        return selectedService !== null
      case 'barber':
        return selectedBarber !== null
      case 'datetime':
        return selectedDate !== undefined && selectedTime !== null
      case 'details':
        return formData.name !== '' && formData.email !== '' && formData.phone !== ''
      default:
        return true
    }
  }

  const selectedServiceData = servicesList.find(s => s.id === selectedService)
  const selectedBarberData = barbersList.find(b => b.id === selectedBarber)

  if (isLoadingData) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center">
        <Loader2 className="w-10 h-10 text-gold animate-spin mb-4" />
        <p className="text-muted-foreground font-semibold">Cargando salón...</p>
      </div>
    )
  }

  return (
    <section id="booking" className="relative py-24 md:py-32 overflow-hidden bg-black/40">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Reserva Online</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-serif">
            Agenda tu <span className="text-gold-gradient">Experiencia</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base">
            Reserva en tiempo real en menos de 2 minutos. Selecciona tu servicio de alta gama, tu barbero preferido de Osorno y el horario que más te acomode.
          </p>
        </div>

        {/* Booking Card */}
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl border border-border/80 bg-card/45 backdrop-blur-xl overflow-hidden glow-gold/5">
            {/* Progress Steps (Hide if waitlist or confirmation) */}
            {step !== 'confirmation' && step !== 'waitlist' && (
              <div className="border-b border-border/60 p-6 bg-black/10">
                <div className="flex items-center justify-between">
                  {steps.map((s, index) => (
                    <div key={s.key} className="flex items-center">
                      <button
                        onClick={() => {
                          const order: BookingStep[] = ['service', 'barber', 'datetime', 'details']
                          const idx = order.indexOf(s.key as BookingStep)
                          if (idx !== -1 && idx < currentStepIndex) {
                            setStep(s.key as BookingStep)
                          }
                        }}
                        disabled={index >= currentStepIndex}
                        className={cn(
                          'flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300',
                          index < currentStepIndex
                            ? 'bg-gold border-gold text-black hover:bg-gold-light'
                            : index === currentStepIndex
                            ? 'border-gold text-gold glow-gold/20'
                            : 'border-border/60 text-muted-foreground cursor-not-allowed'
                        )}
                      >
                        {index < currentStepIndex ? <Check className="w-4 h-4" /> : s.icon}
                      </button>
                      <span
                        className={cn(
                          'ml-2 text-xs font-semibold uppercase tracking-wider hidden md:block transition-colors',
                          index <= currentStepIndex ? 'text-foreground' : 'text-muted-foreground'
                        )}
                      >
                        {s.label}
                      </span>
                      {index < steps.length - 1 && (
                        <div
                          className={cn(
                            'w-6 md:w-14 h-px mx-2 md:mx-4 transition-colors',
                            index < currentStepIndex ? 'bg-gold' : 'bg-border/60'
                          )}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step Content */}
            <div className="p-6 md:p-8 min-h-[420px]">
              <AnimatePresence mode="wait">
                {/* Service Selection */}
                {step === 'service' && (
                  <motion.div
                    key="service"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-bold font-serif mb-6 flex items-center gap-2">
                      <Scissors className="w-5 h-5 text-gold" /> Selecciona tu servicio
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {servicesList.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => setSelectedService(service.id)}
                          className={cn(
                            'p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden',
                            selectedService === service.id
                              ? 'border-gold bg-gold/15 glow-gold/5'
                              : 'border-border/60 hover:border-gold/40 hover:bg-white/5'
                          )}
                        >
                          {service.is_popular && (
                            <span className="absolute top-0 right-0 bg-gold text-black text-[9px] font-extrabold uppercase px-2 py-0.5 tracking-wider rounded-bl-lg">
                              Popular
                            </span>
                          )}
                          <div className="flex justify-between items-start mb-2 pr-6">
                            <h4 className="font-bold text-foreground text-base">{service.name}</h4>
                            <span className="text-gold font-extrabold">{formatPrice(service.price)}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mb-4 line-clamp-2 leading-relaxed">{service.description}</p>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3.5 h-3.5 text-gold" />
                            <span>{service.duration} min</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Barber Selection */}
                {step === 'barber' && (
                  <motion.div
                    key="barber"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl font-bold font-serif mb-6 flex items-center gap-2">
                      <User className="w-5 h-5 text-gold" /> Elige tu barbero especialista
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {barbersList.map((barber) => (
                        <button
                          key={barber.id}
                          onClick={() => setSelectedBarber(barber.id)}
                          className={cn(
                            'p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group',
                            selectedBarber === barber.id
                              ? 'border-gold bg-gold/15 glow-gold/5'
                              : 'border-border/60 hover:border-gold/40 hover:bg-white/5'
                          )}
                        >
                          <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-white/5 border border-border flex items-center justify-center shrink-0">
                              {barber.avatar_url ? (
                                <img src={barber.avatar_url} alt={barber.name} className="w-full h-full object-cover" />
                              ) : (
                                <User className="w-6 h-6 text-muted-foreground" />
                              )}
                            </div>
                            <div>
                              <h4 className="font-bold text-foreground group-hover:text-gold transition-colors">{barber.name}</h4>
                              <p className="text-xs text-gold/80 font-medium">{barber.role}</p>
                            </div>
                          </div>
                          <p className="text-xxs text-muted-foreground line-clamp-2 leading-relaxed mb-3">{barber.bio}</p>
                          <div className="flex items-center justify-between text-xxs font-medium text-muted-foreground border-t border-border/40 pt-2.5">
                            <span className="text-gold font-bold">★ {barber.rating} <span className="text-muted-foreground">({barber.reviews_count})</span></span>
                            <span className="text-gold/90">{barber.instagram}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Date & Time Selection */}
                {step === 'datetime' && (
                  <motion.div
                    key="datetime"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-bold font-serif mb-6 flex items-center gap-2">
                      <CalendarDays className="w-5 h-5 text-gold" /> Selecciona fecha y hora
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Calendar */}
                      <div className="flex justify-center border border-border/60 p-4 rounded-2xl bg-black/10">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => isBefore(date, startOfDay(new Date())) || date.getDay() === 0}
                          locale={es}
                          className="rounded-xl"
                        />
                      </div>

                      {/* Time Slots */}
                      <div className="flex flex-col">
                        <h4 className="text-sm font-semibold mb-4 text-gold tracking-wide">
                          {selectedDate 
                            ? `Horarios disponibles para ${format(selectedDate, "d 'de' MMMM", { locale: es })}`
                            : 'Selecciona una fecha en el calendario'
                          }
                        </h4>
                        
                        {isLoadingSlots ? (
                          <div className="flex flex-col items-center justify-center py-12 flex-1">
                            <Loader2 className="w-6 h-6 text-gold animate-spin mb-2" />
                            <span className="text-xs text-muted-foreground">Buscando disponibilidad...</span>
                          </div>
                        ) : selectedDate ? (
                          availableSlots.length > 0 ? (
                            <div className="grid grid-cols-3 gap-2 max-h-[220px] overflow-y-auto pr-1">
                              {availableSlots.map((time) => (
                                <button
                                  key={time}
                                  onClick={() => setSelectedTime(time)}
                                  className={cn(
                                    'py-3.5 rounded-xl border text-sm font-semibold tracking-wider transition-all duration-300',
                                    selectedTime === time
                                      ? 'border-gold bg-gold text-black glow-gold/15'
                                      : 'border-border/60 hover:border-gold/45 hover:bg-white/5 text-muted-foreground hover:text-white'
                                  )}
                                >
                                  {time}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center p-6 border border-dashed border-border/80 rounded-2xl text-center bg-white/[0.01]">
                              <p className="text-sm text-muted-foreground font-semibold mb-3">
                                No quedan horarios disponibles para este día.
                              </p>
                              <Button
                                onClick={() => setStep('waitlist')}
                                className="bg-gold hover:bg-gold-light text-black font-bold text-xs px-5"
                              >
                                Unirse a la Lista de Espera
                              </Button>
                            </div>
                          )
                        ) : (
                          <div className="flex items-center justify-center border border-dashed border-border/60 rounded-2xl p-12 text-center text-xs text-muted-foreground flex-1">
                            Elige una fecha para ver disponibilidad en tiempo real
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Details Form */}
                {step === 'details' && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-bold font-serif mb-6 flex items-center gap-2">
                      <Mail className="w-5 h-5 text-gold" /> Completa tu información
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Nombre completo</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="name"
                              placeholder="Juan Pérez"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              className="pl-10 bg-black/10 border-border/85 h-12 rounded-xl focus:border-gold"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Correo Electrónico</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="email"
                              type="email"
                              placeholder="juan@correo.cl"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="pl-10 bg-black/10 border-border/85 h-12 rounded-xl focus:border-gold"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Teléfono Móvil</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="+56 9 1234 5678"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="pl-10 bg-black/10 border-border/85 h-12 rounded-xl focus:border-gold"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="notes" className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Notas especiales (opcional)</Label>
                          <Input
                            id="notes"
                            placeholder="Ej: Degradado con navaja, toalla extra caliente..."
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            className="bg-black/10 border-border/85 h-12 rounded-xl focus:border-gold"
                          />
                        </div>
                      </div>

                      {/* Booking Summary Column */}
                      <div className="p-6 rounded-2xl bg-white/[0.01] border border-border/60 self-start">
                        <h4 className="font-bold text-gold uppercase tracking-wider text-xs mb-4">Resumen de tu cita</h4>
                        <div className="space-y-3.5 text-sm">
                          <div className="flex justify-between border-b border-border/30 pb-2">
                            <span className="text-muted-foreground text-xs">Servicio:</span>
                            <span className="font-semibold text-right">{selectedServiceData?.name}</span>
                          </div>
                          <div className="flex justify-between border-b border-border/30 pb-2">
                            <span className="text-muted-foreground text-xs">Barbero:</span>
                            <span className="font-semibold">{selectedBarberData?.name}</span>
                          </div>
                          <div className="flex justify-between border-b border-border/30 pb-2">
                            <span className="text-muted-foreground text-xs">Fecha:</span>
                            <span className="font-semibold">{selectedDate && format(selectedDate, "d 'de' MMMM, yyyy", { locale: es })}</span>
                          </div>
                          <div className="flex justify-between border-b border-border/30 pb-2">
                            <span className="text-muted-foreground text-xs">Hora:</span>
                            <span className="font-semibold text-gold tracking-wide">{selectedTime}</span>
                          </div>
                          <div className="flex justify-between pt-2">
                            <span className="text-muted-foreground font-bold text-xs uppercase self-end">Total a pagar:</span>
                            <span className="font-extrabold text-xl text-gold-gradient">{selectedServiceData && formatPrice(selectedServiceData.price)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Waitlist Step */}
                {step === 'waitlist' && (
                  <motion.div
                    key="waitlist"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 max-w-lg mx-auto"
                  >
                    <div className="text-center mb-6">
                      <Sparkles className="w-10 h-10 text-gold mx-auto mb-3 animate-pulse-glow" />
                      <h3 className="text-xl font-bold font-serif">Inscripción en Lista de Espera</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Si algún cliente cancela su cita el {selectedDate && format(selectedDate, "d 'de' MMMM", { locale: es })}, te contactaremos de inmediato.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <Label htmlFor="wait-name" className="text-xs font-semibold">Nombre</Label>
                        <Input
                          id="wait-name"
                          placeholder="Tu nombre"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="bg-black/10 border-border/80 h-11 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="wait-email" className="text-xs font-semibold">Email</Label>
                        <Input
                          id="wait-email"
                          type="email"
                          placeholder="tu@correo.cl"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="bg-black/10 border-border/80 h-11 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="wait-phone" className="text-xs font-semibold">Teléfono</Label>
                        <Input
                          id="wait-phone"
                          placeholder="+56 9"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="bg-black/10 border-border/80 h-11 rounded-xl"
                        />
                      </div>
                      
                      <Button
                        onClick={handleJoinWaitlist}
                        disabled={!formData.name || !formData.email || !formData.phone || isSubmitting}
                        className="w-full bg-gold hover:bg-gold-light text-black font-bold h-12 rounded-xl mt-4"
                      >
                        {isSubmitting ? 'Inscribiendo...' : 'Confirmar Inscripción'}
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Confirmation Screen */}
                {step === 'confirmation' && (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6 glow-gold/10">
                      <Check className="w-10 h-10 text-gold" />
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-extrabold font-serif mb-3">
                      {isWaitlisted ? '¡Lista de Espera Confirmada!' : '¡Reserva Realizada Exitosamente!'}
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8 leading-relaxed">
                      {isWaitlisted
                        ? `Te hemos registrado para el día ${selectedDate && format(selectedDate, "d 'de' MMMM", { locale: es })}. Te llamaremos al teléfono ${formData.phone} en caso de liberarse un cupo.`
                        : `Tu cita ha sido agendada con éxito para el ${selectedDate && format(selectedDate, "d 'de' MMMM", { locale: es })} a las ${selectedTime} hrs. Te enviamos los detalles a ${formData.email}.`
                      }
                    </p>

                    {!isWaitlisted && (
                      <div className="p-5 rounded-2xl bg-white/[0.01] border border-border max-w-sm mx-auto mb-8 text-sm">
                        <div className="space-y-2">
                          <div className="flex justify-between border-b border-border/30 pb-1.5">
                            <span className="text-muted-foreground text-xs">Servicio:</span>
                            <span className="font-semibold">{selectedServiceData?.name}</span>
                          </div>
                          <div className="flex justify-between border-b border-border/30 pb-1.5">
                            <span className="text-muted-foreground text-xs">Barbero:</span>
                            <span className="font-semibold">{selectedBarberData?.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground text-xs">Ubicación:</span>
                            <span className="font-semibold text-right text-gold">
                              {businessInfo.address.split(',')[0].replace('Calle ', '')}, Osorno
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    <Button
                      className="bg-gold hover:bg-gold-light text-black font-bold px-8 h-12 rounded-xl"
                      onClick={() => {
                        setStep('service')
                        setSelectedService(null)
                        setSelectedBarber(null)
                        setSelectedDate(undefined)
                        setSelectedTime(null)
                        setFormData({ name: '', email: '', phone: '', notes: '' })
                        setIsComplete(false)
                        setIsWaitlisted(false)
                      }}
                    >
                      Hacer otra reserva
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navigation buttons (Footer) */}
            {step !== 'confirmation' && step !== 'waitlist' && (
              <div className="border-t border-border/60 p-6 flex justify-between bg-black/10">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={step === 'service'}
                  className="border-border/80 hover:bg-white/5"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Atrás
                </Button>
                
                {step === 'details' ? (
                  <Button
                    onClick={handleBookNow}
                    disabled={!canProceed() || isSubmitting}
                    className="bg-gold hover:bg-gold-light text-black font-bold px-6"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-1.5">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Confirmando...</span>
                      </div>
                    ) : (
                      'Confirmar Reserva'
                    )}
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="bg-gold hover:bg-gold-light text-black font-bold px-6"
                  >
                    Siguiente
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
