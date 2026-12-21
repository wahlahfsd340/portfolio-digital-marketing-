import type { Metadata } from 'next'
import { Space_Grotesk, Inter, Sora, Manrope } from 'next/font/google'
import './globals.css'
import { MotionProvider } from '@/components/providers/MotionProvider'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { Cursor } from '@/components/layout/Cursor'
import { SceneMount } from '@/components/three/SceneMount'
import { Intro } from '@/components/sections/Intro'
import { brand } from '@/lib/data'

const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://wasifwahlah.com'
const title = `${brand.name} — ${brand.role} Portfolio`
const description =
  `${brand.name} is a ${brand.role.toLowerCase()} specialising in ${brand.tagline.toLowerCase()}. Explore services, process and project slots ready for verified work.`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${brand.name}` },
  description,
  keywords: [
    'Wasif Wahlah',
    'digital marketing expert portfolio',
    'performance marketing',
    'SEO specialist',
    'paid media',
    'conversion rate optimisation',
    'social media marketing',
    'digital strategist',
  ],
  authors: [{ name: brand.name }],
  creator: brand.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: `${brand.name} Portfolio`,
    title,
    description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: { index: true, follow: true },
  category: 'business',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${sora.variable} ${manrope.variable}`}>
      <body>
        <MotionProvider>
          <div className="ambient" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />
          <ScrollProgress />
          <Cursor />
          <SceneMount />
          <Intro />
          <Navigation />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  )
}
