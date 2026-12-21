'use client'

import { SplitReveal } from '@/components/animations/SplitReveal'
import { Reveal } from '@/components/animations/Reveal'

type Props = {
  index: string
  label: string
  title: string
  highlight?: string[]
  description?: string
  size?: 'large' | 'medium'
}

export function SectionIntro({ index, label, title, highlight, description, size = 'large' }: Props) {
  return (
    <header className="mb-10 md:mb-16">
      <Reveal>
        <div className="section-index eyebrow">
          <span>{index}</span>
          <span>{label}</span>
        </div>
      </Reveal>
      <SplitReveal
        text={title}
        as="h2"
        className={`display ${size === 'large' ? 'section-type' : 'mid-type'} max-w-[16ch]`}
        highlight={highlight}
      />
      {description && (
        <Reveal delay={0.12}>
          <p className="lead mt-7 max-w-[52ch]">{description}</p>
        </Reveal>
      )}
    </header>
  )
}
