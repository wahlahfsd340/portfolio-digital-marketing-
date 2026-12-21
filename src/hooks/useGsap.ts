'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'

/**
 * React-safe GSAP scope. Every tween created inside `setup` is reverted when
 * the component unmounts or its dependencies change.
 */
export function useGsapScope<T extends HTMLElement>(
  setup: (scope: T) => void | (() => void),
  deps: React.DependencyList,
) {
  const scope = useRef<T>(null)

  useLayoutEffect(() => {
    if (!scope.current) return
    const context = gsap.context(() => setup(scope.current as T), scope)
    return () => context.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}
