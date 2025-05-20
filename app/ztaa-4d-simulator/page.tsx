"use client"

import { useState, Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, XCircle } from "lucide-react"
import ZeroTrustSimulation from "@/components/zero-trust-simulation"

export default function ZTAASimulatorPage() {
  const [simulationStep, setSimulationStep] = useState(0)
  const [accessGranted, setAccessGranted] = useState<boolean | null>(null)

  const steps = [
    { id: "request", title: "Access Request", description: "User attempts to access a protected resource" },
    { id: "identity", title: "Identity Verification", description: "System verifies user identity with MFA" },
    { id: "device", title: "Device Trust", description: "System checks device security posture" },
    {
      id: "context",
      title: "Context Analysis",
      description: "System evaluates access context (time, location, behavior)",
    },
    { id: "decision", title: "Access Decision", description: "System grants or denies access based on policy" },
  ]

  const handleNextStep = () => {
    if (simulationStep < steps.length - 1) {
      setSimulationStep(simulationStep + 1)
    } else if (simulationStep === steps.length - 1) {
      // Make final decision
      setAccessGranted(Math.random() > 0.3) // 70% chance of success for demo purposes
    }
  }

  const handleReset = () => {
    setSimulationStep(0)
    setAccessGranted(null)
  }

  return (
    <div className="container max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-6">
          Zero Trust <span className="text-neon-blue">4D Simulator</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Experience a simulated Zero Trust access request in an interactive 3D environment. Watch how each security
          layer evaluates the request before granting access.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-1 order-2 lg:order-1">
          <div className="sticky top-24">
            <h2 className="font-orbitron text-2xl font-bold text-neon-blue mb-6">Simulation Steps</h2>
            <div className="space-y-4">
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`p-4 rounded-lg border transition-all ${
                    simulationStep === index
                      ? "border-neon-blue bg-neon-blue/10"
                      : simulationStep > index
                        ? "border-cyber-purple bg-cyber-purple/5"
                        : "border-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        simulationStep > index
                          ? "bg-cyber-purple/20 text-cyber-purple"
                          : simulationStep === index
                            ? "bg-neon-blue/20 text-neon-blue"
                            : "bg-gray-800 text-gray-500"
                      }`}
                    >
                      {simulationStep > index ? <CheckCircle className="w-5 h-5" /> : <span>{index + 1}</span>}
                    </div>
                    <div>
                      <h3 className="font-space-grotesk font-semibold text-white">{step.title}</h3>
                      <p className="text-gray-400 text-sm">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              {accessGranted === null ? (
                <Button
                  onClick={handleNextStep}
                  className="w-full bg-neon-blue hover:bg-neon-blue/80 text-midnight font-medium"
                >
                  {simulationStep === 0 ? "Start Simulation" : "Next Step"}
                </Button>
              ) : (
                <div className="space-y-4">
                  <div
                    className={`p-4 rounded-lg ${
                      accessGranted ? "bg-green-900/20 border border-green-500" : "bg-red-900/20 border border-red-500"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {accessGranted ? (
                        <CheckCircle className="w-6 h-6 text-green-500" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-500" />
                      )}
                      <div>
                        <h3 className="font-space-grotesk font-semibold text-white">
                          {accessGranted ? "Access Granted" : "Access Denied"}
                        </h3>
                        <p className="text-gray-300 text-sm">
                          {accessGranted
                            ? "All security checks passed. User can access the resource."
                            : "Security policy requirements not met. Access denied."}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button onClick={handleReset} className="w-full">
                    Reset Simulation
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 order-1 lg:order-2 mb-8 lg:mb-0">
          <div className="bg-midnight/30 border border-cyber-purple/20 rounded-xl overflow-hidden h-[500px] md:h-[600px]">
            <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <Environment preset="night" />
              <Suspense fallback={null}>
                <ZeroTrustSimulation step={simulationStep} totalSteps={steps.length} accessGranted={accessGranted} />
              </Suspense>
              <OrbitControls enableZoom={true} autoRotate={simulationStep === 0} autoRotateSpeed={0.5} />
            </Canvas>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Tabs defaultValue="beginner" className="w-full">
          <div className="flex justify-center mb-6">
            <TabsList className="bg-midnight/50 border border-neon-blue/20">
              <TabsTrigger
                value="beginner"
                className="data-[state=active]:bg-neon-blue data-[state=active]:text-midnight"
              >
                Beginner
              </TabsTrigger>
              <TabsTrigger
                value="intermediate"
                className="data-[state=active]:bg-cyber-purple data-[state=active]:text-white"
              >
                Intermediate
              </TabsTrigger>
              <TabsTrigger
                value="advanced"
                className="data-[state=active]:bg-glitch-red data-[state=active]:text-white"
              >
                Advanced
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="beginner">
            <Card className="bg-midnight border-neon-blue/30">
              <CardHeader>
                <CardTitle className="font-orbitron text-neon-blue">Understanding the Simulation</CardTitle>
                <CardDescription>A simple explanation of what's happening in the Zero Trust process</CardDescription>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  In this simulation, we're watching what happens when someone tries to access a protected resource
                  (like an important document or application) in a Zero Trust environment.
                </p>
                <p className="mb-4">
                  Unlike traditional security that's like a castle with a moat (hard outside, soft inside), Zero Trust
                  is like having security guards at every door inside the building too.
                </p>
                <p>The system checks:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Who you are (with multiple proofs of identity)</li>
                  <li>What device you're using (is it secure?)</li>
                  <li>Where and when you're trying to access from</li>
                  <li>If your behavior seems normal</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="intermediate">
            <Card className="bg-midnight border-cyber-purple/30">
              <CardHeader>
                <CardTitle className="font-orbitron text-cyber-purple">Technical Components</CardTitle>
                <CardDescription>The security mechanisms at work in each step</CardDescription>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  The Zero Trust access flow involves several technical components working together:
                </p>
                <ul className="list-disc pl-6 space-y-3 mt-2">
                  <li>
                    <span className="font-semibold text-white">Policy Engine (PE):</span> The central decision-making
                    component that evaluates all access requests against security policies.
                  </li>
                  <li>
                    <span className="font-semibold text-white">Policy Administrator (PA):</span> Establishes and
                    terminates connections between subjects and resources based on PE decisions.
                  </li>
                  <li>
                    <span className="font-semibold text-white">Policy Enforcement Point (PEP):</span> The gateway that
                    actually allows or blocks the connection.
                  </li>
                  <li>
                    <span className="font-semibold text-white">Continuous Diagnostics and Mitigation (CDM):</span>{" "}
                    Systems that constantly monitor device security posture.
                  </li>
                  <li>
                    <span className="font-semibold text-white">ID Management:</span> Verifies user identity through
                    multiple factors and maintains user attributes.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="advanced">
            <Card className="bg-midnight border-glitch-red/30">
              <CardHeader>
                <CardTitle className="font-orbitron text-glitch-red">Implementation Details</CardTitle>
                <CardDescription>Advanced concepts and real-world implementation considerations</CardDescription>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  Real-world Zero Trust implementations require sophisticated integration of multiple security
                  technologies:
                </p>
                <ul className="list-disc pl-6 space-y-3 mt-2">
                  <li>
                    <span className="font-semibold text-white">Dynamic Risk Assessment:</span> Access decisions
                    incorporate real-time risk scoring based on behavioral analytics, threat intelligence, and anomaly
                    detection.
                  </li>
                  <li>
                    <span className="font-semibold text-white">Policy as Code:</span> Security policies are defined as
                    code, enabling automated testing, version control, and consistent deployment across environments.
                  </li>
                  <li>
                    <span className="font-semibold text-white">Secure Access Service Edge (SASE):</span> Combines
                    network security functions with WAN capabilities to support dynamic secure access.
                  </li>
                  <li>
                    <span className="font-semibold text-white">API-based Security:</span> All components communicate via
                    well-defined APIs, enabling modular architecture and integration with existing security tools.
                  </li>
                  <li>
                    <span className="font-semibold text-white">Telemetry and Observability:</span> Comprehensive logging
                    and monitoring across all components for security analytics and compliance reporting.
                  </li>
                </ul>
                <div className="mt-4 p-4 bg-midnight/50 border border-glitch-red/20 rounded-lg">
                  <p className="text-sm font-mono">Example policy (simplified JSON):</p>
                  <pre className="text-xs mt-2 overflow-x-auto">
                    {`{
  "subject": {
    "user": "user123",
    "device": "device456",
    "location": "10.0.0.1"
  },
  "resource": "financial-app",
  "action": "read",
  "conditions": {
    "authentication": ["mfa", "certificate"],
    "device_posture": ["encrypted", "patched", "edr_active"],
    "context": {
      "time_window": ["08:00", "18:00"],
      "allowed_networks": ["corporate", "trusted_vpn"],
      "risk_score_threshold": 70
    }
  }
}`}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}
