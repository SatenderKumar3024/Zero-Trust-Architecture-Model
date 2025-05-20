"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface CyberProgressProps {
  value: number
  max?: number
  variant?: "primary" | "warning" | "success" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  className?: string
  showValue?: boolean
  animate?: boolean
  glitch?: boolean
  label?: string
}

export function CyberProgress({
  value,
  max = 100,
  variant = "primary",
  size = "md",
  className,
  showValue = false,
  animate = true,
  glitch = false,
  label,
}: CyberProgressProps) {
  const [currentValue, setCurrentValue] = useState(0)

  // Normalize value as percentage
  const normalizedValue = (value / max) * 100

  // Animate progress
  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => {
        setCurrentValue(normalizedValue)
      }, 300)
      return () => clearTimeout(timer)
    } else {
      setCurrentValue(normalizedValue)
    }
  }, [normalizedValue, animate])

  // Variant colors
  const variantColors = {
    primary: "#00FFFF",
    warning: "#FF4F4F",
    success: "#00FF7F",
    outline: "#FF00FF",
    ghost: "#888888",
  }

  const color = variantColors[variant]

  // Size variants
  const sizeVariants = {
    sm: {
      height: "h-1.5",
      text: "text-xs",
      label: "text-xs",
    },
    md: {
      height: "h-2.5",
      text: "text-sm",
      label: "text-sm",
    },
    lg: {
      height: "h-4",
      text: "text-base",
      label: "text-base",
    },
  }

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className={cn("text-gray-300 font-space-grotesk", sizeVariants[size].label)}>{label}</span>
          {showValue && (
            <span className={cn("font-mono", sizeVariants[size].text)} style={{ color }}>
              {Math.round(currentValue)}%
            </span>
          )}
        </div>
      )}

      <div
        className="relative w-full overflow-hidden rounded-sm bg-midnight/50 border"
        style={{ borderColor: `${color}40` }}
      >
        <motion.div
          className={cn("rounded-sm", sizeVariants[size].height)}
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${currentValue}%` }}
          transition={{ duration: animate ? 1 : 0, ease: "easeOut" }}
        />

        {/* Glitch effect */}
        {glitch && (
          <motion.div
            className={cn("absolute top-0 rounded-sm", sizeVariants[size].height)}
            style={{ backgroundColor: color, width: `${currentValue + 5}%` }}
            animate={{ opacity: [0, 0.8, 0] }}
            transition={{ duration: 0.2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
          />
        )}

        {/* Scan line effect */}
        <motion.div
          className={cn("absolute top-0 w-20 rounded-sm", sizeVariants[size].height)}
          style={{
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            opacity: 0.5,
          }}
          animate={{
            left: ["-10%", "100%"],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
          }}
        />

        {/* Tick marks */}
        <div className="absolute top-0 left-0 w-full h-full flex justify-between px-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-full w-px bg-gray-700 opacity-30" style={{ left: `${i * 25}%` }} />
          ))}
        </div>

        {!label && showValue && (
          <div className="absolute top-0 right-2 h-full flex items-center" style={{ color }}>
            <span className={cn("font-mono", sizeVariants[size].text)}>{Math.round(currentValue)}%</span>
          </div>
        )}
      </div>
    </div>
  )
}
