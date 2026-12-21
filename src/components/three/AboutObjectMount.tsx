'use client'

import dynamic from 'next/dynamic'
import { useMotion } from '@/components/providers/MotionProvider'
import { useIsDesktop } from '@/hooks/useIsDesktop'

const AboutObject = dynamic(() => import('./AboutObject'), { ssr: false })

export function AboutObjectMount() {
  const { reducedMotion } = useMotion()
  const isDesktop = useIsDesktop()
  if (reducedMotion || !isDesktop) {
    return (
      <div className="grid h-full w-full place-items-center">
        <div className="h-40 w-40 rotate-12 rounded-[38%] border border-accent/40 shadow-[0_0_80px_rgba(79,140,255,0.12)]" />
      </div>
    )
  }
  return <AboutObject />
}
