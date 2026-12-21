'use client'

import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { Reveal } from '@/components/animations/Reveal'
import { brand, toolkit } from '@/lib/data'

export function Profile() {
  return (
    <section id="profile" className="section" aria-label="Professional profile">
      <div className="container">
        <Reveal>
          <div className="section-index eyebrow"><span>08 /</span><span>One person behind the work</span></div>
        </Reveal>
        <SplitReveal
          as="h2"
          text={'ONE PERSON.\nONE STANDARD.'}
          className="display section-type"
          highlight={['STANDARD.']}
        />
        <Reveal delay={0.1}>
          <p className="lead mt-7 max-w-[52ch]">
            This is a personal portfolio — not an agency roster. I am {brand.name}, and these are the four things
            I bring to every project.
          </p>
        </Reveal>

        <div className="profile-grid mt-[clamp(3rem,7vw,7rem)]">
          <Reveal>
            <article className="profile-card profile-identity">
              <span className="profile-monogram" aria-hidden="true">WW</span>
              <p className="eyebrow mt-8">{brand.role}</p>
              <h3 className="display mid-type mt-4">{brand.name}</h3>
              <p className="mt-5 text-sm text-white/60">{brand.tagline}</p>
              <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6">
                <a href={`mailto:${brand.email}`} className="profile-contact">
                  <Mail size={15} /> {brand.email} <ArrowUpRight size={13} className="ml-auto" />
                </a>
                <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="profile-contact">
                  <Phone size={15} /> {brand.phone} <ArrowUpRight size={13} className="ml-auto" />
                </a>
              </div>
              <p className="mt-6 text-[0.62rem] uppercase tracking-[0.14em] text-white/50">
                Demo contact details — replace in src/lib/data.ts
              </p>
            </article>
          </Reveal>

          <div className="profile-list">
            {toolkit.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.08}>
                <article className="profile-card profile-item">
                  <span className="profile-number">{item.number}</span>
                  <div>
                    <h3 className="font-alt text-lg font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-2 text-sm text-white/60">{item.description}</p>
                    <p className="mt-4 text-[0.62rem] uppercase tracking-[0.14em] text-accent/80">{item.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
