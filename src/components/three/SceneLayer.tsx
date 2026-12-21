'use client'

import { useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { HeroSculpture } from './HeroSculpture'
import { ParticleField } from './ParticleField'
import { OrbitNodes } from './OrbitNodes'
import { WavePlane } from './WavePlane'
import { useMotion } from '@/components/providers/MotionProvider'
import { useIsDesktop } from '@/hooks/useIsDesktop'

function CameraRig() {
  const { scrollVelocity } = useMotion()
  useFrame(({ camera, pointer }, delta) => {
    const velocity = THREE.MathUtils.clamp(scrollVelocity.current * 0.04, -0.5, 0.5)
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.55, 2, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, -pointer.y * 0.35 + velocity, 2, delta)
    camera.lookAt(0, 0, 0)
  })
  return null
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[-4, 5, 4]} intensity={1.6} color="#ffffff" />
      <pointLight position={[4, 2, 3]} intensity={26} distance={16} color="#4f8cff" />
      <pointLight position={[-5, -3, -2]} intensity={14} distance={18} color="#5b5bff" />
      <ParticleField />
      <OrbitNodes />
      <HeroSculpture />
      <WavePlane />
      <CameraRig />
    </>
  )
}

export default function SceneLayer() {
  const { reducedMotion } = useMotion()
  const isDesktop = useIsDesktop()
  const [pageVisible, setPageVisible] = useState(true)

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  if (reducedMotion || !isDesktop) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-0 hidden md:block" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        frameloop={pageVisible ? 'always' : 'never'}
        camera={{ position: [0, 0, 8.5], fov: 46, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.05
        }}
      >
        <SceneContent />
      </Canvas>
    </div>
  )
}
