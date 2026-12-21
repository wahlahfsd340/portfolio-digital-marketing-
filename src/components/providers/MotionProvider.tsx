'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { navItems } from '@/lib/data'

type MotionContextValue = {
  reducedMotion: boolean
  introDone: boolean
  setIntroDone: (value: boolean) => void
  activeSection: string
  scrollTo: (href: string) => void
  lockScroll: () => void
  unlockScroll: () => void
  scrollVelocity: React.RefObject<number>
  heroProgressRef: React.RefObject<number>
}

const MotionContext = createContext<MotionContextValue | null>(null)

export function useMotion() {
  const context = useContext(MotionContext)
  if (!context) throw new Error('useMotion must be used inside MotionProvider')
  return context
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const lenisRef = useRef<Lenis | null>(null)
  const lockCount = useRef(0)
  const scrollVelocity = useRef(0)
  const heroProgress = useRef(0)
  const pointerRaf = useRef(0)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 })
    lenisRef.current = lenis
    lenis.on('scroll', (event: { velocity?: number }) => {
      scrollVelocity.current = event.velocity ?? 0
      ScrollTrigger.update()
    })
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActiveSection(visible.target.id)
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.1, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      if (pointerRaf.current) return
      pointerRaf.current = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)
        document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`)
        pointerRaf.current = 0
      })
    }
    window.addEventListener('pointermove', onPointer, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      if (pointerRaf.current) cancelAnimationFrame(pointerRaf.current)
    }
  }, [])

  const lockScroll = useCallback(() => {
    lockCount.current += 1
    if (lockCount.current > 1) return
    lenisRef.current?.stop()
    document.documentElement.classList.add('lenis-stopped')
    document.body.style.overflow = 'hidden'
  }, [])

  const unlockScroll = useCallback(() => {
    lockCount.current = Math.max(0, lockCount.current - 1)
    if (lockCount.current > 0) return
    lenisRef.current?.start()
    document.documentElement.classList.remove('lenis-stopped')
    document.body.style.overflow = ''
  }, [])

  const scrollTo = useCallback(
    (href: string) => {
      const target = document.querySelector(href)
      if (!target) return
      if (lenisRef.current) lenisRef.current.scrollTo(target as HTMLElement, { offset: -72, duration: 1.25 })
      else target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    },
    [reducedMotion],
  )

  const value = useMemo<MotionContextValue>(
    () => ({ reducedMotion, introDone, setIntroDone, activeSection, scrollTo, lockScroll, unlockScroll, scrollVelocity, heroProgressRef: heroProgress }),
    [reducedMotion, introDone, activeSection, scrollTo, lockScroll, unlockScroll, scrollVelocity],
  )

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
}
