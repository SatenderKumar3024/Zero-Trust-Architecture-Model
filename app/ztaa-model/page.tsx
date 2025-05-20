"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Lock, User, Laptop, Server, Database, Globe } from "lucide-react"
import ZTAADiagram from "@/components/ztaa-diagram"

const architectureComponents = [
  {
    id: "identity",
    title: "Identity Verification",
    icon: <User className="h-6 w-6" />,
    description:
      "Verifies user identity through multiple factors (MFA) and contextual attributes like location, device health, and behavior patterns.",
    color: "#0FF",
  },
  {
    id: "device",
    title: "Device Trust",
    icon: <Laptop className="h-6 w-6" />,
    description:
      "Ensures devices meet security standards before granting access. Includes patch level, encryption, and endpoint protection status.",
    color: "#FF5555",
  },
  {
    id: "micro",
    title: "Microsegmentation",
    icon: <Server className="h-6 w-6" />,
    description:
      "Divides the network into secure zones, limiting access between segments and containing breaches to small areas.",
    color: "#A020F0",
  },
  {
    id: "least",
    title: "Least Privilege Access",
    icon: <Lock className="h-6 w-6" />,
    description:
      "Grants users only the minimum permissions needed to perform their job functions, reducing the attack surface.",
    color: "#00FF7F",
  },
  {
    id: "data",
    title: "Data Protection",
    icon: <Database className="h-6 w-6" />,
    description: "Secures data through encryption, classification, and access controls regardless of where it resides.",
    color: "#FFA500",
  },
  {
    id: "monitor",
    title: "Continuous Monitoring",
    icon: <Globe className="h-6 w-6" />,
    description:
      "Constantly analyzes user behavior, network traffic, and system events to detect anomalies and potential threats.",
    color: "#FFFFFF",
  },
]

export default function ZTAAModelPage() {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)
  const diagramRef = useRef<HTMLDivElement>(null)

  const handleComponentClick = (id: string) => {
    setSelectedComponent(id === selectedComponent ? null : id)

    // Scroll to diagram on mobile
    if (window.innerWidth < 768) {
      diagramRef.current?.scrollIntoView({ behavior: "smooth" })
    }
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
          Zero Trust <span className="text-neon-blue">Architecture Model</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Explore the components of Zero Trust Architecture and how they work together to create a comprehensive
          security framework.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-1 order-2 lg:order-1">
          <div className="sticky top-24">
            <h2 className="font-orbitron text-2xl font-bold text-neon-blue mb-6">Core Components</h2>
            <div className="space-y-4">
              {architectureComponents.map((component) => (
                <motion.div
                  key={component.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: architectureComponents.findIndex((c) => c.id === component.id) * 0.1,
                  }}
                  onClick={() => handleComponentClick(component.id)}
                  className={`cursor-pointer p-4 rounded-lg border transition-all ${
                    selectedComponent === component.id
                      ? "border-neon-blue bg-neon-blue/10"
                      : "border-gray-700 hover:border-neon-blue/50"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-full" style={{ backgroundColor: `${component.color}20` }}>
                      {component.icon}
                    </div>
                    <h3 className="font-space-grotesk font-semibold text-white">{component.title}</h3>
                  </div>
                  <AnimatePresence>
                    {selectedComponent === component.id && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-gray-300 text-sm mt-2"
                      >
                        {component.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div ref={diagramRef} className="lg:col-span-2 order-1 lg:order-2 mb-8 lg:mb-0">
          <div className="bg-midnight/30 border border-cyber-purple/20 rounded-xl p-4 h-[500px] md:h-[600px] relative">
            <ZTAADiagram selectedComponent={selectedComponent} />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-midnight/50 border border-neon-blue/20 rounded-xl p-8 mb-16"
      >
        <h2 className="font-orbitron text-2xl font-bold text-neon-blue mb-6">NIST Zero Trust Architecture</h2>
        <p className="text-gray-300 mb-4">
          The National Institute of Standards and Technology (NIST) defines Zero Trust as an evolving set of
          cybersecurity paradigms that move defenses from static, network-based perimeters to focus on users, assets,
          and resources.
        </p>
        <p className="text-gray-300 mb-6">
          NIST Special Publication 800-207 outlines the core logical components of Zero Trust Architecture:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-300">
          <li>Policy Engine (PE): Makes and logs access decisions</li>
          <li>Policy Administrator (PA): Establishes and terminates connections between subject and resource</li>
          <li>
            Policy Enforcement Point (PEP): Enables, monitors, and terminates connections between subject and resource
          </li>
        </ul>
      </motion.div>

      <div className="text-center">
        <h2 className="font-orbitron text-2xl font-bold text-white mb-6">Ready to see Zero Trust in action?</h2>
        <Button asChild size="lg" className="bg-neon-blue hover:bg-neon-blue/80 text-midnight font-medium">
          <Link href="/ztaa-4d-simulator">
            Try the 4D Simulator
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
