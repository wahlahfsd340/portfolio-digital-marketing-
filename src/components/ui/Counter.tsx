'use client'

import { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useGsapScope } from '@/hooks/useGsap'
import { useMotion } from '@/components/providers/MotionProvider'
import { cn } from '@/lib/utils'

type Props = {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
  active?: boolean
}

export function Counter({ value, decimals = 0, prefix = '', suffix = '', className, active = true }: Props) {
  const { reducedMotion } = useMotion()
  const numberRef = useRef<HTMLSpanElement>(null)
  const scope = useGsapScope<HTMLSpanElement>(
    (root) => {
      const node = numberRef.current
      if (!node) return
      const format = (n: number) => `${prefix}${n.toFixed(decimals)}${suffix}`
      if (reducedMotion || !active) {
        node.textContent = format(value)
        return
      }
      const state = { n: 0 }
      node.textContent = format(0)
      gsap.to(state, {
        n: value,
        duration: 1.8,
        ease: 'power2.out',
        onUpdate: () => {
          node.textContent = format(state.n)
        },
        scrollTrigger: { trigger: root, start: 'top 90%', once: true },
      })
    },
    [value, decimals, prefix, suffix, reducedMotion, active],
  )

  return (
    <span ref={scope as never} className={cn(className)}>
      <span ref={numberRef}>{`${prefix}${value.toFixed(decimals)}${suffix}`}</span>
    </span>
  )
}
