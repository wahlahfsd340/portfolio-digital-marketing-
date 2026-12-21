'use client'

import { useMemo } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useGsapScope } from '@/hooks/useGsap'
import { useMotion } from '@/components/providers/MotionProvider'
import { cn } from '@/lib/utils'

type Props = {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  className?: string
  highlight?: string[]
  play?: boolean
  stagger?: number
  trigger?: boolean
  delay?: number
}

/** Custom character/word splitter — no paid GSAP SplitText plugin required. */
export function SplitReveal({
  text,
  as: Tag = 'h2',
  className,
  highlight = [],
  play,
  stagger = 0.018,
  trigger = true,
  delay = 0,
}: Props) {
  const { reducedMotion, introDone } = useMotion()
  const shouldPlay = play ?? introDone
  const lines = useMemo(() => text.split('\n'), [text])

  const scope = useGsapScope<HTMLElement>(
    (root) => {
      if (reducedMotion) {
        gsap.set(root.querySelectorAll('[data-char]'), { yPercent: 0, rotationX: 0, opacity: 1 })
        return
      }
      const chars = root.querySelectorAll<HTMLElement>('[data-char]')
      gsap.set(chars, { yPercent: 115, rotationX: -65, opacity: 0 })

      const run = () =>
        gsap.to(chars, {
          yPercent: 0,
          rotationX: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power4.out',
          stagger: { each: stagger, from: 'start' },
          delay,
        })

      if (shouldPlay) {
        run()
      } else if (trigger) {
        ScrollTrigger.create({ trigger: root, start: 'top 85%', once: true, onEnter: run })
      }
    },
    [text, reducedMotion, shouldPlay, stagger, trigger, delay],
  )

  return (
    <Tag
      ref={scope as React.Ref<never>}
      className={cn(className)}
      aria-label={text.replace(/\n/g, ' ')}
      style={{ perspective: 900 }}
    >
      {lines.map((line, lineIndex) => (
        <span className="hero-line" key={`${line}-${lineIndex}`} aria-hidden="true">
          {line.split(' ').map((word, wordIndex) => {
            const clean = word.replace(/[^A-Za-z]/g, '').toUpperCase()
            const isHighlight = highlight.some((item) => item.toUpperCase() === clean)
            return (
              <span className="hero-word" key={`${word}-${wordIndex}`}>
                {word.split('').map((char, charIndex) => (
                  <span
                    className={cn('hero-char', isHighlight && 'text-accent')}
                    data-char
                    key={`${char}-${charIndex}`}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}
