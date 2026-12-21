'use client'

import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useGsapScope } from '@/hooks/useGsap'
import { useMotion } from '@/components/providers/MotionProvider'
import { cn } from '@/lib/utils'

type Props = {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  stagger?: number
  as?: 'div' | 'section' | 'li' | 'article'
}

export function Reveal({ children, className, delay = 0, y = 42, stagger = 0, as: Tag = 'div' }: Props) {
  const { reducedMotion } = useMotion()
  const scope = useGsapScope<HTMLElement>(
    (root) => {
      if (reducedMotion) return
      const targets = stagger ? Array.from(root.children) : [root]
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: { trigger: root, start: 'top 88%', once: true },
        },
      )
      ScrollTrigger.refresh()
    },
    [reducedMotion, delay, y, stagger],
  )
  return (
    <Tag ref={scope as never} className={cn('reveal-up', className)}>
      {children}
    </Tag>
  )
}
