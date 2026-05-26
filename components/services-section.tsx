'use client'

import { motion } from 'framer-motion'
import { services } from '@/lib/data'
import { Clock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
  }).format(price)
}

const categoryIcons: Record<string, string> = {
  haircut: '✂️',
  beard: '🧔',
  combo: '💈',
  vip: '👑',
  facial: '✨',
}

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Nuestros Servicios</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Experiencias <span className="text-gold-gradient">Premium</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Cada servicio está diseñado para ofrecerte una experiencia de lujo incomparable. 
            Productos de primera calidad y técnicas de vanguardia.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="group relative h-full">
                {/* Card */}
                <div className="relative h-full p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-gold/30 hover:bg-card/80 overflow-hidden">
                  {/* Popular badge */}
                  {service.popular && (
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs">
                        <Sparkles className="w-3 h-3" />
                        Popular
                      </div>
                    </div>
                  )}

                  {/* Category icon */}
                  <div className="text-4xl mb-4">{categoryIcons[service.category || 'haircut']}</div>

                  {/* Service name */}
                  <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-gold transition-colors">
                    {service.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {service.description}
                  </p>

                  {/* Duration */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <Clock className="w-4 h-4" />
                    <span>{service.duration} min</span>
                  </div>

                  {/* Price */}
                  <div className="text-2xl font-bold text-gold mb-4">
                    {formatPrice(service.price)}
                  </div>

                  {/* CTA */}
                  <Link href="#booking">
                    <Button 
                      variant="outline" 
                      className="w-full border-border hover:border-gold hover:bg-gold/10 hover:text-gold transition-all duration-300"
                    >
                      Reservar
                    </Button>
                  </Link>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-t from-gold/5 to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-muted-foreground mb-6">
            ¿No encuentras lo que buscas? Contáctanos para servicios personalizados.
          </p>
          <Link href="#contact">
            <Button variant="outline" size="lg" className="border-gold/30 hover:border-gold hover:bg-gold/10 text-gold">
              Consultar Servicio Personalizado
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
