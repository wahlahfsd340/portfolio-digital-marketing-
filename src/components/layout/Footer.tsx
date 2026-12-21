'use client'

import { gsap } from '@/lib/gsap'
import { ArrowUpRight, ArrowUp, Phone } from 'lucide-react'
import { useGsapScope } from '@/hooks/useGsap'
import { useMotion } from '@/components/providers/MotionProvider'
import { Magnetic } from '@/components/animations/Magnetic'
import { brand, navItems, services, socials } from '@/lib/data'

export function Footer() {
  const { scrollTo, reducedMotion } = useMotion()
  const scope = useGsapScope<HTMLElement>(
    (root) => {
      if (reducedMotion) return
      const words = root.querySelectorAll('[data-footer-word]')
      gsap.fromTo(
        words,
        { yPercent: 115, rotateX: -55 },
        {
          yPercent: 0,
          rotateX: 0,
          duration: 1.3,
          stagger: 0.09,
          ease: 'power4.out',
          scrollTrigger: { trigger: root, start: 'top 82%', once: true },
        },
      )
    },
    [reducedMotion],
  )

  const go = (href: string) => (event: React.MouseEvent) => {
    event.preventDefault()
    scrollTo(href)
  }

  return (
    <footer className="footer" ref={scope as never}>
      <div className="footer-glow" aria-hidden="true" />
      <div className="container">
        <div className="flex items-center gap-3 eyebrow mb-8">
          <span className="text-accent">11 /</span>
          <span>Start a conversation</span>
        </div>
        <h2 className="sr-only">Let&apos;s build something that works.</h2>
        <div className="footer-type" aria-hidden="true">
          {['LET’S BUILD', 'SOMETHING', 'THAT WORKS.'].map((line) => (
            <span className="footer-word" key={line} aria-hidden="true">
              <span data-footer-word>{line}</span>
            </span>
          ))}
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <h3>New business</h3>
            <a href={`mailto:${brand.email}`} className="text-lg font-alt tracking-tight hover:text-accent">
              {brand.email}
            </a>
            <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="mt-2 flex items-center gap-2 hover:text-accent">
              <Phone size={14} /> {brand.phone}
            </a>
            <p className="mt-3">{brand.location}</p>
            <div className="status-pill mt-5"><i />{brand.availability}</div>
          </div>
          <div className="footer-col">
            <h3>Navigate</h3>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={go(item.href)}>{item.label}</a>
            ))}
          </div>
          <div className="footer-col">
            <h3>Capabilities</h3>
            {services.map((service) => (
              <a key={service.slug} href="#services" onClick={go('#services')}>
                {service.title.replace(' & ', ' / ')}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <h3>Follow</h3>
            {socials.map((social) => (
              <a key={social.label} href={social.href} target={social.href.startsWith('http') ? '_blank' : undefined} rel={social.href.startsWith('http') ? 'noreferrer noopener' : undefined}>
                {social.label} <ArrowUpRight size={12} className="inline" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {brand.fullName}. Personal digital marketing portfolio.</span>
          <span>Demo figures shown for demonstration. Replace with verified work.</span>
          <Magnetic>
            <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}>
              Back to top <ArrowUp size={14} />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
