'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useMotion } from '@/components/providers/MotionProvider'

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const { reducedMotion } = useMotion()

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return
    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      dotX(event.clientX - 2.5)
      dotY(event.clientY - 2.5)
      ringX(event.clientX - 19)
      ringY(event.clientY - 19)
    }
    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement
      ring.current?.classList.toggle('hover', Boolean(target.closest('a, button, input, select, textarea, [role="button"]')))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
    }
  }, [reducedMotion])

  if (reducedMotion) return null
  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
