'use client'

import { gsap } from '@/lib/gsap'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { Magnetic } from '@/components/animations/Magnetic'
import { useMotion } from '@/components/providers/MotionProvider'
import { useGsapScope } from '@/hooks/useGsap'
import { brand, heroMetrics } from '@/lib/data'

export function Hero() {
  const { introDone, reducedMotion, scrollTo } = useMotion()
  const scope = useGsapScope<HTMLElement>(
    (root) => {
      const targets = root.querySelectorAll('[data-hero-fade]')
      if (!introDone) {
        gsap.set(targets, { opacity: 0, y: 28 })
        return
      }
      if (reducedMotion) {
        gsap.set(targets, { opacity: 1, y: 0 })
        return
      }
      gsap.fromTo(targets, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1, stagger: 0.11, delay: 0.25, ease: 'power3.out' })

      gsap.to(root.querySelector('[data-hero-content]'), {
        yPercent: 16,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    [introDone, reducedMotion],
  )

  return (
    <section id="home" ref={scope as never} className="hero" aria-label="Hero">
      <div className="grid-lines" aria-hidden="true" />
      <div className="scene-fallback" aria-hidden="true" />

      <div className="container container-wide hero-content" data-hero-content>
        <div className="hero-kicker" data-hero-fade>
          <span className="pulse" aria-hidden="true" />
          <span className="eyebrow">{brand.role} · Portfolio · {brand.location}</span>
        </div>

        <SplitReveal
          as="h1"
          text={'I TURN\nATTENTION INTO\nGROWTH.'}
          className="display hero-type hero-title"
          highlight={['ATTENTION', 'GROWTH']}
          play={introDone}
          stagger={0.022}
        />

        <div className="hero-sub">
          <div data-hero-fade>
            <p className="lead max-w-[42ch]">
              {brand.name} — {brand.tagline}. I build practical growth systems for ambitious brands.
            </p>
            <div className="hero-actions mt-7">
              <Magnetic>
                <a
                  href="#contact"
                  className="btn btn-solid"
                  onClick={(event) => { event.preventDefault(); scrollTo('#contact') }}
                >
                  <span>Let&apos;s work together</span>
                  <ArrowUpRight size={15} />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#work"
                  className="btn btn-ghost"
                  onClick={(event) => { event.preventDefault(); scrollTo('#work') }}
                >
                  <span>See my projects</span>
                  <ArrowDownRight size={15} />
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="hero-metrics" data-hero-fade>
            {heroMetrics.map((metric) => (
              <div className="hero-metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-side" data-hero-fade aria-hidden="true">
        <svg className="circle-text" viewBox="0 0 100 100">
          <defs>
            <path id="hero-circle-path" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0" />
          </defs>
          <text><textPath href="#hero-circle-path">PORTFOLIO · WASIF WALLAH · PORTFOLIO · WASIF WALLAH · </textPath></text>
        </svg>
        <span className="scroll-indicator">
          <i />
          Scroll
        </span>
      </div>
      <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[0.58rem] uppercase tracking-[0.16em] text-white/60 md:hidden">
        Demo figures shown throughout
      </p>
    </section>
  )
}
