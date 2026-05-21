import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Black Diamond Barbería | Luxury Grooming Experience in Osorno',
  description: 'Experience world-class luxury grooming at Black Diamond Barbería in Osorno, Chile. Premium cuts, beard styling, and VIP treatments by master barbers.',
  keywords: ['barbería', 'barbershop', 'Osorno', 'Chile', 'luxury', 'premium', 'haircut', 'beard', 'grooming'],
  authors: [{ name: 'Black Diamond Barbería' }],
  openGraph: {
    title: 'Black Diamond Barbería | Luxury Grooming Experience',
    description: 'Experience world-class luxury grooming at Black Diamond Barbería in Osorno, Chile.',
    type: 'website',
    locale: 'es_CL',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Black Diamond Barbería | Luxury Grooming',
    description: 'Experience world-class luxury grooming at Black Diamond Barbería in Osorno, Chile.',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#141414',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
