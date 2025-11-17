import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cash Control - Gestione Denaro',
  description: 'Applicazione per la gestione intelligente del denaro',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  )
}
