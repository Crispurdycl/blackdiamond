'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X, ChevronRight, ChevronLeft, Scissors, RefreshCw, Star, Info } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import { businessInfo } from '@/lib/data'

interface AIRecommenderProps {
  isOpen: boolean
  onClose: () => void
  onSelectRecommendation: (serviceId: string, barberId: string) => void
}

type FaceShape = 'oval' | 'round' | 'square' | 'heart' | 'diamond'
type HairType = 'straight' | 'wavy' | 'curly' | 'coily'
type Vibe = 'classic' | 'modern' | 'bold' | 'low-maintenance'

export function AIRecommender({ isOpen, onClose, onSelectRecommendation }: AIRecommenderProps) {
  const [step, setStep] = useState<number>(1)
  const [faceShape, setFaceShape] = useState<FaceShape | null>(null)
  const [hairType, setHairType] = useState<HairType | null>(null)
  const [vibe, setVibe] = useState<Vibe | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<any | null>(null)

  const faceShapes = [
    { id: 'oval', label: 'Ovalada', description: 'Frente ligeramente más ancha que la mandíbula, curvas suaves.', image: '👤' },
    { id: 'round', label: 'Redonda', description: 'Ancho y largo de la cara similares, mandíbula redondeada.', image: '⭕' },
    { id: 'square', label: 'Cuadrada', description: 'Frente, pómulos y mandíbula de anchos muy similares y angulosos.', image: '🔳' },
    { id: 'heart', label: 'Corazón', description: 'Frente más ancha, pómulos marcados y mentón puntiagudo.', image: '🔻' },
    { id: 'diamond', label: 'Diamante', description: 'Pómulos más anchos que la frente y la mandíbula, mentón marcado.', image: '💎' },
  ]

  const hairTypes = [
    { id: 'straight', label: 'Liso', description: 'Cabello sin ondas, suele caer lacio.', image: '💈' },
    { id: 'wavy', label: 'Ondulado', description: 'Ondas en forma de "S", volumen medio.', image: '🌊' },
    { id: 'curly', label: 'Rizado', description: 'Rizos definidos, espirales elásticos.', image: '🌀' },
    { id: 'coily', label: 'Afro / Muy Rizado', description: 'Rizos muy apretados, gran volumen.', image: '🐑' },
  ]

  const vibes = [
    { id: 'classic', label: 'Clásico & Elegante', description: 'Peinados tradicionales bien pulidos (Rolex style).', image: '💼' },
    { id: 'modern', label: 'Moderno & Con Textura', description: 'Estilos contemporáneos, degradados y movimiento (Apple style).', image: '📱' },
    { id: 'bold', label: 'Atrevido & Artístico', description: 'Diseños de autor, cortes radicales y tribales (Mercedes AMG style).', image: '⚡' },
    { id: 'low-maintenance', label: 'Bajo Mantenimiento', description: 'Fácil de peinar, limpio y práctico para el día a día.', image: '🍃' },
  ]

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      runAnalysis()
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const runAnalysis = async () => {
    setIsAnalyzing(true)
    setStep(4)
    // Simulate AI computing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Logic to calculate recommendation
    let serviceId = 'corte-cabello' // default
    let serviceName = 'Corte de Cabello Premium'
    let barberId = 'kike-leal'
    let barberName = 'Kike Leal'
    let description = ''
    let styleTitle = ''

    if (faceShape === 'round') {
      if (vibe === 'modern' || vibe === 'bold') {
        styleTitle = 'High Skin Fade con Pompadour Texturizado'
        description = 'Para rostros redondos, un degradado alto (High Fade) alarga visualmente las facciones. El volumen superior añade altura y estiliza el contorno facial.'
        serviceId = 'combo-black-diamond'
        serviceName = 'Combo Black Diamond (Corte + Barba)'
        barberId = 'bastian'
        barberName = 'Bastián (Experto en Fades)'
      } else {
        styleTitle = 'Corte Clásico Estructurado'
        description = 'Corte limpio que aporta líneas angulosas alrededor de las sienes para compensar la redondez facial. Peinado hacia el lado con cera opaca.'
        serviceId = 'corte-cabello'
        serviceName = 'Corte de Cabello Premium'
        barberId = 'gabriel-garces'
        barberName = 'Gabriel Garcés (Estilo Clásico)'
      }
    } else if (faceShape === 'square') {
      if (vibe === 'classic' || vibe === 'low-maintenance') {
        styleTitle = 'Crew Cut Clásico con Degradado Medio'
        description = 'El rostro cuadrado tiene una mandíbula fuerte. Un degradado medio suaviza las esquinas mientras mantiene un aspecto ultra masculino y elegante.'
        serviceId = 'corte-cabello'
        serviceName = 'Corte de Cabello Premium'
        barberId = 'tony-barber'
        barberName = 'Tony Barber (Master Barber)'
      } else {
        styleTitle = 'Textured Crop con French Fade'
        description = 'Textura superior que desvía la atención de la rigidez de la mandíbula, con un degradado francés muy limpio en los laterales.'
        serviceId = 'corte-cabello'
        serviceName = 'Corte de Cabello Premium'
        barberId = 'yona-barber'
        barberName = 'Yona Barber (Experto en Texturas)'
      }
    } else if (faceShape === 'diamond' || faceShape === 'heart') {
      styleTitle = 'Experiencia VIP Black Diamond con Barba Esculpida'
      description = 'Los rostros tipo diamante y corazón se benefician enormemente de una barba bien perfilada para añadir peso a la mandíbula inferior, equilibrando el rostro con un corte medio superior.'
      serviceId = 'experiencia-vip'
      serviceName = 'Experiencia VIP Black Diamond'
      barberId = 'matias-barber'
      barberName = 'Matías Barber (Especialista en Barbas)'
    } else if (vibe === 'bold') {
      styleTitle = 'Diseño de Autor con Drop Fade'
      description = 'Para una personalidad atrevida, recomendamos incorporar líneas geométricas o un diseño de autor en la parte posterior junto con un degradado en caída.'
      serviceId = 'diseno-autor'
      serviceName = 'Diseño de Autor'
      barberId = 'jota-barber'
      barberName = 'Jota Barber (Diseños Tribales)'
    } else {
      styleTitle = 'Corte Premium & Perfilado Imperial'
      description = 'Tu simetría facial ovalada es ideal para cualquier estilo. Te recomendamos nuestro Combo estrella para definir tu cabello y marcar los ángulos de tu rostro con una barba impecable.'
      serviceId = 'combo-black-diamond'
      serviceName = 'Combo Black Diamond (Corte + Barba)'
      barberId = 'kike-leal'
      barberName = 'Kike Leal'
    }

    setResult({
      styleTitle,
      description,
      serviceId,
      serviceName,
      barberId: barberId.split(' ')[0], // clean id for function
      barberName,
      matchPercentage: Math.floor(Math.random() * 8) + 92, // 92-99% match
    })
    setIsAnalyzing(false)
  }

  const handleReset = () => {
    setStep(1)
    setFaceShape(null)
    setHairType(null)
    setVibe(null)
    setResult(null)
  }

  const canProceed = () => {
    if (step === 1) return faceShape !== null
    if (step === 2) return hairType !== null
    if (step === 3) return vibe !== null
    return false
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-border/80 bg-card/60 backdrop-blur-xl glow-gold/5"
          >
            {/* Noise overlay */}
            <div className="absolute inset-0 noise-overlay pointer-events-none opacity-20" />

            {/* Background luxury gradient glow */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between border-b border-border/60 px-6 py-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold animate-pulse-glow" />
                <h3 className="text-lg font-bold tracking-wider uppercase font-serif">Asesor de Estilo AI</h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-muted-foreground hover:bg-white/5 hover:text-foreground transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 md:p-8 min-h-[380px] max-h-[70vh] overflow-y-auto">
              <AnimatePresence mode="wait">
                {/* Step 1: Face Shape */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <div className="text-center md:text-left mb-6">
                      <span className="text-xs text-gold font-bold tracking-widest uppercase">Paso 1 de 3</span>
                      <h4 className="text-xl font-bold mt-1">¿Cuál es tu tipo de rostro?</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        El corte perfecto depende de la geometría facial para crear armonía visual.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {faceShapes.map((shape) => (
                        <button
                          key={shape.id}
                          onClick={() => setFaceShape(shape.id as FaceShape)}
                          className={cn(
                            'flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300',
                            faceShape === shape.id
                              ? 'border-gold bg-gold/10 glow-gold/5'
                              : 'border-border/60 hover:border-gold/40 hover:bg-white/5'
                          )}
                        >
                          <span className="text-3xl">{shape.image}</span>
                          <div>
                            <h5 className="font-semibold text-sm">{shape.label}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{shape.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Hair Type */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <div className="text-center md:text-left mb-6">
                      <span className="text-xs text-gold font-bold tracking-widest uppercase">Paso 2 de 3</span>
                      <h4 className="text-xl font-bold mt-1">¿Cómo es la textura de tu cabello?</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Diferentes texturas requieren diferentes técnicas de corte y peinado.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {hairTypes.map((hair) => (
                        <button
                          key={hair.id}
                          onClick={() => setHairType(hair.id as HairType)}
                          className={cn(
                            'flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300',
                            hairType === hair.id
                              ? 'border-gold bg-gold/10 glow-gold/5'
                              : 'border-border/60 hover:border-gold/40 hover:bg-white/5'
                          )}
                        >
                          <span className="text-3xl">{hair.image}</span>
                          <div>
                            <h5 className="font-semibold text-sm">{hair.label}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5">{hair.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Vibe */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <div className="text-center md:text-left mb-6">
                      <span className="text-xs text-gold font-bold tracking-widest uppercase">Paso 3 de 3</span>
                      <h4 className="text-xl font-bold mt-1">¿Cuál es tu estilo o vibra?</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        Tu corte debe reflejar tu estilo de vida y personalidad.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {vibes.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setVibe(item.id as Vibe)}
                          className={cn(
                            'flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300',
                            vibe === item.id
                              ? 'border-gold bg-gold/10 glow-gold/5'
                              : 'border-border/60 hover:border-gold/40 hover:bg-white/5'
                          )}
                        >
                          <span className="text-3xl">{item.image}</span>
                          <div>
                            <h5 className="font-semibold text-sm">{item.label}</h5>
                            <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Analyzing Animation */}
                {step === 4 && isAnalyzing && (
                  <motion.div
                    key="analyzing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    {/* Holographic scanner animation */}
                    <div className="relative w-36 h-36 mb-8 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-4 border-dashed border-gold/40 animate-spin" style={{ animationDuration: '15s' }} />
                      <div className="absolute inset-2 rounded-full border border-cyan-500/30 animate-ping" />
                      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-gold/10 to-cyan-500/10 flex items-center justify-center glow-neon-cyan">
                        <Scissors className="w-12 h-12 text-gold animate-bounce" />
                      </div>
                      
                      {/* Scanning laser effect */}
                      <motion.div
                        animate={{ top: ['10%', '90%', '10%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                        className="absolute left-[10%] right-[10%] h-0.5 bg-cyan-400 blur-[1px] shadow-lg shadow-cyan-400"
                      />
                    </div>
                    
                    <h4 className="text-xl font-bold tracking-wider uppercase text-gold-gradient animate-pulse">
                      Analizando Geometría Facial...
                    </h4>
                    <p className="text-sm text-muted-foreground max-w-sm mt-3 leading-relaxed">
                      Procesando facciones, densidad capilar y afinidad de estilo con nuestro equipo de profesionales de Osorno.
                    </p>
                  </motion.div>
                )}

                {/* Result Screen */}
                {step === 4 && result && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6"
                  >
                    <div className="text-center bg-gold/5 border border-gold/20 p-5 rounded-2xl relative overflow-hidden">
                      <div className="absolute top-2 right-4 text-xs font-bold text-cyan-400 flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-current" /> {result.matchPercentage}% AFINIDAD AI
                      </div>
                      <span className="text-xs text-gold uppercase tracking-widest font-bold">RECOMENDACIÓN GANADORA</span>
                      <h4 className="text-2xl font-bold mt-1 text-gold-gradient font-serif">{result.styleTitle}</h4>
                      <p className="text-sm text-muted-foreground mt-3 leading-relaxed max-w-lg mx-auto">
                        {result.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Service Card */}
                      <div className="p-4 rounded-xl border border-border/80 bg-white/[0.02]">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold block mb-1">Servicio Sugerido</span>
                        <h5 className="font-bold text-base text-foreground">{result.serviceName}</h5>
                        <p className="text-xs text-muted-foreground mt-1">Perfecto para estructurar y dar el acabado recomendado.</p>
                      </div>

                      {/* Barber Card */}
                      <div className="p-4 rounded-xl border border-border/80 bg-white/[0.02]">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold block mb-1">Barbero Especialista</span>
                        <h5 className="font-bold text-base text-gold">{result.barberName}</h5>
                        <p className="text-xs text-muted-foreground mt-1">El profesional de nuestro equipo idóneo para este estilo.</p>
                      </div>
                    </div>

                    {/* Disclaimer */}
                    <div className="flex gap-2.5 p-3 rounded-lg bg-white/5 text-xs text-muted-foreground leading-relaxed">
                      <Info className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>
                        Esta recomendación se basa en proporciones estéticas estándar. Tu barbero en el salón {businessInfo.address.split(',')[0].replace('Calle ', '')} realizará una asesoría presencial personalizada antes de cortar.
                      </span>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button
                        variant="outline"
                        onClick={handleReset}
                        className="flex items-center gap-2 border-border/60 hover:bg-white/5"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Repetir
                      </Button>
                      <Button
                        onClick={() => {
                          onSelectRecommendation(result.serviceId, result.barberId)
                          onClose()
                        }}
                        className="flex-1 bg-gold hover:bg-gold-light text-accent-foreground font-semibold"
                      >
                        Reservar esta Recomendación
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Navigation */}
            {step < 4 && (
              <div className="flex items-center justify-between border-t border-border/60 px-6 py-4 bg-black/10">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  disabled={step === 1}
                  className="flex items-center gap-1.5 text-muted-foreground disabled:opacity-30"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Atrás
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="flex items-center gap-1.5 bg-gold hover:bg-gold-light text-accent-foreground font-semibold disabled:opacity-50"
                >
                  {step === 3 ? 'Ver Recomendación' : 'Siguiente'}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
