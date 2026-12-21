'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMotion } from '@/components/providers/MotionProvider'

export function HeroSculpture() {
  const group = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Mesh>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)
  const { activeSection, heroProgressRef } = useMotion()
  const base = useMemo(() => new THREE.Vector3(2.35, 0.15, 0), [])

  useFrame(({ pointer }, delta) => {
    if (!group.current) return
    const progress = THREE.MathUtils.clamp(heroProgressRef.current, 0, 1)
    const focus = activeSection === 'home' || activeSection === 'about' ? 0 : 1
    const targetX = base.x + focus * 1.6
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, targetX, 2.4, delta)
    group.current.position.y = base.y - pointer.y * 0.08
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, THREE.MathUtils.lerp(0.32, 1, progress), 3, delta))
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.2 + progress * Math.PI * 0.45, 2.2, delta)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.12, 2.2, delta)
    const orbitScale = THREE.MathUtils.lerp(0.38, 1, progress)
    if (inner.current) inner.current.rotation.set(progress * 0.8, progress * 1.2, 0)
    if (ringA.current) {
      ringA.current.scale.setScalar(orbitScale)
      ringA.current.rotation.set(Math.PI / 2.6, progress * 0.3, progress * 0.16)
    }
    if (ringB.current) {
      ringB.current.scale.setScalar(orbitScale)
      ringB.current.rotation.set(Math.PI / 3, -progress * 0.24, progress * 0.2)
    }
  })

  return (
    <group ref={group} position={base}>
      <mesh castShadow>
        <icosahedronGeometry args={[1.24, 1]} />
        <meshPhysicalMaterial
          color="#14213a"
          metalness={0.88}
          roughness={0.2}
          clearcoat={0.8}
          clearcoatRoughness={0.25}
          emissive="#4f8cff"
          emissiveIntensity={0.08}
          flatShading
        />
      </mesh>
      <mesh scale={1.035}>
        <icosahedronGeometry args={[1.24, 1]} />
        <meshBasicMaterial color="#4f8cff" wireframe transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <mesh ref={inner} scale={0.52}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#4f8cff" toneMapped={false} />
      </mesh>
      <mesh ref={ringA}>
        <torusGeometry args={[1.72, 0.008, 8, 96]} />
        <meshBasicMaterial color="#8fc7ff" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[2.05, 0.006, 8, 96]} />
        <meshBasicMaterial color="#f4f7fb" transparent opacity={0.2} />
      </mesh>
      <pointLight color="#4f8cff" intensity={12} distance={7} />
    </group>
  )
}
