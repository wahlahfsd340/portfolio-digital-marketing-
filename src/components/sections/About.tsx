'use client'

import { SplitReveal } from '@/components/animations/SplitReveal'
import { Reveal } from '@/components/animations/Reveal'
import { Counter } from '@/components/ui/Counter'
import { AboutObjectMount } from '@/components/three/AboutObjectMount'
import { brand, manifesto } from '@/lib/data'

const stats = [
  { value: 12, suffix: '+', label: 'Years in practice' },
  { value: 240, suffix: '+', label: 'Campaigns delivered' },
  { value: 18, suffix: '', label: 'Markets activated' },
  { value: 3.2, suffix: '×', label: 'Average growth lift', decimals: 1 },
]

export function About() {
  return (
    <section id="about" className="section" aria-label={`About ${brand.name}`}>
      <div className="container">
        <Reveal>
          <div className="section-index eyebrow"><span>01 /</span><span>About me</span></div>
        </Reveal>

        <div className="about-grid">
          <div>
            <SplitReveal
              as="h2"
              text={"I DON'T JUST\nMARKET BRANDS.\nI MAKE THEM\nIMPOSSIBLE TO IGNORE."}
              className="display about-statement"
              highlight={['IGNORE.']}
              stagger={0.012}
            />
          </div>

          <div className="about-aside">
            <Reveal>
              <p className="eyebrow mb-4">Who I am</p>
              <p className="lead mb-8">
                I&apos;m {brand.name}, a {brand.role.toLowerCase()} focused on practical growth. I combine
                strategy, creative and performance into one clear system — then turn attention into measurable revenue.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="eyebrow mb-4">What I believe</p>
              <p className="lead mb-8">
                Great marketing is not a department. It is the discipline of making every signal a brand
                sends — from a search result to a single frame of motion — impossible to overlook.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="eyebrow mb-4">How I work</p>
              <p className="lead">
                I stay close to the numbers and close to the craft. Every recommendation has a reason,
                every experiment has a decision rule, and every result has a next step.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-[clamp(4rem,9vw,9rem)] grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <Reveal>
            <div>
              <p className="eyebrow mb-5">The working principles</p>
              <div>
                {manifesto.map((line, index) => (
                  <div className="manifesto-row" key={line}>
                    <span>0{index + 1}</span>{line}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="about-object">
              <AboutObjectMount />
            </div>
          </Reveal>
        </div>

        <div className="stat-grid">
          {stats.map((stat) => (
            <div className="stat-cell" key={stat.label}>
              <strong>
                <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
              </strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[0.62rem] uppercase tracking-[0.16em] text-white/60">
          Illustrative portfolio figures — replace with verified data.
        </p>
      </div>
    </section>
  )
}
