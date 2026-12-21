import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// One registration point keeps ScrollTrigger bound to the same GSAP core in
// every client module (important with Next.js chunk splitting).
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export { gsap, ScrollTrigger }
