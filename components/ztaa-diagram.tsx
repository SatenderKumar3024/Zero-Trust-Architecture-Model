"use client"

import { useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { User, Laptop, Server, Database, Shield, Lock, Globe } from "lucide-react"

interface ZTAADiagramProps {
  selectedComponent: string | null
}

export default function ZTAADiagram({ selectedComponent }: ZTAADiagramProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const resizeCanvas = () => {
      const parent = canvas.parentElement
      if (parent) {
        canvas.width = parent.clientWidth
        canvas.height = parent.clientHeight
      }
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Animation variables
    let animationFrameId: number
    let particles: Array<{
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      alpha: number
    }> = []

    // Create particles
    const createParticles = () => {
      particles = []
      const particleCount = 50

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          color: "#0FF",
          alpha: Math.random() * 0.5 + 0.1,
        })
      }
    }

    // Draw network lines
    const drawNetwork = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particles.forEach((particle) => {
        particle.x += particle.speedX
        particle.y += particle.speedY

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 255, 255, ${particle.alpha})`
        ctx.fill()
      })

      // Draw connections between particles
      ctx.strokeStyle = "rgba(0, 255, 255, 0.1)"
      ctx.lineWidth = 0.5

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(drawNetwork)
    }

    createParticles()
    drawNetwork()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  const getHighlightColor = (id: string) => {
    switch (id) {
      case "identity":
        return "#0FF"
      case "device":
        return "#FF5555"
      case "micro":
        return "#A020F0"
      case "least":
        return "#00FF7F"
      case "data":
        return "#FFA500"
      case "monitor":
        return "#FFFFFF"
      default:
        return "#0FF"
    }
  }

  return (
    <div className="w-full h-full relative">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <div className="relative">
          {/* Center Shield */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-midnight/80 border-4 border-neon-blue flex items-center justify-center"
          >
            <Shield className="w-12 h-12 text-neon-blue" />
          </motion.div>

          {/* Orbiting Elements */}
          <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] relative">
            {[
              { id: "identity", icon: <User />, angle: 0, distance: 150 },
              { id: "device", icon: <Laptop />, angle: 60, distance: 150 },
              { id: "micro", icon: <Server />, angle: 120, distance: 150 },
              { id: "least", icon: <Lock />, angle: 180, distance: 150 },
              { id: "data", icon: <Database />, angle: 240, distance: 150 },
              { id: "monitor", icon: <Globe />, angle: 300, distance: 150 },
            ].map((item, index) => {
              const radian = (item.angle * Math.PI) / 180
              const x = Math.cos(radian) * (item.distance * 0.5)
              const y = Math.sin(radian) * (item.distance * 0.5)

              const isSelected = selectedComponent === item.id
              const highlightColor = getHighlightColor(item.id)

              return (
                <div
                  key={item.id}
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center ${
                    isSelected ? "bg-midnight border-2" : "bg-midnight/70 border"
                  }`}
                  style={{
                    borderColor: isSelected ? highlightColor : "rgba(255,255,255,0.2)",
                    color: isSelected ? highlightColor : "white",
                    transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${isSelected ? 1.2 : 1})`,
                    transition: "all 0.3s ease",
                    filter: isSelected ? `drop-shadow(0 0 8px ${highlightColor})` : "none",
                  }}
                >
                  {item.icon}

                  {/* Connection line to center */}
                  <div
                    className="absolute left-1/2 top-1/2 w-[1px] h-[75px] origin-top"
                    style={{
                      backgroundColor: isSelected ? highlightColor : "rgba(255,255,255,0.2)",
                      transform: `rotate(${item.angle + 180}deg)`,
                      opacity: isSelected ? 1 : 0.3,
                      transition: "opacity 0.3s ease",
                    }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Component Description Overlay */}
      <AnimatePresence>
        {selectedComponent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-4 left-4 right-4 bg-midnight/90 border border-neon-blue/30 rounded-lg p-4"
          >
            <h3 className="font-space-grotesk font-bold text-neon-blue mb-1">
              {architectureComponents.find((c) => c.id === selectedComponent)?.title}
            </h3>
            <p className="text-gray-300 text-sm">
              {architectureComponents.find((c) => c.id === selectedComponent)?.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const architectureComponents = [
  {
    id: "identity",
    title: "Identity Verification",
    description:
      "Verifies user identity through multiple factors (MFA) and contextual attributes like location, device health, and behavior patterns.",
  },
  {
    id: "device",
    title: "Device Trust",
    description:
      "Ensures devices meet security standards before granting access. Includes patch level, encryption, and endpoint protection status.",
  },
  {
    id: "micro",
    title: "Microsegmentation",
    description:
      "Divides the network into secure zones, limiting access between segments and containing breaches to small areas.",
  },
  {
    id: "least",
    title: "Least Privilege Access",
    description:
      "Grants users only the minimum permissions needed to perform their job functions, reducing the attack surface.",
  },
  {
    id: "data",
    title: "Data Protection",
    description: "Secures data through encryption, classification, and access controls regardless of where it resides.",
  },
  {
    id: "monitor",
    title: "Continuous Monitoring",
    description:
      "Constantly analyzes user behavior, network traffic, and system events to detect anomalies and potential threats.",
  },
]
