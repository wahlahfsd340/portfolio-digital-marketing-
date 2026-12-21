'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { useMotion } from '@/components/providers/MotionProvider'
import { brand } from '@/lib/data'

const STORAGE_KEY = 'wasif_portfolio_intro_v1'
const PARTICLE_COUNT = 56

type Particle = { x: number; y: number; fromX: number; fromY: number; delay: number }

function buildParticles(): Particle[] {
  // Deterministic targets tracing an abstract "W" emblem inside a 420px box.
  const points: Array<[number, number]> = []
  const segments: Array<[[number, number], [number, number]]> = [
    [[22, 18], [40, 82]],
    [[40, 82], [50, 40]],
    [[50, 40], [60, 82]],
    [[60, 82], [78, 18]],
  ]
  const perSegment = PARTICLE_COUNT / segments.length
  segments.forEach(([start, end]) => {
    for (let i = 0; i < perSegment; i += 1) {
      const t = i / (perSegment - 1)
      const jitter = Math.sin(i * 12.9898) * 1.6
      points.push([start[0] + (end[0] - start[0]) * t + jitter, start[1] + (end[1] - start[1]) * t + jitter * 0.5])
    }
  })
  return points.map(([x, y], index) => {
    const angle = (index / PARTICLE_COUNT) * Math.PI * 2
    return {
      x,
      y,
      fromX: 50 + Math.cos(angle) * (60 + (index % 7) * 7),
      fromY: 50 + Math.sin(angle) * (60 + (index % 5) * 9),
      delay: (index % 14) * 0.03,
    }
  })
}

export function Intro() {
  const { setIntroDone, lockScroll, unlockScroll, reducedMotion } = useMotion()
  const [visible, setVisible] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const particles = useMemo(() => buildParticles(), [])

  useEffect(() => {
    let cancelled = false
    queueMicrotask(() => {
      if (cancelled) return
      if (reducedMotion || sessionStorage.getItem(STORAGE_KEY) === '1') {
        setIntroDone(true)
      } else {
        setVisible(true)
      }
    })
    return () => {
      cancelled = true
    }
  }, [reducedMotion, setIntroDone])

  useEffect(() => {
    if (!visible) return
    lockScroll()
    const root = rootRef.current
    if (!root) return

    const dots = particlesRef.current?.querySelectorAll('[data-particle]') ?? []
    const progress = root.querySelector('[data-progress]')
    const emblem = root.querySelector('[data-emblem]')
    const bottom = root.querySelector('[data-intro-bottom]')
    const leftPanel = root.querySelector('[data-panel-left]')
    const rightPanel = root.querySelector('[data-panel-right]')
    const stage = root.querySelector('[data-stage]')
    const counter = { value: 0 }

    const ctx = gsap.context(() => {
      gsap.set(dots, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.3 })

      const finish = () => {
        sessionStorage.setItem(STORAGE_KEY, '1')
        setIntroDone(true)
        setVisible(false)
      }

      const timeline = gsap.timeline({ onComplete: finish })
      timelineRef.current = timeline

      timeline
        .to(dots, {
          left: (index: number) => `${particles[index].x}%`,
          top: (index: number) => `${particles[index].y}%`,
          opacity: 1,
          scale: 1,
          duration: 1.15,
          ease: 'power3.out',
          stagger: (index: number) => particles[index].delay,
        })
        .to(dots, { opacity: 0.55, duration: 0.3, stagger: 0.004 }, '-=0.25')
        .fromTo(emblem, { opacity: 0, scale: 0.7, rotationY: -85, rotationX: 22 }, { opacity: 1, scale: 1, rotationY: 0, rotationX: 0, duration: 1.1, ease: 'power4.out' }, '-=0.55')
        .to(emblem, { rotationY: 16, duration: 1.6, ease: 'sine.inOut' }, '-=0.6')
        .fromTo(bottom, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, '-=1.2')
        .to(counter, {
          value: 100,
          duration: 2.3,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (countRef.current) countRef.current.textContent = `${Math.round(counter.value)}%`
          },
        }, 0.35)
        .to(progress, { scaleX: 1, duration: 2.3, ease: 'power2.inOut' }, 0.35)
        .to(stage, { opacity: 0, scale: 1.04, duration: 0.55, ease: 'power2.in' }, '+=0.2')
        .to(leftPanel, { xPercent: -102, duration: 1.05, ease: 'power4.inOut' }, '-=0.15')
        .to(rightPanel, { xPercent: 102, duration: 1.05, ease: 'power4.inOut' }, '<')
        .to(root, { opacity: 0, duration: 0.25 }, '-=0.2')
    }, root)

    return () => {
      ctx.revert()
      timelineRef.current = null
      unlockScroll()
    }
  }, [visible, particles, lockScroll, unlockScroll, setIntroDone])

  const skip = () => {
    const timeline = timelineRef.current
    if (!timeline) {
      sessionStorage.setItem(STORAGE_KEY, '1')
      setIntroDone(true)
      setVisible(false)
      return
    }
    timeline.eventCallback('onComplete', null)
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.inOut',
      onComplete: () => {
        sessionStorage.setItem(STORAGE_KEY, '1')
        setIntroDone(true)
        setVisible(false)
      },
    })
  }

  if (!visible) return null

  return (
    <div ref={rootRef} className="intro" role="status" aria-label="Loading the experience">
      <div className="intro-panel left" data-panel-left aria-hidden="true" />
      <div className="intro-panel right" data-panel-right aria-hidden="true" />

      <div className="intro-stage" data-stage>
        <div className="intro-particles" ref={particlesRef} aria-hidden="true">
          {particles.map((particle, index) => (
            <span
              key={index}
              className="intro-particle"
              data-particle
              style={{ left: `${particle.fromX}%`, top: `${particle.fromY}%` }}
            />
          ))}
          <svg className="intro-emblem absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" data-emblem viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <path d="M28 34L62 166L100 74L138 166L172 34" stroke="#4F8CFF" strokeWidth="3" strokeLinejoin="round" />
            <path d="M28 34L62 166L100 74L138 166L172 34" stroke="#F4F7FB" strokeWidth="0.75" opacity="0.4" transform="translate(3 -3)" />
            <circle cx="28" cy="34" r="4" fill="#F4F7FB" />
            <circle cx="172" cy="34" r="4" fill="#4F8CFF" />
          </svg>
        </div>
      </div>

      <div className="intro-bottom" data-intro-bottom>
        <div>
          <p className="eyebrow mb-3">Loading the portfolio</p>
          <span className="intro-count" ref={countRef}>0%</span>
        </div>
        <p className="text-right text-xs uppercase tracking-[0.2em] text-white/60">
          {brand.name}<br />{brand.role}
        </p>
      </div>

      <div className="intro-track" aria-hidden="true"><span data-progress /></div>
      <button type="button" className="intro-skip" onClick={skip}>Skip intro</button>
    </div>
  )
}
