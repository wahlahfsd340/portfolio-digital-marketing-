'use client'
/* eslint-disable react-hooks/refs -- Three.js objects are intentionally held in refs for useFrame */

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 1.1 + uTime * 0.65) * cos(pos.y * 1.4 - uTime * 0.42) * 0.28;
    pos.z += wave;
    vWave = wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  varying vec2 vUv;
  varying float vWave;
  void main() {
    float edge = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.65, vUv.y);
    float line = smoothstep(0.985, 1.0, sin((vUv.x + vUv.y) * 90.0) * 0.5 + 0.5);
    vec3 color = mix(vec3(0.08, 0.08, 0.1), vec3(1.0, 0.33, 0.0), line * 0.75 + max(vWave, 0.0));
    gl_FragColor = vec4(color, edge * (0.12 + line * 0.16));
  }
`

export function WavePlane() {
  const mesh = useRef<THREE.Mesh>(null)
  const material = useRef<THREE.ShaderMaterial | null>(null)
  if (!material.current) {
    material.current = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    })
  }

  useFrame(({ clock }) => {
    if (material.current) material.current.uniforms.uTime.value = clock.elapsedTime
    if (mesh.current) mesh.current.rotation.z = Math.sin(clock.elapsedTime * 0.1) * 0.05
  })

  return (
    <mesh ref={mesh} position={[0, -3.1, -2]} rotation={[-1.05, 0, 0]}>
      <planeGeometry args={[26, 12, 48, 24]} />
      <primitive object={material.current} attach="material" />
    </mesh>
  )
}
