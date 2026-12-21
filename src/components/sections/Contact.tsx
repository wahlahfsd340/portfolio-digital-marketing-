'use client'

import { useEffect, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { gsap } from '@/lib/gsap'
import { ArrowUpRight, Check, ChevronDown, Mail, MapPin, Phone, X, FileText } from 'lucide-react'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { Reveal } from '@/components/animations/Reveal'
import { Magnetic } from '@/components/animations/Magnetic'
import { useMotion } from '@/components/providers/MotionProvider'
import { brand, socials } from '@/lib/data'
import { contactSchema, type ContactInput, serviceOptions, budgetOptions } from '@/lib/validation'
import { cn } from '@/lib/utils'

type Status = { type: 'idle' | 'loading' | 'success' | 'error'; message: string }

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <span className="field-error" role="alert">{message}</span>
}

export function Contact() {
  const { reducedMotion, lockScroll, unlockScroll } = useMotion()
  const [status, setStatus] = useState<Status>({ type: 'idle', message: '' })
  const [drawerOpen, setDrawerOpen] = useState(false)
  const drawer = useRef<HTMLElement>(null)
  const overlay = useRef<HTMLDivElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
    defaultValues: { fullName: '', email: '', company: '', website: '', service: undefined, budget: undefined, description: '' },
  })

  const serviceValue = useWatch({ control, name: 'service' })
  const budgetValue = useWatch({ control, name: 'budget' })

  useEffect(() => {
    if (!drawerOpen) return
    lockScroll()
    const root = drawer.current
    if (root && !reducedMotion) {
      gsap.fromTo(root, { xPercent: 100 }, { xPercent: 0, duration: 0.75, ease: 'power4.out' })
      gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.5 })
    } else if (root && reducedMotion) {
      gsap.set(root, { xPercent: 0 })
      gsap.set(overlay.current, { opacity: 1 })
    }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setDrawerOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      unlockScroll()
    }
  }, [drawerOpen, reducedMotion, lockScroll, unlockScroll])

  const closeDrawer = () => {
    if (reducedMotion || !drawer.current) {
      setDrawerOpen(false)
      return
    }
    gsap.to(drawer.current, { xPercent: 100, duration: 0.5, ease: 'power3.in' })
    gsap.to(overlay.current, { opacity: 0, duration: 0.35, onComplete: () => setDrawerOpen(false) })
  }

  const onSubmit = async (values: ContactInput) => {
    setStatus({ type: 'loading', message: 'Sending your brief…' })
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const result: { ok?: boolean; message?: string } = await response.json()
      if (!response.ok || !result.ok) throw new Error(result.message || 'Something went wrong. Please try again.')
      setStatus({ type: 'success', message: result.message || 'Your brief was received.' })
      reset()
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'I could not send your brief. Please email me directly.',
      })
    }
  }

  return (
    <section id="contact" className="section" aria-label={`Contact ${brand.name}`}>
      <div className="container">
        <Reveal>
          <div className="section-index eyebrow"><span>10 /</span><span>Start something</span></div>
        </Reveal>
        <SplitReveal
          as="h2"
          text={'LET’S GROW\nSOMETHING\nWORTH NOTICING.'}
          className="display section-type"
          highlight={['NOTICING.']}
        />

        <div className="contact-layout mt-[clamp(3rem,7vw,7rem)]">
          <Reveal>
            <div>
              <p className="lead max-w-[42ch]">
                Tell me where you are and where you want to go. I will come back with a clear point of view — not a generic deck.
              </p>
              <div className="mt-10">
                <div className="contact-detail">
                  <Mail size={18} />
                  <div><p className="eyebrow mb-1">Email</p><a href={`mailto:${brand.email}`} className="hover:text-accent">{brand.email}</a></div>
                </div>
                <div className="contact-detail">
                  <Phone size={18} />
                  <div><p className="eyebrow mb-1">Phone</p><a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="hover:text-accent">{brand.phone}</a></div>
                </div>
                <div className="contact-detail">
                  <MapPin size={18} />
                  <div><p className="eyebrow mb-1">Located</p><p className="text-sm text-white/70">{brand.location}</p></div>
                </div>
                <div className="mt-6"><span className="status-pill"><i />{brand.availability}</span></div>
                <p className="mt-4 text-[0.62rem] uppercase tracking-[0.14em] text-white/50">
                  Demo contact details — replace in src/lib/data.ts
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  {socials.map((social) => (
                    <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener" className="arrow-link">
                      {social.label} <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
                <button type="button" className="btn mt-10" onClick={() => setDrawerOpen(true)}>
                  <span><FileText size={14} className="mr-2 inline" />How I scope a project</span>
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
              <p className="eyebrow mb-7">Project inquiry / all fields required except website</p>

              {status.type !== 'idle' && (
                <div className={cn('form-status', status.type === 'success' ? 'success' : status.type === 'error' ? 'error' : '')} role="status" aria-live="polite">
                  {status.type === 'loading' && <span className="spinner mr-2 inline-block align-middle" />}
                  {status.type === 'success' && <Check size={14} className="mr-2 inline align-middle" />}
                  {status.message}
                </div>
              )}

              <div className="field-row">
                <div className={cn('field', errors.fullName && 'has-error')}>
                  <input id="fullName" placeholder=" " autoComplete="name" aria-invalid={Boolean(errors.fullName)} {...register('fullName')} />
                  <label htmlFor="fullName">Full Name</label>
                  <FieldError message={errors.fullName?.message} />
                </div>
                <div className={cn('field', errors.email && 'has-error')}>
                  <input id="email" type="email" placeholder=" " autoComplete="email" aria-invalid={Boolean(errors.email)} {...register('email')} />
                  <label htmlFor="email">Email</label>
                  <FieldError message={errors.email?.message} />
                </div>
              </div>

              <div className="field-row">
                <div className={cn('field', errors.company && 'has-error')}>
                  <input id="company" placeholder=" " autoComplete="organization" aria-invalid={Boolean(errors.company)} {...register('company')} />
                  <label htmlFor="company">Company</label>
                  <FieldError message={errors.company?.message} />
                </div>
                <div className={cn('field', errors.website && 'has-error')}>
                  <input id="website" placeholder=" " autoComplete="url" aria-invalid={Boolean(errors.website)} {...register('website')} />
                  <label htmlFor="website">Website (optional)</label>
                  <FieldError message={errors.website?.message} />
                </div>
              </div>

              <div className="field-row">
                <div className={cn('field', serviceValue && 'has-value', errors.service && 'has-error')}>
                  <select id="service" aria-invalid={Boolean(errors.service)} {...register('service')}>
                    <option value="">Select a service</option>
                    {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                  <label htmlFor="service">Service Required</label>
                  <ChevronDown size={14} className="pointer-events-none absolute right-3 top-7 text-white/60" />
                  <FieldError message={errors.service?.message} />
                </div>
                <div className={cn('field', budgetValue && 'has-value', errors.budget && 'has-error')}>
                  <select id="budget" aria-invalid={Boolean(errors.budget)} {...register('budget')}>
                    <option value="">Select a range</option>
                    {budgetOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                  <label htmlFor="budget">Estimated Budget</label>
                  <ChevronDown size={14} className="pointer-events-none absolute right-3 top-7 text-white/60" />
                  <FieldError message={errors.budget?.message} />
                </div>
              </div>

              <div className={cn('field', errors.description && 'has-error')}>
                <textarea id="description" placeholder=" " aria-invalid={Boolean(errors.description)} {...register('description')} />
                <label htmlFor="description">Project Description</label>
                <FieldError message={errors.description?.message} />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-[30ch] text-[0.65rem] leading-relaxed text-white/60">
                  Your brief is validated server-side and stored securely. I never share it with third parties.
                </p>
                <Magnetic>
                  <button type="submit" className="btn btn-solid" disabled={isSubmitting || status.type === 'loading'}>
                    <span>{isSubmitting ? 'Sending…' : 'Send the brief'}</span>
                    <ArrowUpRight size={15} />
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      {drawerOpen && (
        <>
          <div ref={overlay} className="brief-overlay" onClick={closeDrawer} aria-hidden="true" style={{ visibility: 'visible' }} />
          <aside ref={drawer} className="brief-drawer" role="dialog" aria-modal="true" aria-label="Project scoping guide">
            <div className="mb-10 flex items-center justify-between">
              <p className="eyebrow">The brief drawer</p>
              <button type="button" className="btn btn-icon" onClick={closeDrawer} aria-label="Close project brief"><X size={17} /></button>
            </div>
            <h3 className="display text-4xl mb-6">GOOD BRIEFS MAKE GREAT WORK.</h3>
            <p className="lead mb-10 text-sm">
              A little context helps me give you a useful first answer. Here is what happens after you hit send.
            </p>
            {[
              ['01', 'I read it properly', 'I review every inquiry personally within one business day.'],
              ['02', 'I ask better questions', 'If I need clarity, I ask a handful of targeted questions — not a questionnaire.'],
              ['03', 'You get a point of view', 'Within two business days you receive a clear recommendation and scope.'],
              ['04', 'You get a fixed proposal', 'If the fit is right, I send a fixed proposal before any work begins.'],
            ].map(([number, title, copy]) => (
              <div key={number} className="flex gap-4 border-t border-white/10 py-5">
                <span className="text-accent text-xs">{number}</span>
                <div><h4 className="font-alt font-semibold">{title}</h4><p className="mt-1 text-sm text-white/50">{copy}</p></div>
              </div>
            ))}
            <p className="mt-10 text-xs text-white/60">Prefer email? Write to {brand.email}.</p>
          </aside>
        </>
      )}
    </section>
  )
}
