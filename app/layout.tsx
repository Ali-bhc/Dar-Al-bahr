import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
})
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const metadata: Metadata = {
  title: 'Dar Al Bahr · Restaurant · Medina of Tangier',
  description:
    'Dar Al Bahr restaurant in the Medina of Tangier, Morocco. Explore our restaurant and breakfast menus, reserve on WhatsApp, and find us on Google Maps.',
  icons: {
    icon: '/images/brand/emblem-terracotta.webp',
    apple: '/images/brand/emblem-terracotta.webp',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#9a5333',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Browser extensions can add attributes to <html> before React hydrates.
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} bg-background`}
    >
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
