"use client"

import { useRef, useState, useEffect } from "react"
import { useFrame } from "@react-three/fiber"
import { Html } from "@react-three/drei"
import { Progress } from "@/components/ui/progress"
import { Shield, User, Laptop, Server, CheckCircle, XCircle } from "lucide-react"
import type * as THREE from "three"

interface ZeroTrustSimulationProps {
  step: number
  totalSteps: number
  accessGranted: boolean | null
}

export default function ZeroTrustSimulation({ step, totalSteps, accessGranted }: ZeroTrustSimulationProps) {
  const [progress, setProgress] = useState(0)
  const [verificationComplete, setVerificationComplete] = useState(false)

  useEffect(() => {
    if (step < totalSteps) {
      setProgress(0)
      setVerificationComplete(false)

      const timer = setTimeout(() => {
        setVerificationComplete(true)
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [step, totalSteps])

  useFrame(() => {
    if (step < totalSteps && !verificationComplete && progress < 100) {
      setProgress((prev) => Math.min(prev + 1, 100))
    }
  })

  // Center sphere (protected resource)
  const resourceRef = useRef<THREE.Mesh>(null)

  // User node
  const userRef = useRef<THREE.Group>(null)

  // Security layers
  const layer1Ref = useRef<THREE.Mesh>(null)
  const layer2Ref = useRef<THREE.Mesh>(null)
  const layer3Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    // Rotate the resource
    if (resourceRef.current) {
      resourceRef.current.rotation.y = time * 0.2
    }

    // Rotate the security layers
    if (layer1Ref.current) {
      layer1Ref.current.rotation.z = time * 0.1
      layer1Ref.current.rotation.x = Math.sin(time * 0.3) * 0.2
    }

    if (layer2Ref.current) {
      layer2Ref.current.rotation.z = -time * 0.15
      layer2Ref.current.rotation.x = Math.cos(time * 0.2) * 0.3
    }

    if (layer3Ref.current) {
      layer3Ref.current.rotation.z = time * 0.2
      layer3Ref.current.rotation.y = Math.sin(time * 0.4) * 0.2
    }
  })

  // Get step-specific data
  const getStepData = () => {
    switch (step) {
      case 0:
        return {
          title: "Access Request Initiated",
          description: "User is attempting to access a protected resource",
          icon: <User className="h-6 w-6 text-neon-blue" />,
        }
      case 1:
        return {
          title: "Identity Verification",
          description: "Verifying user identity with multi-factor authentication",
          icon: <User className="h-6 w-6 text-neon-blue" />,
        }
      case 2:
        return {
          title: "Device Trust Verification",
          description: "Checking device security posture and compliance",
          icon: <Laptop className="h-6 w-6 text-glitch-red" />,
        }
      case 3:
        return {
          title: "Context Analysis",
          description: "Evaluating access context (time, location, behavior)",
          icon: <Server className="h-6 w-6 text-cyber-purple" />,
        }
      case 4:
        return {
          title: "Policy Evaluation",
          description: "Applying security policies to make access decision",
          icon: <Shield className="h-6 w-6 text-uv-green" />,
        }
      default:
        return {
          title: "Zero Trust Access Control",
          description: "Secure by default, verify explicitly",
          icon: <Shield className="h-6 w-6 text-neon-blue" />,
        }
    }
  }

  const stepData = getStepData()

  return (
    <group>
      {/* Protected Resource (center) */}
      <mesh
        ref={resourceRef}
        position={[0, 0, 0]}
        scale={accessGranted === true ? 1.2 : accessGranted === false ? 0.8 : 1}
      >
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={accessGranted === true ? "#00FF7F" : accessGranted === false ? "#FF5555" : "#0FF"}
          emissive={accessGranted === true ? "#00FF7F" : accessGranted === false ? "#FF5555" : "#0FF"}
          emissiveIntensity={1}
          roughness={0.3}
          metalness={0.8}
        />

        <Html position={[0, 2, 0]} center>
          <div className="bg-midnight/90 border border-neon-blue/30 rounded-lg p-3 w-[200px] text-center">
            <p className="text-neon-blue font-semibold">Protected Resource</p>
          </div>
        </Html>
      </mesh>

      {/* Security Layers */}
      <mesh ref={layer1Ref} position={[0, 0, 0]} scale={step >= 1 ? 1 : 0.9}>
        <sphereGeometry args={[2, 32, 16, 0, Math.PI * 2, 0, Math.PI * 2]} />
        <meshStandardMaterial color="#0FF" transparent opacity={step >= 1 ? 0.1 : 0.03} wireframe />
      </mesh>

      <mesh ref={layer2Ref} position={[0, 0, 0]} scale={step >= 2 ? 1 : 0.9}>
        <sphereGeometry args={[3, 32, 16, 0, Math.PI * 2, 0, Math.PI * 2]} />
        <meshStandardMaterial color="#FF5555" transparent opacity={step >= 2 ? 0.1 : 0.03} wireframe />
      </mesh>

      <mesh ref={layer3Ref} position={[0, 0, 0]} scale={step >= 3 ? 1 : 0.9}>
        <sphereGeometry args={[4, 32, 16, 0, Math.PI * 2, 0, Math.PI * 2]} />
        <meshStandardMaterial color="#A020F0" transparent opacity={step >= 3 ? 0.1 : 0.03} wireframe />
      </mesh>

      {/* User trying to access (outside) */}
      <group ref={userRef} position={[accessGranted === true ? 0 : accessGranted === false ? -8 : -6, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.5} />
        </mesh>

        <Html position={[0, 1, 0]} center>
          <div className="bg-midnight/90 border border-white/30 rounded-lg p-3 w-[120px] text-center">
            <p className="text-white font-semibold">User</p>
          </div>
        </Html>
      </group>

      {/* Status Panel */}
      <Html position={[0, -3, 0]} center>
        <div className="bg-midnight/90 border border-neon-blue/30 rounded-lg p-4 w-[300px]">
          <div className="flex items-center gap-3 mb-3">
            {stepData.icon}
            <div>
              <h3 className="text-white font-semibold">{stepData.title}</h3>
              <p className="text-gray-300 text-xs">{stepData.description}</p>
            </div>
          </div>

          {step < totalSteps && (
            <div className="space-y-2">
              <Progress value={progress} className="h-2" />
              <div className="flex justify-between text-xs text-gray-400">
                <span>Verifying...</span>
                <span>{progress}%</span>
              </div>
            </div>
          )}

          {accessGranted !== null && (
            <div className={`mt-2 flex items-center gap-2 ${accessGranted ? "text-green-500" : "text-red-500"}`}>
              {accessGranted ? (
                <>
                  <CheckCircle className="h-5 w-5" />
                  <span>Access Granted</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5" />
                  <span>Access Denied</span>
                </>
              )}
            </div>
          )}
        </div>
      </Html>
    </group>
  )
}
