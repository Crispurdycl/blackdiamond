'use client'

import { motion } from 'framer-motion'
import { memberships } from '@/lib/data'
import { Check, Crown, Diamond } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
  }).format(price)
}

export function MembershipSection() {
  return (
    <section id="membership" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 via-background to-background" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-silver/5 rounded-full blur-[100px]" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Membresías</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Únete al <span className="text-gold-gradient">Club</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Beneficios exclusivos, descuentos y privilegios reservados 
            para nuestros miembros más distinguidos.
          </p>
        </motion.div>

        {/* Membership Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {memberships.map((membership, index) => (
            <motion.div
              key={membership.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative group"
            >
              {/* Popular badge */}
              {membership.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="px-4 py-1 rounded-full bg-gold text-accent-foreground text-sm font-semibold">
                    Más Popular
                  </div>
                </div>
              )}

              <div
                className={cn(
                  'relative h-full p-8 rounded-3xl border transition-all duration-500',
                  membership.color === 'diamond'
                    ? 'border-gold/50 bg-gradient-to-b from-gold/10 to-card/50 hover:border-gold'
                    : 'border-border bg-card/50 hover:border-gold/30'
                )}
              >
                {/* Icon */}
                <div className={cn(
                  'w-16 h-16 rounded-2xl flex items-center justify-center mb-6',
                  membership.color === 'diamond' ? 'bg-gold/20' : 'bg-graphite'
                )}>
                  {membership.color === 'diamond' ? (
                    <Diamond className="w-8 h-8 text-gold" />
                  ) : (
                    <Crown className="w-8 h-8 text-silver" />
                  )}
                </div>

                {/* Name */}
                <h3 className={cn(
                  'text-2xl font-bold mb-2',
                  membership.color === 'diamond' ? 'text-gold' : 'text-foreground'
                )}>
                  {membership.name}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-foreground">
                    {formatPrice(membership.price)}
                  </span>
                  <span className="text-muted-foreground">/{membership.period === 'monthly' ? 'mes' : 'año'}</span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {(membership.features || []).map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={cn(
                        'flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5',
                        membership.color === 'diamond' ? 'bg-gold/20' : 'bg-graphite'
                      )}>
                        <Check className={cn(
                          'w-3 h-3',
                          membership.color === 'diamond' ? 'text-gold' : 'text-silver'
                        )} />
                      </div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  className={cn(
                    'w-full py-6 text-lg font-semibold transition-all duration-300',
                    membership.color === 'diamond'
                      ? 'bg-gold hover:bg-gold-light text-accent-foreground hover:shadow-[0_0_30px_rgba(207,170,93,0.4)]'
                      : 'bg-graphite hover:bg-secondary text-foreground border border-border hover:border-gold/30'
                  )}
                >
                  Unirse Ahora
                </Button>

                {/* Decorative gradient for diamond */}
                {membership.color === 'diamond' && (
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-gold/5 to-transparent pointer-events-none" />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          Sin permanencia mínima. Cancela cuando quieras. Los beneficios aplican desde el primer día.
        </motion.p>
      </div>
    </section>
  )
}
