'use client'

import { motion } from 'framer-motion'
import { Crown, Sparkles, Coffee, Leaf, Shirt, WandSparkles } from 'lucide-react'

const vipFeatures = [
  {
    icon: Crown,
    title: 'Ambiente Exclusivo',
    description: 'Sala privada con sillones de cuero premium y ambiente personalizado',
  },
  {
    icon: Coffee,
    title: 'Bebidas Premium',
    description: 'Café de especialidad, whisky single malt o champagne de cortesía',
  },
  {
    icon: Sparkles,
    title: 'Toallas Calientes',
    description: 'Tratamiento facial con toallas calientes infusionadas con aceites esenciales',
  },
  {
    icon: Leaf,
    title: 'Productos Premium',
    description: 'Utilizamos exclusivamente productos de las mejores marcas del mundo',
  },
  {
    icon: Shirt,
    title: 'Consultoría de Estilo',
    description: 'Asesoramiento personalizado para encontrar tu look perfecto',
  },
  {
    icon: WandSparkles,
    title: 'Cuidado Facial',
    description: 'Limpieza profunda, mascarillas y masaje facial relajante',
  },
]

export function VipSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      {/* Gold accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-[150px]" />

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Experiencia Exclusiva</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              La Experiencia <span className="text-gold-gradient">VIP</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Más que un corte de pelo, una experiencia de lujo que mereces. 
              Relájate en nuestro espacio VIP mientras nuestros maestros barberos 
              transforman tu imagen con los más altos estándares de calidad.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vipFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-3 p-4 rounded-xl border border-border bg-card/30 hover:border-gold/30 transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-gold" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              {/* Background gradient placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-graphite via-card to-background">
                {/* Decorative elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Crown className="w-24 h-24 text-gold/20 mx-auto mb-4" />
                    <span className="text-2xl font-serif text-gold/40">VIP Experience</span>
                  </div>
                </div>
              </div>
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <Crown className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Royal Treatment</h4>
                    <p className="text-sm text-muted-foreground">La experiencia definitiva - 2 horas</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-2xl font-bold text-gold">$85.000</span>
                  <span className="text-xs text-muted-foreground">Champagne incluido</span>
                </div>
              </motion.div>
            </div>

            {/* Decorative border */}
            <div className="absolute -inset-4 rounded-3xl border border-gold/10 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
