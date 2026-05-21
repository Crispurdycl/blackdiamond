'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Scissors, Calendar } from 'lucide-react'
import Link from 'next/link'

export function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isAtBooking, setIsAtBooking] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const bookingSection = document.getElementById('booking')
      
      // Show after scrolling 500px
      setIsVisible(scrollY > 500)
      
      // Hide when at booking section
      if (bookingSection) {
        const bookingTop = bookingSection.offsetTop
        const bookingBottom = bookingTop + bookingSection.offsetHeight
        setIsAtBooking(scrollY >= bookingTop - 200 && scrollY <= bookingBottom)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const shouldShow = isVisible && !isAtBooking

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4 lg:hidden"
        >
          <div className="glass rounded-2xl p-4">
            <Link href="#booking" className="block">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                    <Scissors className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Reserva tu cita</p>
                    <p className="text-sm text-muted-foreground">Horarios disponibles hoy</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-accent-foreground font-semibold">
                  <Calendar className="w-4 h-4" />
                  <span>Reservar</span>
                </div>
              </div>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
