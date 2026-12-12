import { Float, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

function DataOrbit() {
  const group = useRef<Group>(null)

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.08
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.06
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.25}>
      <group ref={group} rotation={[0.12, -0.35, 0]}>
        <RoundedBox args={[3.5, 2.25, 0.18]} radius={0.12} smoothness={4}>
          <meshPhysicalMaterial
            color="#102941"
            roughness={0.22}
            metalness={0.15}
            transparent
            opacity={0.82}
          />
        </RoundedBox>

        {[[-1.25, 0.55], [-0.42, 0.55], [0.42, 0.55], [1.25, 0.55]].map(([x, y], index) => (
          <mesh key={index} position={[x, y, 0.14]}>
            <cylinderGeometry args={[0.08, 0.08, 0.28, 16]} />
            <meshStandardMaterial color={index === 3 ? '#41d7ff' : '#7fcfe8'} />
          </mesh>
        ))}

        {[
          [-1.2, -0.55, 0.32],
          [-0.55, -0.48, 0.7],
          [0.1, -0.28, 0.5],
          [0.75, -0.58, 0.88],
          [1.25, -0.2, 0.62],
        ].map(([x, y, z], index) => (
          <mesh key={index} position={[x, y, 0.16]}>
            <boxGeometry args={[0.42, z, 0.08]} />
            <meshStandardMaterial color={index === 3 ? '#41d7ff' : '#4ba1c1'} />
          </mesh>
        ))}

        {[
          [-2.15, 0.95, 0],
          [2.05, 0.82, 0.08],
          [-1.75, -1.15, 0],
          [1.82, -1.05, -0.05],
        ].map(([x, y, z], index) => (
          <mesh key={index} position={[x, y, z]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial color="#71defa" emissive="#1c7f9c" emissiveIntensity={0.35} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

export default function HeroScene() {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 4, 5]} intensity={1.8} color="#baf2ff" />
        <pointLight position={[-3, -2, 3]} intensity={0.8} color="#41d7ff" />
        <DataOrbit />
      </Canvas>
    </div>
  )
}
