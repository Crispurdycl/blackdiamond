'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ChevronDown, Scissors, Star, Sparkles, MapPin } from 'lucide-react'
import Link from 'next/link'
import { businessInfo } from '@/lib/data'

interface HeroSectionProps {
  onOpenAIRecommender: () => void
}

export function HeroSection({ onOpenAIRecommender }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Cinematic slow-motion video background */}
      <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        >
          <source 
            src="https://assets.mixkit.co/videos/preview/mixkit-barber-cutting-hair-with-scissors-close-up-41559-large.mp4" 
            type="video/mp4" 
          />
        </video>
        {/* Dark overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_#000_100%)]" />
      </div>
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-gold/10 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[100px]"
        />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] z-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Noise texture overlay */}
      <div className="absolute inset-0 noise-overlay opacity-30 z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-28">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs font-semibold tracking-widest uppercase">
              <Star className="w-3.5 h-3.5 fill-gold animate-spin-slow" />
              <span>BLACK DIAMOND BARBERÍA • OSORNO</span>
            </div>
          </motion.div>

          {/* Main Luxury Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 font-serif uppercase leading-none"
          >
            <span className="text-white">El Arte de la</span>
            <br />
            <span className="text-gold-gradient">Precisión Masculina</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
          >
            Experimenta la maestría y el confort de un club de caballeros premium en Osorno. 
            Cortes de alta gama, barbas esculpidas con toalla caliente y asesoría de estilo personalizada.
          </motion.p>

          {/* Location details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex items-center gap-1.5 text-xs text-muted-foreground bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg mb-8"
          >
            <MapPin className="w-3.5 h-3.5 text-gold" />
            <span>{businessInfo.address}</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-16"
          >
            <Link href="#booking">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-gold hover:bg-gold-light text-accent-foreground font-bold px-8 py-6 text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(207,170,93,0.4)] glow-gold"
              >
                <Scissors className="w-5 h-5 mr-2" />
                Reservar Cita
              </Button>
            </Link>

            <Button
              size="lg"
              onClick={onOpenAIRecommender}
              className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-gold/50 font-bold px-8 py-6 text-base transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
            >
              <Sparkles className="w-5 h-5 mr-2 text-cyan-400 animate-pulse-glow" />
              Asesor de Estilo AI
            </Button>

            <Link href="#services">
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto border-border hover:border-gold/50 hover:bg-gold/5 px-8 py-6 text-base transition-all duration-300"
              >
                Servicios & Precios
              </Button>
            </Link>
          </motion.div>

          {/* Real Shop Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-3 gap-8 md:gap-16 border-t border-border/40 pt-8 w-full max-w-3xl"
          >
            {[
              { value: '9', label: 'Barberos Expertos' },
              { value: '10K+', label: 'Servicios Realizados' },
              { value: '4.9 ★', label: 'Calificación Google' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-gold mb-1">{stat.value}</div>
                <div className="text-xxs sm:text-xs tracking-wider uppercase text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground pointer-events-none"
        >
          <span className="text-xxs tracking-widest uppercase">Explorar</span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
