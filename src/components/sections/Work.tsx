'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import { ArrowUpRight, X, Layers3, Link2 } from 'lucide-react'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { TiltCard } from '@/components/animations/TiltCard'
import { useMotion } from '@/components/providers/MotionProvider'
import { useGsapScope } from '@/hooks/useGsap'
import { projects, workFilters, type Project } from '@/lib/data'
import { cn } from '@/lib/utils'

function CaseModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { reducedMotion, lockScroll, unlockScroll } = useMotion()
  const inner = useRef<HTMLDivElement>(null)

  useEffect(() => {
    lockScroll()
    const ctx = gsap.context(() => {
      if (reducedMotion) return
      gsap.fromTo(inner.current, { y: 60, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power4.out' })
      gsap.fromTo('[data-case-block]', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, delay: 0.2 })
    }, inner)
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      ctx.revert()
      window.removeEventListener('keydown', onKey)
      unlockScroll()
    }
  }, [reducedMotion, lockScroll, unlockScroll, onClose])

  return (
    <div className="case-modal" role="dialog" aria-modal="true" aria-label={`${project.title} project slot`} onClick={onClose}>
      <div className="case-modal-inner" ref={inner} onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">Project slot / {project.index}</p>
            <h3 className="display mid-type">{project.title}</h3>
            <p className="mt-3 text-sm text-white/50">{project.industry} · {project.year}</p>
          </div>
          <button type="button" className="btn btn-icon shrink-0" onClick={onClose} aria-label="Close project slot"><X size={18} /></button>
        </div>

        <div className="case-modal-hero">
          <Image src={project.image} alt={`Placeholder artwork for ${project.title}`} width={1200} height={900} className="h-auto w-full object-cover" />
          <div>
            <p className="eyebrow mb-3">Objective</p>
            <p className="font-alt text-xl leading-snug">{project.objective}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => <span className="filter-btn" key={tag}>{tag}</span>)}
            </div>
            <p className="demo-tag mt-8"><Layers3 size={12} /> Placeholder project slot</p>
          </div>
        </div>

        <div className="case-kpis">
          {project.kpis.map((kpi) => (
            <div className="case-kpi" key={kpi.label}>
              <strong>{kpi.value}</strong>
              <span className="eyebrow mt-3 block">{kpi.label}</span>
            </div>
          ))}
        </div>

        <div data-case-block className="case-block"><p className="eyebrow">Strategy</p><p className="lead">{project.strategy}</p></div>
        <div data-case-block className="case-block"><p className="eyebrow">Execution</p><p className="lead">{project.execution}</p></div>
        <div data-case-block className="case-block">
          <p className="eyebrow">Results</p>
          <ul className="lead list-disc space-y-2 pl-5">{project.results.map((result) => <li key={result}>{result}</li>)}</ul>
        </div>

        {project.href ? (
          <a href={project.href} target="_blank" rel="noreferrer noopener" className="btn btn-solid mt-8">
            <span>View project</span>
            <ArrowUpRight size={15} />
          </a>
        ) : (
          <p className="mt-8 flex items-start gap-2 text-xs text-white/60">
            <Link2 size={14} className="mt-0.5 shrink-0 text-accent" />
            Add a verified live link in <code className="text-accent">src/lib/data.ts</code> to show a real project button here.
          </p>
        )}

        <p className="mt-6 text-xs text-white/60">
          This slot is intentionally empty. Replace the text, artwork and link with verified work before publishing.
        </p>
      </div>
    </div>
  )
}

export function Work() {
  const [filter, setFilter] = useState<string>('ALL')
  const [selected, setSelected] = useState<Project | null>(null)
  const { reducedMotion } = useMotion()
  const gridRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () => (filter === 'ALL' ? projects : projects.filter((project) => project.tags.includes(filter))),
    [filter],
  )

  const scope = useGsapScope<HTMLElement>(
    (root) => {
      if (reducedMotion) return
      const items = root.querySelectorAll('[data-work-item]')
      gsap.fromTo(items, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 82%', once: true },
      })
      root.querySelectorAll('[data-work-reveal]').forEach((mask) => {
        gsap.fromTo(mask, { scaleY: 1 }, {
          scaleY: 0, duration: 1.05, ease: 'power4.inOut',
          scrollTrigger: { trigger: mask.parentElement, start: 'top 88%', once: true },
        })
      })
    },
    [reducedMotion],
  )

  useEffect(() => {
    if (reducedMotion || !gridRef.current) return
    const items = gridRef.current.querySelectorAll('[data-work-item]')
    gsap.fromTo(items, { opacity: 0, y: 26, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.045, ease: 'power3.out' })
  }, [filter, reducedMotion])

  return (
    <section id="work" ref={scope as never} className="section" aria-label="Selected projects">
      <div className="container">
        <SectionIntro
          index="03 /"
          label="Selected projects"
          title={'THE WORK\nSPEAKS.'}
          highlight={['SPEAKS.']}
          description="Project slots ready for verified work. Add your case studies and live links in src/lib/data.ts."
        />

        <div className="filter-bar" role="group" aria-label="Filter project slots">
          {workFilters.map((item) => (
            <button
              key={item}
              type="button"
              className={cn('filter-btn', filter === item && 'active')}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="work-grid" ref={gridRef}>
          {filtered.map((project) => (
            <div className="work-item" data-work-item key={project.slug}>
              <TiltCard max={6}>
                <button type="button" className="work-card group w-full" onClick={() => setSelected(project)}>
                  <div className="work-media">
                    <Image src={project.image} alt={`Placeholder artwork for ${project.title}`} fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover" />
                    <span className="work-reveal" data-work-reveal aria-hidden="true" />
                  </div>
                  <div className="work-meta">
                    <div>
                      <span className="work-brand">{project.title}</span>
                      <p className="mt-1 text-xs text-white/60">{project.industry} · {project.year}</p>
                    </div>
                    <div>
                      <span className="work-tags">{project.tags.join(' / ')}</span>
                      <span className="mt-2 flex items-center justify-end gap-2 text-accent"><ArrowUpRight size={15} /></span>
                    </div>
                  </div>
                  <span className="demo-tag mt-3">Add your project</span>
                </button>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
      {selected && <CaseModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
