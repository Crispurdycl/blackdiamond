import { Barber, Service, Testimonial, GalleryItem, Membership } from './types'

export const barbers: Barber[] = [
  {
    id: 'kike-leal',
    name: 'Kike Leal',
    slug: 'kike-leal',
    specialty: 'Classic Cuts & Fades',
    experience: 10,
    rating: 4.9,
    reviewCount: 312,
    image: '/barbers/barber-1.jpg',
    bio: 'Especialista en cortes tradicionales de tijera y degradados de alta definición con un toque moderno.',
    instagram: '@__kike__leal__',
    availability: [
      { day: 1, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 2, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 3, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 4, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 5, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 6, slots: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00'] },
    ]
  },
  {
    id: 'bastian',
    name: 'Bastián',
    slug: 'bastian',
    specialty: 'Fade Premium & Line Art',
    experience: 6,
    rating: 4.8,
    reviewCount: 194,
    image: '/barbers/barber-2.jpg',
    bio: 'Maestro del degradado premium y diseños geométricos detallados. Precisión garantizada.',
    instagram: '@_.b44stian.__',
    availability: [
      { day: 1, slots: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 2, slots: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 3, slots: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 4, slots: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 5, slots: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 6, slots: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00'] },
    ]
  },
  {
    id: 'matias-barber',
    name: 'Matías Barber',
    slug: 'matias-barber',
    specialty: 'Beard Sculpting & Grooming',
    experience: 8,
    rating: 4.9,
    reviewCount: 218,
    image: '/barbers/barber-3.jpg',
    bio: 'Experto en el modelado y perfilado de barba con ritual de toalla caliente y tratamientos de hidratación.',
    instagram: '@matiibarber_23',
    availability: [
      { day: 1, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 2, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 3, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 4, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 5, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 6, slots: ['10:00', '11:00', '12:00', '13:00'] },
    ]
  },
  {
    id: 'driuzzz',
    name: 'Driuzzz',
    slug: 'driuzzz',
    specialty: 'Modern & Urban Styles',
    experience: 5,
    rating: 4.7,
    reviewCount: 105,
    image: '/barbers/barber-4.jpg',
    bio: 'Trae los últimos estilos urbanos y tendencias callejeras directo a Osorno. Creatividad al máximo.',
    instagram: '@driuzzz._',
    availability: [
      { day: 1, slots: ['10:00', '11:00', '14:00', '15:00', '16:00'] },
      { day: 2, slots: ['10:00', '11:00', '14:00', '15:00', '16:00'] },
      { day: 3, slots: ['10:00', '11:00', '14:00', '15:00', '16:00'] },
      { day: 4, slots: ['10:00', '11:00', '14:00', '15:00', '16:00'] },
      { day: 5, slots: ['10:00', '11:00', '14:00', '15:00', '16:00'] },
    ]
  },
  {
    id: 'mati-ignacio',
    name: 'Mati Ignacio',
    slug: 'mati-ignacio',
    specialty: 'Skin Fades & Clean Cuts',
    experience: 7,
    rating: 4.8,
    reviewCount: 172,
    image: '/barbers/barber-5.jpg',
    bio: 'Degradados al ras impecables y cortes limpios diseñados para resaltar tu estructura facial.',
    instagram: '@mati_ignacio_10_',
    availability: [
      { day: 1, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 2, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 3, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 4, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 5, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'] },
      { day: 6, slots: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00'] },
    ]
  },
  {
    id: 'jota-barber',
    name: 'Jota Barber',
    slug: 'jota-barber',
    specialty: 'Design & Tribal Cuts',
    experience: 9,
    rating: 4.9,
    reviewCount: 256,
    image: '/barbers/barber-6.jpg',
    bio: 'Especialista en arte capilar, diseños tribales complejos y personalización extrema de cortes.',
    instagram: '@bvrber_jota',
    availability: [
      { day: 1, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 2, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 3, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 4, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 5, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 6, slots: ['10:00', '11:00', '12:00', '13:00', '14:00'] },
    ]
  },
  {
    id: 'gabriel-garces',
    name: 'Gabriel Garcés',
    slug: 'gabriel-garces',
    specialty: 'Classic Razor Shaving',
    experience: 12,
    rating: 5.0,
    reviewCount: 384,
    image: '/barbers/barber-7.jpg',
    bio: 'La experiencia clásica definitiva. Afeitado tradicional a navaja, toallas calientes y masajes relajantes.',
    instagram: '@gabrielgarces86',
    availability: [
      { day: 1, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 2, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 3, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 4, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 5, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'] },
      { day: 6, slots: ['10:00', '11:00', '12:00', '13:00'] },
    ]
  },
  {
    id: 'yona-barber',
    name: 'Yona Barber',
    slug: 'yona-barber',
    specialty: 'Textured Crops & Styling',
    experience: 6,
    rating: 4.8,
    reviewCount: 149,
    image: '/barbers/barber-8.jpg',
    bio: 'Maestro de las texturas, cortes modernos desordenados y styling con productos de alta gama.',
    instagram: '@yonabarber_7',
    availability: [
      { day: 1, slots: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 2, slots: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 3, slots: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 4, slots: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 5, slots: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
    ]
  },
  {
    id: 'tony-barber',
    name: 'Tony Barber',
    slug: 'tony-barber',
    specialty: 'VIP Full Experience',
    experience: 15,
    rating: 4.9,
    reviewCount: 412,
    image: '/barbers/barber-9.jpg',
    bio: 'Con más de 15 años en el rubro, Tony ofrece un servicio de asesoría y corte VIP incomparable.',
    instagram: '@tony.ybarber',
    availability: [
      { day: 1, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 2, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 3, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 4, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 5, slots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'] },
      { day: 6, slots: ['10:00', '11:00', '12:00', '13:00', '14:00'] },
    ]
  }
]

export const services: Service[] = [
  {
    id: 'corte-cabello',
    name: 'Corte de Cabello Premium',
    description: 'Corte tradicional o moderno a máquina y tijera. Incluye perfilado de cejas y línea de regalo.',
    duration: 30,
    price: 10000,
    category: 'haircut',
    popular: true
  },
  {
    id: 'corte-barba',
    name: 'Perfilado de Barba Imperial',
    description: 'Diseño y afeitado de barba con navaja, incluye toallas calientes, aceites de hidratación y bálsamo.',
    duration: 25,
    price: 5000,
    category: 'beard'
  },
  {
    id: 'diseno-autor',
    name: 'Diseño de Autor',
    description: 'Diseños geométricos, tribales o líneas personalizadas integradas a tu corte. Estilo único.',
    duration: 20,
    price: 2000,
    category: 'design'
  },
  {
    id: 'combo-black-diamond',
    name: 'Combo Black Diamond (Corte + Barba)',
    description: 'El combo definitivo: corte de cabello premium + perfilado de barba imperial. Cejas y línea de regalo incluidas.',
    duration: 50,
    price: 14000,
    category: 'combo',
    popular: true
  },
  {
    id: 'experiencia-vip',
    name: 'Experiencia VIP Black Diamond',
    description: 'El servicio premium completo. Corte de cabello + barba imperial + exfoliación facial + mascarilla de carbón y bebida de cortesía.',
    duration: 80,
    price: 25000,
    category: 'vip',
    popular: true
  },
  {
    id: 'cejas-express',
    name: 'Perfilado de Cejas Express',
    description: 'Limpieza y definición de cejas con navaja para un marco visual impecable.',
    duration: 15,
    price: 3000,
    category: 'facial'
  }
]

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Carlos Mendoza',
    rating: 5,
    text: 'La mejor barbería de Osorno sin duda alguna. El ambiente premium, la atención es espectacular. Kike es un maestro de los degradados.',
    date: '2026-05-15',
    service: 'Corte de Cabello Premium',
  },
  {
    id: '2',
    name: 'Roberto Silva',
    rating: 5,
    text: 'La Experiencia VIP vale absolutamente cada peso. Desde la toalla caliente hasta la bebida de cortesía, te tratan como rey. Muy recomendado.',
    date: '2026-05-10',
    service: 'Experiencia VIP Black Diamond',
  },
  {
    id: '3',
    name: 'Andrés Muñoz',
    rating: 5,
    text: 'Matías me perfiló la barba con navaja caliente y quedó impecable. Un servicio detallista y profesional. Volveré sin duda.',
    date: '2026-05-08',
    service: 'Perfilado de Barba Imperial',
  },
  {
    id: '4',
    name: 'Jorge Pizarro',
    rating: 5,
    text: 'El combo de Corte + Barba es insuperable. Además, te regalan el perfilado de cejas y la línea. Excelente relación calidad/precio.',
    date: '2026-05-05',
    service: 'Combo Black Diamond (Corte + Barba)',
  },
]

export const galleryItems: GalleryItem[] = [
  { id: '1', type: 'image', url: '/gallery/cut-1.jpg', title: 'Fade Perfecto', category: 'cuts' },
  { id: '2', type: 'image', url: '/gallery/cut-2.jpg', title: 'Corte Clásico', category: 'cuts' },
  { id: '3', type: 'image', url: '/gallery/beard-1.jpg', title: 'Barba Esculpida', category: 'beard' },
  { id: '4', type: 'image', url: '/gallery/atmosphere-1.jpg', title: 'Ambiente Premium', category: 'atmosphere' },
  { id: '5', type: 'image', url: '/gallery/cut-3.jpg', title: 'Design Cut', category: 'cuts' },
  { id: '6', type: 'image', url: '/gallery/before-after-1.jpg', title: 'Transformación', category: 'before-after' },
  { id: '7', type: 'image', url: '/gallery/atmosphere-2.jpg', title: 'Zona VIP', category: 'atmosphere' },
  { id: '8', type: 'image', url: '/gallery/beard-2.jpg', title: 'Beard Styling', category: 'beard' },
]

export const memberships: Membership[] = [
  {
    id: '1',
    name: 'Black Member',
    price: 35000,
    period: 'monthly',
    color: 'black',
    features: [
      '2 Cortes de Cabello Premium mensuales',
      'Perfilado de cejas gratis en cada visita',
      '15% descuento en productos de peinado',
      'Reserva prioritaria vía WhatsApp',
      'Bebida premium de cortesía en tus citas',
    ],
  },
  {
    id: '2',
    name: 'Diamond Member',
    price: 65000,
    period: 'monthly',
    color: 'diamond',
    popular: true,
    features: [
      '4 Cortes de Cabello Premium mensuales',
      '2 Perfilados de Barba Imperial mensuales',
      'Diseños de autor incluidos sin costo',
      '30% descuento en Experiencias VIP',
      'Reserva prioritaria garantizada vía App',
      'Estacionamiento reservado',
      'Bar abierto premium en todas tus visitas',
    ],
  },
]

export const businessInfo = {
  name: 'Black Diamond Barbería',
  address: 'Los Carrera 992, 5310327 Osorno, Los Lagos',
  phone: '+56 9 5714 9805',
  email: 'contacto@blackdiamondbarberia.cl',
  whatsapp: '+56957149805',
  instagram: '@barberia_black.diamond',
  hours: {
    weekdays: '10:00 - 20:00',
    saturday: '10:00 - 20:00',
    sunday: 'Cerrado',
  },
  coordinates: {
    lat: -40.5718517,
    lng: -73.1336327,
  },
}
