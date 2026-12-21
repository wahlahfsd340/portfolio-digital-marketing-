'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { useMotion } from '@/components/providers/MotionProvider'
import { Magnetic } from '@/components/animations/Magnetic'
import { brand, navItems, services, socials } from '@/lib/data'
import { cn } from '@/lib/utils'

export function Navigation() {
  const { activeSection, scrollTo, lockScroll, unlockScroll, reducedMotion } = useMotion()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mounted) return
    lockScroll()
    return () => unlockScroll()
  }, [mounted, lockScroll, unlockScroll])

  useEffect(() => {
    if (!mounted || !open) return
    const root = overlayRef.current
    if (!root) return
    const links = root.querySelectorAll('[data-nav-link]')
    const meta = root.querySelectorAll('[data-nav-meta]')
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set([...links, ...meta], { yPercent: 0, opacity: 1 })
        return
      }
      gsap.fromTo(root, { opacity: 0 }, { opacity: 1, duration: 0.35 })
      gsap.fromTo(
        links,
        { yPercent: 120, opacity: 0, rotateX: -35 },
        { yPercent: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.06, ease: 'power4.out', delay: 0.12 },
      )
      gsap.fromTo(meta, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, delay: 0.45 })
    }, root)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      ctx.revert()
      window.removeEventListener('keydown', onKey)
    }
  }, [mounted, open, reducedMotion])

  useEffect(() => {
    if (open || !mounted) return
    const root = overlayRef.current
    if (!root || reducedMotion) {
      setMounted(false)
      return
    }
    const links = root.querySelectorAll('[data-nav-link]')
    const meta = root.querySelectorAll('[data-nav-meta]')
    const timeline = gsap.timeline({ onComplete: () => setMounted(false) })
    timeline
      .to(links, { yPercent: -120, opacity: 0, duration: 0.42, stagger: { each: 0.035, from: 'end' }, ease: 'power3.in' })
      .to(meta, { y: -14, opacity: 0, duration: 0.25 }, '<')
      .to(root, { opacity: 0, duration: 0.3 }, '<0.08')
    return () => {
      timeline.kill()
    }
  }, [open, mounted, reducedMotion])

  const openMenu = () => {
    setMounted(true)
    setOpen(true)
  }

  const closeAndGo = (href: string) => {
    setOpen(false)
    setDropdown(false)
    window.setTimeout(() => scrollTo(href), open ? 400 : 0)
  }

  return (
    <>
      <header className={cn('nav', scrolled && 'scrolled')}>
        <div className="nav-inner">
          <a
            href="#home"
            className="nav-logo"
            onClick={(event) => {
              event.preventDefault()
              closeAndGo('#home')
            }}
            aria-label={`${brand.name} — back to top`}
          >
            {brand.wordmark}
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.label === 'Services' && setDropdown(true)}
                onMouseLeave={() => item.label === 'Services' && setDropdown(false)}
              >
                <a
                  href={item.href}
                  className={cn('nav-link', activeSection === item.href.slice(1) && 'active')}
                  onClick={(event) => {
                    event.preventDefault()
                    closeAndGo(item.href)
                  }}
                  onFocus={() => item.label === 'Services' && setDropdown(true)}
                  aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
                  aria-expanded={item.label === 'Services' ? dropdown : undefined}
                >
                  {item.label}
                </a>
                {item.label === 'Services' && (
                  <div
                    className={cn(
                      'absolute left-1/2 top-[calc(100%+1rem)] w-[320px] -translate-x-1/2 border border-white/10 bg-[#0b1528]/95 p-3 backdrop-blur-xl transition-all duration-300',
                      dropdown ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
                    )}
                  >
                    {services.map((service) => (
                      <button
                        key={service.slug}
                        type="button"
                        onClick={() => closeAndGo('#services')}
                        className="group flex w-full items-center justify-between border-b border-white/5 px-3 py-3 text-left text-[0.72rem] uppercase tracking-[0.1em] text-white/60 transition-colors hover:text-white last:border-0"
                      >
                        <span>{service.title}</span>
                        <ArrowUpRight size={13} className="text-accent opacity-0 transition-opacity group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Magnetic>
              <a href="#contact" className="btn btn-solid" onClick={(event) => { event.preventDefault(); closeAndGo('#contact') }}>
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={14} />
              </a>
            </Magnetic>
            <button
              type="button"
              className="nav-menu-btn"
              onClick={openMenu}
              aria-label="Open navigation menu"
              aria-expanded={open}
            >
              <span>Menu</span>
              <span className="bars" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
      </header>

      {mounted && (
        <div ref={overlayRef} className="nav-overlay" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div className="nav-overlay-glow" aria-hidden="true" />
          <div className="nav-overlay-top">
            <span className="nav-logo">{brand.wordmark}</span>
            <button
              type="button"
              className="nav-menu-btn"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              style={{ position: 'relative', zIndex: 4 }}
            >
              <span>Close</span>
              <span aria-hidden="true">✕</span>
            </button>
          </div>
          <nav className="nav-overlay-list" aria-label="Full-screen navigation">
            {navItems.map((item, index) => (
              <div className="line-mask" key={item.href}>
                <a
                  href={item.href}
                  className="nav-overlay-link"
                  data-nav-link
                  onClick={(event) => {
                    event.preventDefault()
                    closeAndGo(item.href)
                  }}
                >
                  <span>{item.label}</span>
                  <small>0{index + 1}</small>
                </a>
              </div>
            ))}
          </nav>
          <div className="nav-overlay-foot">
            <div data-nav-meta>
              <p className="eyebrow mb-2">New business</p>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
              <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="mt-1 block">{brand.phone}</a>
            </div>
            <div data-nav-meta className="flex flex-wrap gap-5">
              {socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                  {social.label}
                </a>
              ))}
            </div>
            <div data-nav-meta className="flex items-center gap-2">
              {brand.location} <ArrowRight size={13} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
