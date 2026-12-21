import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Services } from '@/components/sections/Services'
import { Work } from '@/components/sections/Work'
import { Analytics } from '@/components/sections/Analytics'
import { Process } from '@/components/sections/Process'
import { Clients } from '@/components/sections/Clients'
import { Lab } from '@/components/sections/Lab'
import { Profile } from '@/components/sections/Profile'
import { FAQ } from '@/components/sections/FAQ'
import { Contact } from '@/components/sections/Contact'
import { brand, services, socials } from '@/lib/data'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://wasifwahlah.com'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: brand.fullName,
      url: siteUrl,
      email: brand.email,
      telephone: brand.phone,
      jobTitle: brand.role,
      description: `${brand.name} is a ${brand.role.toLowerCase()} specialising in ${brand.tagline.toLowerCase()}.`,
      sameAs: socials.filter((social) => social.href.startsWith('http')).map((social) => social.href),
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: `${brand.name} — ${brand.role} Portfolio`,
      publisher: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'ItemList',
      '@id': `${siteUrl}/#services`,
      name: 'Digital marketing services',
      itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: { '@type': 'Service', name: service.title, provider: { '@id': `${siteUrl}/#person` } },
      })),
    },
  ],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <About />
      <Services />
      <Work />
      <Analytics />
      <Process />
      <Clients />
      <Lab />
      <Profile />
      <FAQ />
      <Contact />
    </>
  )
}
