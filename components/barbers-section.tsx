'use client'

import { motion } from 'framer-motion'
import { barbers } from '@/lib/data'
import { Star, Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function BarbersSection() {
  return (
    <section id="barbers" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card/30" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-silver/5 rounded-full blur-[100px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">El Equipo</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Nuestros <span className="text-gold-gradient">Maestros</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Artistas del cabello con años de experiencia y pasión por la perfección. 
            Cada uno con su estilo único y especialidad.
          </p>
        </motion.div>

        {/* Barbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {barbers.map((barber, index) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="group relative">
                {/* Card */}
                <div className="relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-gold/30">
                  {/* Image placeholder with gradient or actual photo */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {barber.image || barber.avatar_url ? (
                      <img 
                        src={barber.image || barber.avatar_url || ''} 
                        alt={barber.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-graphite to-background flex items-center justify-center">
                        <div className="text-6xl opacity-20">✂️</div>
                      </div>
                    )}
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    
                    {/* Instagram link */}
                    {barber.instagram && (
                      <a
                        href={`https://instagram.com/${barber.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-4 right-4 p-2 rounded-full bg-background/50 backdrop-blur-sm border border-border opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold hover:border-gold hover:text-accent-foreground"
                      >
                        <Instagram className="w-5 h-5" />
                      </a>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Name & Specialty */}
                    <h3 className="text-xl font-semibold mb-1 text-foreground group-hover:text-gold transition-colors">
                      {barber.name}
                    </h3>
                    <p className="text-gold text-sm mb-3">{barber.specialty}</p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-gold text-gold" />
                        <span className="font-semibold">{barber.rating}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({barber.reviewCount} reseñas)
                      </span>
                    </div>

                    {/* Experience */}
                    <p className="text-sm text-muted-foreground mb-4">
                      {barber.experience} años de experiencia
                    </p>

                    {/* Bio preview */}
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {barber.bio}
                    </p>

                    {/* CTA */}
                    <Link href={`#booking?barber=${barber.id}`}>
                      <Button className="w-full bg-gold/10 hover:bg-gold text-gold hover:text-accent-foreground border border-gold/30 hover:border-gold transition-all duration-300">
                        Reservar con {barber.name.split(' ')[0]}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
