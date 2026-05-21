'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { ServicesSection } from '@/components/services-section'
import { BarbersSection } from '@/components/barbers-section'
import { BookingSection } from '@/components/booking-section'
import { VipSection } from '@/components/vip-section'
import { GallerySection } from '@/components/gallery-section'
import { MembershipSection } from '@/components/membership-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { Footer } from '@/components/footer'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'
import { StickyMobileCTA } from '@/components/sticky-mobile-cta'
import { AIRecommender } from '@/components/ai-recommender'

export default function HomePage() {
  const [isAIRecommenderOpen, setIsAIRecommenderOpen] = useState(false)
  const [preselectedService, setPreselectedService] = useState<string | null>(null)
  const [preselectedBarber, setPreselectedBarber] = useState<string | null>(null)

  const handleSelectRecommendation = (serviceId: string, barberId: string) => {
    setPreselectedService(serviceId)
    setPreselectedBarber(barberId)
    
    // Smooth scroll to the booking section
    setTimeout(() => {
      const element = document.getElementById('booking')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 200)
  }

  const handleClearPreselections = () => {
    setPreselectedService(null)
    setPreselectedBarber(null)
  }

  return (
    <main className="relative bg-background min-h-screen text-white">
      <Header />
      
      <HeroSection onOpenAIRecommender={() => setIsAIRecommenderOpen(true)} />
      
      <ServicesSection />
      
      <BarbersSection />
      
      <VipSection />
      
      <BookingSection 
        preselectedServiceId={preselectedService}
        preselectedBarberId={preselectedBarber}
        onClearPreselections={handleClearPreselections}
      />
      
      <GallerySection />
      
      <MembershipSection />
      
      <TestimonialsSection />
      
      <Footer />
      
      <FloatingWhatsApp />
      
      <StickyMobileCTA onOpenAIRecommender={() => setIsAIRecommenderOpen(true)} />

      {/* AI Haircut Recommender Modal */}
      <AIRecommender 
        isOpen={isAIRecommenderOpen}
        onClose={() => setIsAIRecommenderOpen(false)}
        onSelectRecommendation={handleSelectRecommendation}
      />
    </main>
  )
}
