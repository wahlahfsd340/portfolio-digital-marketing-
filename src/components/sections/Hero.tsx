'use client'

import { gsap } from '@/lib/gsap'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Magnetic } from '@/components/animations/Magnetic'
import { useMotion } from '@/components/providers/MotionProvider'
import { useGsapScope } from '@/hooks/useGsap'
import { brand, heroMetrics } from '@/lib/data'

export function Hero() {
  const { heroProgressRef, reducedMotion, scrollTo } = useMotion()
  const scope = useGsapScope<HTMLElement>(
    (root) => {
      const stages = root.querySelectorAll<HTMLElement>('[data-hero-stage]')
      gsap.set(stages, { autoAlpha: 0, y: 0 })
      if (reducedMotion) {
        heroProgressRef.current = 1
        gsap.set(stages[2], { autoAlpha: 1 })
        return
      }

      const showFinalStage = () => {
        heroProgressRef.current = 1
        gsap.set(stages[2], { autoAlpha: 1 })
      }

      const media = gsap.matchMedia()
      media.add('(min-width: 901px)', () => {
        gsap.set(stages[0], { autoAlpha: 1 })
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: '+=150%',
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => { heroProgressRef.current = self.progress },
          },
        })
        timeline
          .set(stages[0], { autoAlpha: 0 }, 0.3)
          .set(stages[1], { autoAlpha: 1 }, 0.3)
          .set(stages[1], { autoAlpha: 0 }, 0.66)
          .set(stages[2], { autoAlpha: 1 }, 0.66)
      })
      media.add('(max-width: 900px)', showFinalStage)
      return () => {
        media.revert()
        heroProgressRef.current = 0
      }
    },
    [heroProgressRef, reducedMotion],
  )

  return (
    <section id="home" ref={scope as never} className="hero" aria-label="Hero">
      <div className="grid-lines" aria-hidden="true" />
      <div className="scene-fallback" aria-hidden="true" />
      <div className="hero-story-stage" aria-hidden="true">
        <span data-hero-stage>01 / SIGNAL</span>
        <span data-hero-stage>02 / CONNECTION</span>
        <span data-hero-stage>03 / GROWTH</span>
      </div>

      <div className="container container-wide hero-content">
        <div className="hero-kicker">
          <span className="pulse" aria-hidden="true" />
          <span className="eyebrow">{brand.role} · Portfolio · {brand.location}</span>
        </div>

        <h1 className="display hero-type hero-title">
          <span className="hero-line">WE TURN</span>
          <span className="hero-line">DIGITAL IDEAS</span>
          <span className="hero-line">INTO GROWTH.</span>
        </h1>

        <div className="hero-sub">
          <div>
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

          <div className="hero-metrics">
            {heroMetrics.map((metric) => (
              <div className="hero-metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-side" aria-hidden="true">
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
