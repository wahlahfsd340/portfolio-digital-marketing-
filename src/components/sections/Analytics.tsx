'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { ChevronDown, TrendingUp } from 'lucide-react'
import { SectionIntro } from '@/components/ui/SectionIntro'
import { Counter } from '@/components/ui/Counter'
import { useMotion } from '@/components/providers/MotionProvider'
import { analyticsData, type AnalyticsCampaign, type AnalyticsRange } from '@/lib/data'
import { seriesToPath, cn } from '@/lib/utils'

const ranges: AnalyticsRange[] = ['7D', '30D', '90D']
const campaigns: AnalyticsCampaign[] = ['ALL CAMPAIGNS', 'ORGANIC', 'PAID MEDIA', 'SOCIAL']

export function Analytics() {
  const [range, setRange] = useState<AnalyticsRange>('30D')
  const [campaign, setCampaign] = useState<AnalyticsCampaign>('ALL CAMPAIGNS')
  const { reducedMotion } = useMotion()
  const mainPath = useRef<SVGPathElement>(null)
  const secondaryPath = useRef<SVGPathElement>(null)

  const data = analyticsData[campaign][range]
  const paths = useMemo(() => ({
    revenue: seriesToPath(data.revenue),
    traffic: seriesToPath(data.traffic),
    area: `${seriesToPath(data.revenue)} L 590 220 L 10 220 Z`,
  }), [data])

  useEffect(() => {
    if (reducedMotion) return
    ;[mainPath.current, secondaryPath.current].forEach((path, index) => {
      if (!path) return
      const length = path.getTotalLength()
      gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, {
        strokeDashoffset: 0,
        duration: 1.5 + index * 0.2,
        ease: 'power2.out',
      })
    })
  }, [paths, reducedMotion])

  const last = data.revenue.length - 1
  const kpis = [
    { label: 'Revenue', value: data.revenue[last] * 1.4, prefix: '$', suffix: 'k', decimals: 1, change: '+18.4%' },
    { label: 'Sessions', value: data.traffic[last] * 1.8, prefix: '', suffix: 'k', decimals: 1, change: '+12.7%' },
    { label: 'Conversion', value: data.conversion[last] / 2, prefix: '', suffix: '%', decimals: 1, change: '+6.2%' },
    { label: 'Blended ROAS', value: 3.2, prefix: '', suffix: '×', decimals: 1, change: '+0.4×' },
  ]

  return (
    <section id="insights" className="section" aria-label="Campaign analytics">
      <div className="container">
        <SectionIntro
          index="04 /"
          label="Measurement"
          title={'NUMBERS MAKE\nCREATIVITY\nACCOUNTABLE.'}
          highlight={['ACCOUNTABLE.']}
          size="medium"
          description="Every decision is anchored to a signal. Explore a sample dashboard showing how I connect creative output to commercial outcomes."
        />

        <div className="dashboard">
          <div className="dashboard-top">
            <div className="segmented" role="group" aria-label="Date range">
              {ranges.map((item) => (
                <button key={item} type="button" className={cn(range === item && 'active')} onClick={() => setRange(item)} aria-pressed={range === item}>
                  {item}
                </button>
              ))}
            </div>
            <div className="select-wrap">
              <select value={campaign} onChange={(event) => setCampaign(event.target.value as AnalyticsCampaign)} aria-label="Campaign selector">
                {campaigns.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <ChevronDown size={14} />
            </div>
          </div>

          <div className="dashboard-kpis">
            {kpis.map((kpi) => (
              <div className="dash-kpi" key={kpi.label}>
                <span>{kpi.label}</span>
                <strong>
                  <Counter value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} decimals={kpi.decimals} />
                  <em>{kpi.change}</em>
                </strong>
              </div>
            ))}
          </div>

          <div className="chart-area">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow">Revenue growth / {campaign.toLowerCase()}</p>
              <p className="flex items-center gap-2 text-xs text-white/50"><TrendingUp size={14} className="text-accent" /> Live-style sample data</p>
            </div>
            <svg className="chart-svg" viewBox="0 0 600 220" preserveAspectRatio="none" role="img" aria-label="Illustrative revenue growth chart">
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f8cff" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#4f8cff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g className="chart-grid">
                {[40, 90, 140, 190].map((y) => <line key={y} x1="10" x2="590" y1={y} y2={y} />)}
              </g>
              <path className="chart-area-fill" d={paths.area} />
              <path ref={secondaryPath} className="chart-path-secondary" d={paths.traffic} />
              <path ref={mainPath} className="chart-path-main" d={paths.revenue} />
            </svg>
            <div className="chart-labels">
              {data.labels.filter(Boolean).map((label, index) => <span key={`${label}-${index}`}>{label}</span>)}
            </div>
          </div>

          <p className="demo-note">
            <span className="text-accent">●</span> Illustrative demo data for interface demonstration only — connect your analytics source to show verified performance.
          </p>
        </div>
      </div>
    </section>
  )
}
