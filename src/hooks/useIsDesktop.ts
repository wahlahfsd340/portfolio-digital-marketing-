'use client'

import { useEffect, useState } from 'react'

const QUERY = '(min-width: 768px)'

/** Mounts WebGL only when the viewport can actually show it. */
export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const update = () => setIsDesktop(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return isDesktop
}
