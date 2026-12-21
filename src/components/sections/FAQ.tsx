'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { Plus } from 'lucide-react'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { useMotion } from '@/components/providers/MotionProvider'
import { faqs } from '@/lib/data'
import { cn } from '@/lib/utils'

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  const answers = useRef<Array<HTMLDivElement | null>>([])
  const first = useRef(true)
  const { reducedMotion } = useMotion()

  useEffect(() => {
    answers.current.forEach((node, index) => {
      if (!node) return
      if (first.current || reducedMotion) {
        gsap.set(node, { height: index === open ? 'auto' : 0, opacity: index === open ? 1 : 0 })
        return
      }
      gsap.to(node, {
        height: index === open ? 'auto' : 0,
        opacity: index === open ? 1 : 0,
        duration: 0.55,
        ease: 'power3.inOut',
      })
    })
    first.current = false
  }, [open, reducedMotion])

  return (
    <section id="faq" className="section" aria-label="Frequently asked questions">
      <div className="container faq-layout">
        <div>
          <SectionIntro
            index="09 /"
            label="Good questions"
            title={'THE\nDETAILS.'}
            highlight={['DETAILS.']}
            size="medium"
          />
        </div>
        <div>
          {faqs.map((faq, index) => (
            <div
              className={cn('faq-item', open === index && 'active')}
              key={faq.question}
              onMouseEnter={() => setOpen(index)}
              onFocus={() => setOpen(index)}
            >
              <h3>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpen(open === index ? null : index)}
                  aria-expanded={open === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon"><Plus size={16} /></span>
                </button>
              </h3>
              <div className="faq-answer" id={`faq-answer-${index}`} ref={(element) => { answers.current[index] = element }}>
                <p className="faq-answer-inner">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
