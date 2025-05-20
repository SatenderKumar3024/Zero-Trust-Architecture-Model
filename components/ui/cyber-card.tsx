"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface CyberCardProps {
  children: React.ReactNode
  variant?: "primary" | "warning" | "success" | "outline" | "ghost"
  className?: string
  expandable?: boolean
  expanded?: boolean
  onToggle?: () => void
  title?: React.ReactNode
  subtitle?: React.ReactNode
  icon?: React.ReactNode
  glowOnHover?: boolean
  cornerAccent?: boolean
}

export function CyberCard({
  children,
  variant = "primary",
  className,
  expandable = false,
  expanded = false,
  onToggle,
  title,
  subtitle,
  icon,
  glowOnHover = true,
  cornerAccent = true,
}: CyberCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isExpanded, setIsExpanded] = useState(expanded)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleToggle = () => {
    if (expandable) {
      if (onToggle) {
        onToggle()
      } else {
        setIsExpanded(!isExpanded)
      }
    }
  }

  // Card variants
  const variantStyles = {
    primary: "border-neon-blue bg-midnight/80",
    warning: "border-glitch-red bg-midnight/80",
    success: "border-uv-green bg-midnight/80",
    outline: "border-magenta-glow bg-midnight/80",
    ghost: "border-gray-700 bg-midnight/60",
  }

  const variantGlow = {
    primary: "rgba(0, 255, 255, 0.3)",
    warning: "rgba(255, 79, 79, 0.3)",
    success: "rgba(0, 255, 127, 0.3)",
    outline: "rgba(255, 0, 255, 0.3)",
    ghost: "rgba(100, 100, 100, 0.2)",
  }

  const variantColor = {
    primary: "#00FFFF",
    warning: "#FF4F4F",
    success: "#00FF7F",
    outline: "#FF00FF",
    ghost: "#888888",
  }

  return (
    <motion.div
      ref={cardRef}
      className={cn(
        "relative overflow-hidden border rounded-lg backdrop-blur-sm transition-all duration-300",
        variantStyles[variant],
        expandable ? "cursor-pointer" : "",
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleToggle}
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        boxShadow: isHovered && glowOnHover ? `0 0 20px 2px ${variantGlow[variant]}` : "none",
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Corner accent */}
      {cornerAccent && (
        <>
          <div className="absolute top-0 right-0 w-8 h-8">
            <div
              className="absolute top-0 right-0 w-16 h-1"
              style={{ backgroundColor: variantColor[variant], transform: "rotate(-45deg) translateX(2px)" }}
            />
            <div
              className="absolute top-0 right-0 h-16 w-1"
              style={{ backgroundColor: variantColor[variant], transform: "rotate(-45deg) translateY(2px)" }}
            />
          </div>
          <div className="absolute bottom-0 left-0 w-8 h-8">
            <div
              className="absolute bottom-0 left-0 w-16 h-1"
              style={{ backgroundColor: variantColor[variant], transform: "rotate(-45deg) translateX(-2px)" }}
            />
            <div
              className="absolute bottom-0 left-0 h-16 w-1"
              style={{ backgroundColor: variantColor[variant], transform: "rotate(-45deg) translateY(-2px)" }}
            />
          </div>
        </>
      )}

      {/* Card header if title exists */}
      {title && (
        <div className="flex items-center p-4 border-b" style={{ borderColor: variantColor[variant] + "40" }}>
          {icon && <div className="mr-3">{icon}</div>}
          <div>
            <h3 className="font-space-grotesk font-bold" style={{ color: variantColor[variant] }}>
              {title}
            </h3>
            {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
          </div>
          {expandable && (
            <div className="ml-auto">
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="w-6 h-6 flex items-center justify-center"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ stroke: variantColor[variant] }}
                >
                  <path d="M2 4L6 8L10 4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>
            </div>
          )}
        </div>
      )}

      {/* Card content */}
      <AnimatePresence initial={false}>
        {(!expandable || isExpanded) && (
          <motion.div
            initial={expandable ? { height: 0, opacity: 0 } : false}
            animate={expandable ? { height: "auto", opacity: 1 } : { opacity: 1 }}
            exit={expandable ? { height: 0, opacity: 0 } : false}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className={title ? "p-4" : "p-4"}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Border glow animation */}
      {isHovered && glowOnHover && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 border rounded-lg"
            style={{
              background: `linear-gradient(90deg, transparent, ${variantColor[variant]}, transparent)`,
              backgroundSize: "200% 100%",
              animation: "shimmer 2s infinite",
              clipPath: "inset(0 0 0 0)",
              opacity: 0.3,
            }}
          />
        </motion.div>
      )}
    </motion.div>
  )
}
