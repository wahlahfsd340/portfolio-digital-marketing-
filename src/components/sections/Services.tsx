'use client'

import { gsap } from '@/lib/gsap'
import { ArrowUpRight } from 'lucide-react'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { TiltCard } from '@/components/animations/TiltCard'
import { Magnetic } from '@/components/animations/Magnetic'
import { useMotion } from '@/components/providers/MotionProvider'
import { useGsapScope } from '@/hooks/useGsap'
import { services, type Service } from '@/lib/data'

function ServiceVisual({ kind, index }: { kind: Service['visual']; index: number }) {
  if (kind === 'orbit') {
    return (
      <svg viewBox="0 0 600 220" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <ellipse cx="300" cy="110" rx="230" ry="72" stroke="rgba(250,250,250,0.16)" />
        <ellipse cx="300" cy="110" rx="150" ry="46" stroke="rgba(79,140,255,0.35)" className="transition-transform duration-700 group-hover:rotate-3" style={{ transformOrigin: '300px 110px' }} />
        <circle cx="300" cy="110" r="26" fill="#4f8cff" opacity="0.9" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={300 + Math.cos(i * 1.7) * 230} cy={110 + Math.sin(i * 1.7) * 72} r="5" fill="#f4f7fb" className="transition-all duration-700 group-hover:r-7" />
        ))}
      </svg>
    )
  }
  if (kind === 'signal') {
    return (
      <svg viewBox="0 0 600 220" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M0 ${190 - i * 34} Q 150 ${40 + i * 18} 300 ${130 - i * 12} T 600 ${60 + i * 22}`}
            stroke={i === 2 ? '#4f8cff' : 'rgba(250,250,250,0.12)'}
            strokeWidth={i === 2 ? 2.4 : 1}
            className="transition-transform duration-700 group-hover:translate-x-2"
          />
        ))}
        <circle cx="300" cy="106" r="8" fill="#4f8cff" />
        <circle cx="300" cy="106" r="20" stroke="rgba(79,140,255,0.4)" />
      </svg>
    )
  }
  if (kind === 'grid') {
    return (
      <svg viewBox="0 0 600 220" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => {
          const x = (i % 10) * 60 + 20
          const y = Math.floor(i / 10) * 62 + 24
          const active = i === index + 11 || i === 17
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width="46"
              height="46"
              fill={active ? '#4f8cff' : 'rgba(250,250,250,0.05)'}
              opacity={active ? 0.9 : 1}
              className="transition-all duration-500 group-hover:fill-electric"
              style={{ transitionDelay: `${i * 12}ms` }}
            />
          )
        })}
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 600 220" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d="M20 20H580L410 110L580 200H20L190 110Z" stroke="rgba(250,250,250,0.2)" />
      <path d="M20 20L190 110L20 200" stroke="#4f8cff" strokeWidth="2" className="transition-transform duration-700 group-hover:translate-x-3" />
      {[40, 80, 120, 160].map((x) => (
        <circle key={x} cx={x + 40} cy={20 + (x / 4)} r="4" fill="#4f8cff" opacity="0.8" />
      ))}
      <path d="M190 110H600" strokeDasharray="5 8" stroke="rgba(250,250,250,0.28)" />
    </svg>
  )
}

export function Services() {
  const { reducedMotion } = useMotion()
  const scope = useGsapScope<HTMLElement>(
    (root) => {
      const track = root.querySelector<HTMLElement>('[data-services-track]')
      if (!track) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        if (reducedMotion) return
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48)
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
      })
      return () => mm.revert()
    },
    [reducedMotion],
  )

  return (
    <section id="services" ref={scope as never} className="section services-viewport" aria-label="Services">
      <div className="container">
        <SectionIntro
          index="02 /"
          label="What I do"
          title={'STRATEGY MEETS\nEXECUTION.'}
          highlight={['EXECUTION.']}
          description="Four disciplines I use to build growth that holds up under scrutiny. Every project is shaped around the outcome you actually care about."
        />
      </div>

      <div className="services-track" data-services-track>
        {services.map((service, index) => (
          <TiltCard key={service.slug} className="service-card group" max={4}>
            <div className="service-card-head">
              <span className="service-number">{service.number}</span>
              <span className="eyebrow">{service.eyebrow}</span>
            </div>

            <div className="service-visual">
              <ServiceVisual kind={service.visual} index={index} />
            </div>

            <h3 className="service-title">{service.title}</h3>
            <p className="lead mt-4 text-sm">{service.description}</p>
            <div className="service-deliverables">
              {service.deliverables.map((item) => <span key={item}>{item}</span>)}
            </div>

            <div className="service-foot">
              <span className="eyebrow">{service.outcome}</span>
              <Magnetic>
                <a
                  href="#contact"
                  className="arrow-link"
                  onClick={(event) => {
                    event.preventDefault()
                    document.querySelector('#contact')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
                  }}
                >
                  Explore <span className="dot"><ArrowUpRight size={14} /></span>
                </a>
              </Magnetic>
            </div>
          </TiltCard>
        ))}
      </div>

      <div className="container mt-8 text-[0.62rem] uppercase tracking-[0.16em] text-white/60 lg:hidden">
        Swipe to explore all four services →
      </div>
    </section>
  )
}
