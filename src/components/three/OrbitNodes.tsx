'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMotion } from '@/components/providers/MotionProvider'

const NODES = 7

export function OrbitNodes() {
  const group = useRef<THREE.Group>(null)
  const nodes = useRef<Array<THREE.Mesh | null>>([])
  const { heroProgressRef } = useMotion()

  useFrame(() => {
    const progress = THREE.MathUtils.clamp(heroProgressRef.current, 0, 1)
    if (group.current) {
      group.current.rotation.y = progress * 0.22
      group.current.scale.setScalar(THREE.MathUtils.lerp(0.45, 1, progress))
    }
    nodes.current.forEach((node, index) => {
      if (!node) return
      const angle = (index / NODES) * Math.PI * 2 + progress * (0.4 + index * 0.015)
      const scale = THREE.MathUtils.lerp(0.02, 0.7, progress)
      node.position.set(Math.cos(angle) * (3.2 + index * 0.16), Math.sin(angle * 1.7) * 1.1 * progress, Math.sin(angle) * (2.4 + index * 0.12))
      node.scale.setScalar(scale)
    })
  })

  return (
    <group ref={group}>
      {Array.from({ length: NODES }).map((_, index) => (
        <mesh key={index} ref={(element) => { nodes.current[index] = element }}>
          <sphereGeometry args={[index % 3 === 0 ? 0.075 : 0.045, 12, 12]} />
          <meshBasicMaterial color={index % 2 === 0 ? '#4f8cff' : '#f4f7fb'} toneMapped={false} />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2.7, 0, 0]}>
        <torusGeometry args={[3.4, 0.004, 6, 120]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
      </mesh>
      <mesh rotation={[Math.PI / 2.1, 0.7, 0.4]}>
        <torusGeometry args={[4.1, 0.003, 6, 120]} />
        <meshBasicMaterial color="#4f8cff" transparent opacity={0.14} />
      </mesh>
    </group>
  )
}
