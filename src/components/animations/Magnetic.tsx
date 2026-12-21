'use client'

import { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useMotion } from '@/components/providers/MotionProvider'
import { cn } from '@/lib/utils'

export function Magnetic({ children, className, strength = 0.28 }: { children: React.ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const { reducedMotion } = useMotion()

  const onMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (reducedMotion || !ref.current) return
    const bounds = ref.current.getBoundingClientRect()
    const x = (event.clientX - (bounds.left + bounds.width / 2)) * strength
    const y = (event.clientY - (bounds.top + bounds.height / 2)) * strength
    gsap.to(ref.current, { x, y, duration: 0.45, ease: 'power3.out' })
  }

  const onLeave = () => {
    if (!ref.current) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' })
  }

  return (
    <span
      ref={ref}
      className={cn('magnetic', className)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ display: 'inline-flex' }}
    >
      {children}
    </span>
  )
}
