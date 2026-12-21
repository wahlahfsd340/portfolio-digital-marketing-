'use client'

import { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useMotion } from '@/components/providers/MotionProvider'
import { cn } from '@/lib/utils'

export function TiltCard({ children, className, max = 8 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { reducedMotion } = useMotion()

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return
    const bounds = ref.current.getBoundingClientRect()
    const px = (event.clientX - bounds.left) / bounds.width - 0.5
    const py = (event.clientY - bounds.top) / bounds.height - 0.5
    gsap.to(ref.current, {
      rotateY: px * max * 2,
      rotateX: -py * max * 2,
      transformPerspective: 1000,
      duration: 0.6,
      ease: 'power3.out',
    })
    ref.current.style.setProperty('--card-x', `${(px + 0.5) * 100}%`)
    ref.current.style.setProperty('--card-y', `${(py + 0.5) * 100}%`)
  }

  const leave = () => {
    if (!ref.current) return
    gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.9, ease: 'power3.out' })
  }

  return (
    <div ref={ref} className={cn(className)} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  )
}
