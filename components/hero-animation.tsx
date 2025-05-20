"use client"
import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Text } from "@react-three/drei"

function NetworkModel() {
  return (
    <group>
      {/* Center sphere (protected resource) */}
      <mesh position={[0, 0, 0]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#0FF" emissive="#0FF" emissiveIntensity={0.5} wireframe />
      </mesh>

      {/* Security layers */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
        <sphereGeometry args={[2, 16, 8, 0, Math.PI * 2, 0, Math.PI * 2]} />
        <meshStandardMaterial color="#0FF" transparent opacity={0.1} wireframe />
      </mesh>

      <mesh position={[0, 0, 0]} rotation={[Math.PI / 4, 0, 0]}>
        <sphereGeometry args={[2.5, 16, 8, 0, Math.PI * 2, 0, Math.PI * 2]} />
        <meshStandardMaterial color="#FF5555" transparent opacity={0.1} wireframe />
      </mesh>

      {/* Connection nodes */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const radius = 3 + Math.sin(i * 0.5) * 0.5
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = Math.cos(i * 0.7) * 1.5

        return (
          <group key={i} position={[x, y, z]}>
            <mesh>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial
                color={i % 3 === 0 ? "#A020F0" : i % 3 === 1 ? "#FF5555" : "#0FF"}
                emissive={i % 3 === 0 ? "#A020F0" : i % 3 === 1 ? "#FF5555" : "#0FF"}
                emissiveIntensity={0.5}
              />
            </mesh>
            {/* Connection line */}
            <line>
              <bufferGeometry attach="geometry">
                <bufferAttribute
                  attach="attributes-position"
                  array={new Float32Array([0, 0, 0, -x, -y, -z])}
                  count={2}
                  itemSize={3}
                />
              </bufferGeometry>
              <lineBasicMaterial
                attach="material"
                color={i % 3 === 0 ? "#A020F0" : i % 3 === 1 ? "#FF5555" : "#0FF"}
                linewidth={1}
                opacity={0.4}
                transparent
              />
            </line>
          </group>
        )
      })}

      <Text position={[0, 2.5, 0]} fontSize={0.5} color="#0FF" anchorX="center" anchorY="middle">
        ZERO TRUST ZONE
      </Text>
    </group>
  )
}

export default function HeroAnimation() {
  return (
    <div className="w-full h-full">
      <Suspense fallback={<div className="w-full h-full flex items-center justify-center">Loading 3D scene...</div>}>
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <Environment preset="night" />
          <NetworkModel />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </Suspense>
    </div>
  )
}
