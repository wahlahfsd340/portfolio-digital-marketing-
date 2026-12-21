'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function ObjectCore() {
  const mesh = useRef<THREE.Mesh>(null)
  const wire = useRef<THREE.Mesh>(null)

  useFrame(({ pointer, clock }) => {
    const t = clock.elapsedTime
    if (mesh.current) {
      mesh.current.rotation.y = THREE.MathUtils.damp(mesh.current.rotation.y, pointer.x * 1.1 + t * 0.12, 2, 0.016)
      mesh.current.rotation.x = THREE.MathUtils.damp(mesh.current.rotation.x, -pointer.y * 0.9 + Math.sin(t * 0.4) * 0.2, 2, 0.016)
    }
    if (wire.current) wire.current.rotation.set(-t * 0.1, t * 0.16, 0)
  })

  return (
    <group>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[0.95, 0.29, 160, 20, 2, 3]} />
        <meshPhysicalMaterial
          color="#1b2a45"
          metalness={0.9}
          roughness={0.24}
          clearcoat={0.9}
          emissive="#4f8cff"
          emissiveIntensity={0.14}
        />
      </mesh>
      <mesh ref={wire} scale={1.3}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#4f8cff" wireframe transparent opacity={0.12} depthWrite={false} />
      </mesh>
    </group>
  )
}

export default function AboutObject() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 3, 4]} intensity={22} distance={12} color="#4f8cff" />
      <pointLight position={[-3, -2, 2]} intensity={10} distance={12} color="#ffffff" />
      <ObjectCore />
    </Canvas>
  )
}
