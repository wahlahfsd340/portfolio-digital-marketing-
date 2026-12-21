'use client'

import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { useMotion } from '@/components/providers/MotionProvider'
import { useGsapScope } from '@/hooks/useGsap'
import { labItems } from '@/lib/data'
import { cn } from '@/lib/utils'

export function Lab() {
  const { reducedMotion } = useMotion()
  const scope = useGsapScope<HTMLElement>(
    (root) => {
      if (reducedMotion) return
      root.querySelectorAll<HTMLElement>('[data-lab-item]').forEach((item, index) => {
        const image = item.querySelector('img')
        gsap.fromTo(item, { clipPath: 'inset(0 0 100% 0)', y: 60 }, {
          clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.2, delay: (index % 2) * 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 90%', once: true },
        })
        if (image) {
          gsap.fromTo(image, { yPercent: -8, scale: 1.12 }, {
            yPercent: 8, scale: 1.12, ease: 'none',
            scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        }
      })
    },
    [reducedMotion],
  )

  return (
    <section id="lab" ref={scope as never} className="section" aria-label="Creative experiments">
      <div className="container">
        <SectionIntro
          index="07 /"
          label="Creative lab"
          title={'BEYOND THE\nORDINARY.'}
          highlight={['ORDINARY.']}
          description="A space for ideas that do not fit neatly into a media plan. These are illustrative studies in motion, systems and digital art direction."
        />

        <div className="lab-grid">
          {labItems.map((item, index) => (
            <article className={cn('lab-item', item.size)} data-lab-item key={item.id}>
              <div className="lab-media" style={{ aspectRatio: item.size === 'tall' ? '3/4' : item.size === 'wide' ? '16/10' : '1/1' }}>
                <Image src={item.image} alt={`${item.title} — ${item.caption}`} fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover" />
                <span className="lab-float">0{index + 1} / {item.category}</span>
              </div>
              <div className="lab-label">
                <strong>{item.title}</strong>
                <span>{item.caption}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
