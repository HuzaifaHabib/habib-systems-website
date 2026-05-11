import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ScrollProgress from '@/components/ui/ScrollProgress'
import StickyCTA from '@/components/ui/StickyCTA'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://habibsystems.com'),
  title: {
    default: 'Habib Systems | AI Solutions & Custom Software Development',
    template: '%s | Habib Systems',
  },
  description: 'We help businesses automate processes, gain insights from data, and build intelligent software. AI solutions, custom development, and digital transformation consulting.',
  keywords: ['AI solutions company', 'custom software development', 'data analytics consulting', 'digital transformation', 'business automation', 'machine learning'],
  authors: [{ name: 'Habib Systems' }],
  creator: 'Habib Systems',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://habibsystems.com',
    siteName: 'Habib Systems',
    title: 'Habib Systems | Discover Smart Solutions with Data and AI',
    description: 'We help businesses automate processes, gain insights from data, and build intelligent software.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Habib Systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Habib Systems | AI Solutions & Software Development',
    description: 'We help businesses automate, analyze, and transform with intelligent technology.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-body bg-dark min-h-screen flex flex-col">
        <ScrollProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyCTA />
      </body>
    </html>
  )
}