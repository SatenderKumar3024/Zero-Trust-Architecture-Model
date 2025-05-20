"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface CyberDividerProps {
  variant?: "primary" | "warning" | "success" | "outline" | "ghost"
  className?: string
  glitch?: boolean
  binary?: boolean
  text?: string
}

export function CyberDivider({
  variant = "primary",
  className,
  glitch = false,
  binary = false,
  text,
}: CyberDividerProps) {
  // Variant colors
  const variantColors = {
    primary: "#00FFFF",
    warning: "#FF4F4F",
    success: "#00FF7F",
    outline: "#FF00FF",
    ghost: "#888888",
  }

  const color = variantColors[variant]

  return (
    <div className={cn("relative flex items-center w-full my-6", className)}>
      {/* Left line */}
      <div className="flex-grow h-px bg-gradient-to-r from-transparent to-current" style={{ color }} />

      {/* Center element */}
      {text ? (
        <div
          className="mx-4 px-3 py-1 font-orbitron text-sm border-2 rounded-md relative overflow-hidden"
          style={{ borderColor: color, color }}
        >
          {/* Glitch effect */}
          {glitch && (
            <motion.div
              className="absolute inset-0 bg-current opacity-20"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
          )}

          {text}
        </div>
      ) : (
        <div className="mx-4 w-3 h-3 border-2 rotate-45 relative overflow-hidden" style={{ borderColor: color }}>
          {/* Glitch effect */}
          {glitch && (
            <motion.div
              className="absolute inset-0 bg-current opacity-20"
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            />
          )}
        </div>
      )}

      {/* Right line */}
      <div className="flex-grow h-px bg-gradient-to-l from-transparent to-current" style={{ color }} />

      {/* Binary code animation */}
      {binary && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-xs font-mono"
              initial={{ opacity: 0, y: -10, x: `${Math.random() * 100}%` }}
              animate={{
                opacity: [0, 1, 0],
                y: 20,
              }}
              transition={{
                duration: Math.random() * 2 + 1,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
              style={{ color, left: `${Math.random() * 100}%` }}
            >
              {Math.random() > 0.5 ? "1" : "0"}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
