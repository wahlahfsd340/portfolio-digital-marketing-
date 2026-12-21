'use client'

import dynamic from 'next/dynamic'

const SceneLayer = dynamic(() => import('./SceneLayer'), { ssr: false })

export function SceneMount() {
  return <SceneLayer />
}
