import type { Metadata, Viewport } from 'next'
import { Gelasio, Noto_Serif_Gujarati } from 'next/font/google'
import type { ReactNode } from 'react'
import { invite } from '@/content/invite'
import './globals.css'

const serif = Gelasio({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-serif' })
const gujarati = Noto_Serif_Gujarati({ subsets: ['gujarati'], weight: '500', variable: '--font-gujarati', preload: false })

const title = `${invite.bride} & ${invite.groom}`
const description = `You are invited to the wedding of ${title}. ${invite.dateText}, ${invite.venue.city}.`

export const metadata: Metadata = {
  // Link previews need the full public address. Vercel sets its own when this is empty.
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title,
  description,
  openGraph: { title, description, type: 'website' },
  // A private invitation: anyone with the link can open it, but search engines should not list it.
  robots: { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#490f08' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${gujarati.variable}`}>
      <body>{children}</body>
    </html>
  )
}
