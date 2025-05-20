"use client"

import type React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface CyberBadgeProps {
  children: React.ReactNode
  variant?: "primary" | "warning" | "success" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  className?: string
  pulse?: boolean
  glitch?: boolean
  icon?: React.ReactNode
}

export function CyberBadge({
  children,
  variant = "primary",
  size = "md",
  className,
  pulse = false,
  glitch = false,
  icon,
}: CyberBadgeProps) {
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
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
  }

  return (
    <motion.span
      className={cn(
        "relative inline-flex items-center justify-center font-space-grotesk font-medium rounded-md border",
        sizeVariants[size],
        className,
      )}
      style={{
        borderColor: color,
        color,
        backgroundColor: `${color}10`,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Pulse effect */}
      {pulse && (
        <motion.span
          className="absolute inset-0 rounded-md"
          animate={{
            boxShadow: [`0 0 0px ${color}`, `0 0 8px ${color}`, `0 0 0px ${color}`],
          }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        />
      )}

      {/* Glitch effect */}
      {glitch && (
        <motion.span
          className="absolute inset-0 rounded-md overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.2, 0] }}
          transition={{ duration: 0.3, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
        >
          <span
            className="absolute inset-0"
            style={{
              backgroundColor: color,
              clipPath: "polygon(0 0, 100% 0, 100% 5%, 0 5%)",
              transform: "translateX(-10px)",
            }}
          />
          <span
            className="absolute inset-0"
            style={{
              backgroundColor: color,
              clipPath: "polygon(0 20%, 100% 20%, 100% 30%, 0 30%)",
              transform: "translateX(10px)",
            }}
          />
          <span
            className="absolute inset-0"
            style={{
              backgroundColor: color,
              clipPath: "polygon(0 60%, 100% 60%, 100% 70%, 0 70%)",
              transform: "translateX(-5px)",
            }}
          />
        </motion.span>
      )}

      {/* Content */}
      <span className="relative z-10 flex items-center gap-1.5">
        {icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </span>

      {/* Corner accent */}
      <span
        className="absolute top-0 right-0 w-2 h-2"
        style={{ backgroundColor: color, clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
      />
      <span
        className="absolute bottom-0 left-0 w-2 h-2"
        style={{ backgroundColor: color, clipPath: "polygon(0 100%, 0 0, 100% 100%)" }}
      />
    </motion.span>
  )
}
