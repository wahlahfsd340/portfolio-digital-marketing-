'use client'
/* eslint-disable react-hooks/refs -- Three.js objects are intentionally held in refs for useFrame */

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMotion } from '@/components/providers/MotionProvider'

const COUNT = 850

const vertexShader = /* glsl */ `
  uniform float uProgress;
  uniform vec2 uMouse;
  attribute float aScale;
  varying float vAlpha;
  void main() {
    vec3 pos = position;
    float drift = sin(uProgress * 0.35 + pos.x * 1.7) * 0.14;
    pos.y += drift;
    pos.x += cos(uProgress * 0.28 + pos.z * 1.3) * 0.1;
    vec2 toMouse = pos.xy - uMouse * 3.5;
    float influence = 0.35 / (1.0 + dot(toMouse, toMouse));
    pos.xy += normalize(toMouse + 0.0001) * influence;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = (2.2 + aScale * 3.4) * (8.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vAlpha = 0.3 + aScale * 0.7;
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, dist);
    gl_FragColor = vec4(uColor, glow * vAlpha * 0.85);
  }
`

function createField() {
  // Seeded generator keeps the field deterministic between renders.
  let seed = 20260101
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
  const positions = new Float32Array(COUNT * 3)
  const scales = new Float32Array(COUNT)
  for (let i = 0; i < COUNT; i += 1) {
    const radius = 3 + Math.pow(random(), 0.6) * 9
    const theta = random() * Math.PI * 2
    positions[i * 3] = Math.cos(theta) * radius * 1.5
    positions[i * 3 + 1] = (random() - 0.5) * 9
    positions[i * 3 + 2] = Math.sin(theta) * radius - 4
    scales[i] = random()
  }
  return { positions, scales }
}

export function ParticleField() {
  const { heroProgressRef } = useMotion()
  const points = useRef<THREE.Points>(null)
  const field = useRef<ReturnType<typeof createField> | null>(null)
  if (!field.current) field.current = createField()
  const material = useRef<THREE.ShaderMaterial | null>(null)
  if (!material.current) {
    material.current = new THREE.ShaderMaterial({
      uniforms: {
        uProgress: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uColor: { value: new THREE.Color('#ff6b2c') },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  }

  useFrame(({ pointer }) => {
    if (!material.current) return
    const progress = THREE.MathUtils.clamp(heroProgressRef.current, 0, 1)
    material.current.uniforms.uProgress.value = progress * 8
    ;(material.current.uniforms.uMouse.value as THREE.Vector2).set(pointer.x, pointer.y)
    if (points.current) points.current.rotation.z = progress * 0.04
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[field.current!.positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[field.current!.scales, 1]} />
      </bufferGeometry>
      <primitive object={material.current} attach="material" />
    </points>
  )
}
