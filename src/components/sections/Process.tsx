'use client'

import { useState } from 'react'
import { gsap } from '@/lib/gsap'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { useMotion } from '@/components/providers/MotionProvider'
import { useGsapScope } from '@/hooks/useGsap'
import { processStages, type ProcessStage } from '@/lib/data'
import { cn } from '@/lib/utils'

function ProcessScene({ kind }: { kind: ProcessStage['visual'] }) {
  if (kind === 'discover') {
    return (
      <svg viewBox="0 0 300 300" fill="none" aria-hidden="true">
        <circle cx="150" cy="150" r="105" stroke="rgba(250,250,250,0.15)" />
        <circle cx="150" cy="150" r="68" stroke="rgba(79,140,255,0.55)" strokeDasharray="6 10" />
        <circle cx="150" cy="150" r="28" fill="#4f8cff" opacity="0.85" />
        <path d="M150 20V280M20 150H280" stroke="rgba(250,250,250,0.08)" />
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={150 + Math.cos(i) * 105} cy={150 + Math.sin(i * 1.7) * 105} r="4" fill="#f4f7fb" />)}
      </svg>
    )
  }
  if (kind === 'strategize') {
    return (
      <svg viewBox="0 0 300 300" fill="none" aria-hidden="true">
        <path d="M40 250L100 170L150 195L215 90L265 45" stroke="#4f8cff" strokeWidth="2" />
        {[250, 170, 195, 90, 45].map((y, i) => <circle key={i} cx={[40, 100, 150, 215, 265][i]} cy={y} r="6" fill={i === 4 ? '#4f8cff' : '#f4f7fb'} />)}
        {[60, 110, 160, 210].map((y) => <line key={y} x1="30" x2="270" y1={y} y2={y} stroke="rgba(250,250,250,0.07)" />)}
      </svg>
    )
  }
  if (kind === 'create') {
    return (
      <svg viewBox="0 0 300 300" fill="none" aria-hidden="true">
        <rect x="50" y="50" width="200" height="200" stroke="rgba(250,250,250,0.18)" transform="rotate(12 150 150)" />
        <rect x="70" y="70" width="160" height="160" fill="#4f8cff" opacity="0.18" transform="rotate(-8 150 150)" />
        <circle cx="150" cy="150" r="62" stroke="#4f8cff" strokeWidth="1.5" />
        <path d="M118 150h64M150 118v64" stroke="#f4f7fb" strokeWidth="2" />
      </svg>
    )
  }
  if (kind === 'execute') {
    return (
      <svg viewBox="0 0 300 300" fill="none" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M30 ${80 + i * 48}H270`} stroke={i === 1 ? '#4f8cff' : 'rgba(250,250,250,0.12)'} strokeWidth={i === 1 ? 2 : 1} />)}
        <circle cx="90" cy="128" r="9" fill="#4f8cff" />
        <circle cx="180" cy="128" r="6" fill="#f4f7fb" />
        <circle cx="230" cy="128" r="4" fill="#f4f7fb" opacity="0.5" />
        <path d="M90 128L180 128L230 128" stroke="#4f8cff" strokeDasharray="4 6" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 300 300" fill="none" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={150 - i * 22} y={150 - i * 22} width={i * 44} height={i * 44} stroke={i === 5 ? '#4f8cff' : 'rgba(250,250,250,0.12)'} opacity={1 - i * 0.1} />
      ))}
      <circle cx="150" cy="150" r="8" fill="#4f8cff" />
    </svg>
  )
}

export function Process() {
  const [active, setActive] = useState(0)
  const { reducedMotion } = useMotion()
  const scope = useGsapScope<HTMLElement>(
    (root) => {
      const wrapper = root.querySelector<HTMLElement>('[data-process-track]')
      const bar = root.querySelector<HTMLElement>('[data-process-bar]')
      if (!wrapper) return
      gsap.fromTo(root.querySelectorAll('[data-process-index]'), { opacity: 0, y: 16 }, {
        opacity: 1, y: 0, stagger: 0.08, duration: 0.8,
        scrollTrigger: { trigger: root, start: 'top 80%', once: true },
      })
      gsap.to(bar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const index = Math.min(processStages.length - 1, Math.floor(self.progress * processStages.length))
            setActive(index)
          },
        },
      })
      if (reducedMotion) return
      gsap.fromTo(root.querySelector('[data-process-title]'), { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, scrollTrigger: { trigger: root, start: 'top 75%', once: true },
      })
    },
    [reducedMotion],
  )

  const current = processStages[active]

  return (
    <section id="process" ref={scope as never} className="section pt-0" aria-label="My process">
      <div className="container pt-[clamp(6rem,12vw,12rem)]">
        <SectionIntro
          index="05 /"
          label="How I work"
          title={'A SYSTEM FOR\nMOMENTUM.'}
          highlight={['MOMENTUM.']}
          description="Five stages, one continuous loop of learning. Scroll to move through the way I take a project from insight to scale."
        />
      </div>

      <div className="process-scroll-space" data-process-track>
        <div className="container process-sticky">
          <div className="process-left">
            <p className="eyebrow mb-6" data-process-title>The process / 0{active + 1} of 05</p>
            <div className="mb-8 flex flex-wrap gap-2">
              {processStages.map((stage, index) => (
                <span
                  key={stage.number}
                  data-process-index
                  className={cn('border-b py-2 text-[0.65rem] tracking-[0.16em] transition-colors duration-300', index === active ? 'border-accent text-accent' : 'border-white/10 text-white/60')}
                >
                  {stage.number}
                </span>
              ))}
            </div>
            <div className="relative min-h-[160px]">
              {processStages.map((stage, index) => (
                <div key={stage.number} className={cn('process-stage', index === active && 'active')} aria-hidden={index !== active}>
                  <h3 className="process-title">{stage.title}</h3>
                  <p className="lead mt-5">{stage.description}</p>
                  <p className="mt-2 max-w-[46ch] text-sm text-white/60">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="process-right">
            {processStages.map((stage, index) => (
              <div key={stage.number} className={cn('process-scene', index === active && 'active')} aria-hidden={index !== active}>
                <ProcessScene kind={stage.visual} />
              </div>
            ))}
          </div>
          <div className="process-progress"><span data-process-bar /></div>
        </div>
      </div>
      <div className="container mt-10 text-right text-[0.62rem] uppercase tracking-[0.16em] text-white/60">
        Currently viewing: {current?.title}
      </div>
    </section>
  )
}
