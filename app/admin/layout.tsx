import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin Dashboard | Black Diamond Barbería',
  description: 'Panel de administración de Black Diamond Barbería',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  )
}
