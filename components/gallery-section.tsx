'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryItems } from '@/lib/data'
import { X, ZoomIn } from 'lucide-react'
import { cn } from '@/lib/utils'

const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'cuts', label: 'Cortes' },
  { id: 'beard', label: 'Barbas' },
  { id: 'atmosphere', label: 'Ambiente' },
  { id: 'before-after', label: 'Antes/Después' },
]

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory)

  return (
    <section id="gallery" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card/30" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Nuestra <span className="text-gold-gradient">Galería</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explora nuestro trabajo y descubre el nivel de calidad y detalle 
            que ponemos en cada servicio.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                'px-4 py-2 rounded-full text-sm transition-all duration-300',
                activeCategory === category.id
                  ? 'bg-gold text-accent-foreground'
                  : 'bg-card border border-border hover:border-gold/50 text-muted-foreground hover:text-foreground'
              )}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={cn(
                  'group relative overflow-hidden rounded-xl cursor-pointer',
                  index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''
                )}
                onClick={() => setSelectedImage(item.id)}
              >
                {/* Image placeholder */}
                <div className={cn(
                  'w-full bg-gradient-to-br from-graphite to-card flex items-center justify-center',
                  index === 0 || index === 5 ? 'aspect-square' : 'aspect-square'
                )}>
                  <div className="text-4xl opacity-20">✂️</div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center">
                    <ZoomIn className="w-8 h-8 text-gold mx-auto mb-2" />
                    <span className="text-sm font-medium">{item.title}</span>
                  </div>
                </div>

                {/* Border on hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/50 rounded-xl transition-colors duration-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-xl p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 p-2 rounded-full bg-card border border-border hover:border-gold/50 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl max-h-[80vh] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image placeholder */}
              <div className="w-full h-[60vh] bg-gradient-to-br from-graphite to-card flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl opacity-20 mb-4">✂️</div>
                  <p className="text-muted-foreground">
                    {galleryItems.find(i => i.id === selectedImage)?.title}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
