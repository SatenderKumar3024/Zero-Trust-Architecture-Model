"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface CyberButtonProps {
  children: React.ReactNode
  variant?: "primary" | "warning" | "success" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  glitch?: boolean
  typewriter?: boolean
  onClick?: () => void
  className?: string
  disabled?: boolean
  type?: "button" | "submit" | "reset"
  icon?: React.ReactNode
  fullWidth?: boolean
}

export function CyberButton({
  children,
  variant = "primary",
  size = "md",
  glitch = false,
  typewriter = false,
  onClick,
  className,
  disabled = false,
  type = "button",
  icon,
  fullWidth = false,
}: CyberButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isClicked, setIsClicked] = useState(false)
  const [particles, setParticles] = useState<
    Array<{ x: number; y: number; size: number; color: string; angle: number; speed: number; opacity: number }>
  >([])
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [buttonText, setButtonText] = useState("")
  const [originalText] = useState(typeof children === "string" ? children : "")
  const [typewriterIndex, setTypewriterIndex] = useState(0)

  // Generate particles on click
  const generateParticles = (x: number, y: number) => {
    const newParticles = []
    const colors = ["#00FFFF", "#FF00FF", "#00FF7F", "#FF4F4F"]

    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2
      newParticles.push({
        x,
        y,
        size: Math.random() * 6 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        angle,
        speed: Math.random() * 3 + 1,
        opacity: 1,
      })
    }

    setParticles(newParticles)

    // Clear particles after animation
    setTimeout(() => {
      setParticles([])
    }, 1000)
  }

  // Handle click with particle effect
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return

    setIsClicked(true)
    setTimeout(() => setIsClicked(false), 300)

    // Get click position relative to button
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      generateParticles(x, y)
    }

    if (onClick) onClick()
  }

  // Typewriter effect
  useEffect(() => {
    if (!typewriter || !originalText) return

    if (isHovered) {
      if (typewriterIndex < originalText.length) {
        const timer = setTimeout(() => {
          setButtonText(originalText.substring(0, typewriterIndex + 1))
          setTypewriterIndex(typewriterIndex + 1)
        }, 50)
        return () => clearTimeout(timer)
      }
    } else {
      setButtonText(originalText)
      setTypewriterIndex(originalText.length)
    }
  }, [isHovered, typewriterIndex, originalText, typewriter])

  // Glitch effect
  const [glitchText, setGlitchText] = useState(typeof children === "string" ? children : "")

  useEffect(() => {
    if (!glitch || !isHovered || typeof children !== "string") return

    const originalText = children as string
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+"

    const interval = setInterval(() => {
      let newText = ""
      for (let i = 0; i < originalText.length; i++) {
        if (Math.random() > 0.7) {
          newText += chars.charAt(Math.floor(Math.random() * chars.length))
        } else {
          newText += originalText[i]
        }
      }
      setGlitchText(newText)
    }, 100)

    // Reset text after a short delay
    const timeout = setTimeout(() => {
      clearInterval(interval)
      setGlitchText(originalText)
    }, 500)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [isHovered, children, glitch])

  // Button variants
  const variantStyles = {
    primary:
      "border-neon-blue text-neon-blue hover:bg-neon-blue/10 shadow-[0_0_10px_rgba(0,255,255,0.3)] hover:shadow-[0_0_20px_rgba(0,255,255,0.5)]",
    warning:
      "border-glitch-red text-glitch-red hover:bg-glitch-red/10 shadow-[0_0_10px_rgba(255,79,79,0.3)] hover:shadow-[0_0_20px_rgba(255,79,79,0.5)]",
    success:
      "border-uv-green text-uv-green hover:bg-uv-green/10 shadow-[0_0_10px_rgba(0,255,127,0.3)] hover:shadow-[0_0_20px_rgba(0,255,127,0.5)]",
    outline:
      "border-magenta-glow text-magenta-glow hover:bg-magenta-glow/10 shadow-[0_0_10px_rgba(255,0,255,0.3)] hover:shadow-[0_0_20px_rgba(255,0,255,0.5)]",
    ghost: "border-gray-500 text-gray-300 hover:bg-gray-700/30 hover:border-gray-300",
  }

  // Button sizes
  const sizeStyles = {
    sm: "px-3 py-1 text-sm",
    md: "px-5 py-2",
    lg: "px-6 py-3 text-lg",
  }

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative overflow-hidden bg-transparent border-2 rounded-md transition-all duration-300 backdrop-blur-sm",
        variantStyles[variant],
        sizeStyles[size],
        fullWidth ? "w-full" : "",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          boxShadow: isHovered
            ? `0 0 20px 2px ${variant === "primary" ? "#00FFFF" : variant === "warning" ? "#FF4F4F" : variant === "success" ? "#00FF7F" : "#FF00FF"}`
            : `0 0 0px 0px transparent`,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Button content */}
      <div className="relative z-10 flex items-center justify-center gap-2">
        {icon && <span className={isClicked ? "scale-90 transition-transform" : ""}>{icon}</span>}
        <span>
          {glitch && isHovered ? glitchText : typewriter ? buttonText : children}
          {typewriter && isHovered && <span className="animate-blink">|</span>}
        </span>
      </div>

      {/* Click particles */}
      <AnimatePresence>
        {particles.map((particle, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full pointer-events-none"
            initial={{
              x: particle.x,
              y: particle.y,
              scale: 0,
              opacity: particle.opacity,
            }}
            animate={{
              x: particle.x + Math.cos(particle.angle) * particle.speed * 20,
              y: particle.y + Math.sin(particle.angle) * particle.speed * 20,
              scale: particle.size / 10,
              opacity: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ backgroundColor: particle.color, width: "4px", height: "4px" }}
          />
        ))}
      </AnimatePresence>

      {/* Border glow animation */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 border-2 border-transparent rounded-md"
            style={{
              background: `linear-gradient(90deg, transparent, ${variant === "primary" ? "#00FFFF" : variant === "warning" ? "#FF4F4F" : variant === "success" ? "#00FF7F" : "#FF00FF"}, transparent)`,
              backgroundSize: "200% 100%",
              animation: "shimmer 2s infinite",
              clipPath: "inset(0 0 0 0)",
            }}
          />
        </motion.div>
      )}
    </motion.button>
  )
}
