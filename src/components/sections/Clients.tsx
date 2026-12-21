'use client'

import { useEffect, useRef } from 'react'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { TiltCard } from '@/components/animations/TiltCard'
import { useMotion } from '@/components/providers/MotionProvider'
import { clients, testimonials } from '@/lib/data'

export function Clients() {
  const { scrollVelocity, reducedMotion } = useMotion()
  const firstRow = useRef<HTMLDivElement>(null)
  const secondRow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion) return
    let frame = 0
    const tick = () => {
      const speed = Math.min(Math.abs(scrollVelocity.current), 40)
      const duration = Math.max(12, 38 - speed * 0.6)
      firstRow.current?.style.setProperty('--marquee-duration', `${duration}s`)
      secondRow.current?.style.setProperty('--marquee-duration', `${duration + 8}s`)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reducedMotion, scrollVelocity])

  return (
    <section id="clients" className="section overflow-hidden" aria-label="Sample sectors and testimonials">
      <div className="container">
        <SectionIntro
          index="06 /"
          label="Social proof"
          title={'TRUST IS\nBUILT, NOT\nCLAIMED.'}
          highlight={['CLAIMED.']}
          size="medium"
          description="Sample sectors and illustrative quotes shown for demonstration. Replace with real, permissioned client proof before publishing."
        />
      </div>

      <div className="marquee" ref={firstRow} aria-label="Sample sectors">
        {[0, 1].map((copy) => (
          <div className="marquee-track" key={copy} aria-hidden={copy === 1}>
            {clients.map((client) => <span className="client-logo" key={`${copy}-${client}`}>{client}</span>)}
          </div>
        ))}
      </div>
      <div className="marquee reverse mt-5" ref={secondRow} aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="marquee-track" key={copy}>
            {[...clients].reverse().map((client) => <span className="client-logo" key={`${copy}-${client}`}>{client} <span className="text-accent">✳</span></span>)}
          </div>
        ))}
      </div>

      <div className="container">
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <TiltCard key={item.name} className="testimonial flex flex-col" max={5}>
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote>{item.quote}</blockquote>
              <div className="testimonial-person">
                <span className="avatar">{item.initials}</span>
                <div>
                  <p className="font-alt text-sm">{item.name}</p>
                  <p className="text-xs text-white/60">{item.role}, {item.company} · {item.industry}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
        <p className="mt-8 text-[0.62rem] uppercase tracking-[0.16em] text-white/60">
          Sectors, names and quotes above are fictional sample content.
        </p>
      </div>
    </section>
  )
}
