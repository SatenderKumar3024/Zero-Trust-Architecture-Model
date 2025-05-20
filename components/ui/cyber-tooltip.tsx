"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface CyberTooltipProps {
  children: React.ReactNode
  content: React.ReactNode
  variant?: "primary" | "warning" | "success" | "outline" | "ghost"
  position?: "top" | "bottom" | "left" | "right"
  className?: string
  glitch?: boolean
  delay?: number
}

export function CyberTooltip({
  children,
  content,
  variant = "primary",
  position = "top",
  className,
  glitch = false,
  delay = 300,
}: CyberTooltipProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const triggerRef = useRef<HTMLDivElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Variant colors
  const variantColors = {
    primary: "#00FFFF",
    warning: "#FF4F4F",
    success: "#00FF7F",
    outline: "#FF00FF",
    ghost: "#888888",
  }

  const color = variantColors[variant]

  // Position the tooltip
  useEffect(() => {
    if (isVisible && triggerRef.current && tooltipRef.current) {
      const triggerRect = triggerRef.current.getBoundingClientRect()
      const tooltipRect = tooltipRef.current.getBoundingClientRect()

      let x = 0
      let y = 0

      switch (position) {
        case "top":
          x = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2
          y = triggerRect.top - tooltipRect.height - 8
          break
        case "bottom":
          x = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2
          y = triggerRect.bottom + 8
          break
        case "left":
          x = triggerRect.left - tooltipRect.width - 8
          y = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2
          break
        case "right":
          x = triggerRect.right + 8
          y = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2
          break
      }

      // Adjust if tooltip goes off screen
      if (x < 10) x = 10
      if (y < 10) y = 10
      if (x + tooltipRect.width > window.innerWidth - 10) {
        x = window.innerWidth - tooltipRect.width - 10
      }
      if (y + tooltipRect.height > window.innerHeight - 10) {
        y = window.innerHeight - tooltipRect.height - 10
      }

      setCoords({ x, y })
    }
  }, [isVisible, position])

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true)
    }, delay)
  }

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setIsVisible(false)
    }, 100)
  }

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  // Animation variants
  const tooltipVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: position === "top" ? 10 : position === "bottom" ? -10 : 0,
      x: position === "left" ? 10 : position === "right" ? -10 : 0,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      x: 0,
    },
  }

  return (
    <>
      <div
        ref={triggerRef}
        className={cn("inline-block", className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleMouseEnter}
        onBlur={handleMouseLeave}
      >
        {children}
      </div>

      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={tooltipRef}
            className="fixed z-50 max-w-xs"
            style={{ top: coords.y, left: coords.x }}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={tooltipVariants}
            transition={{ duration: 0.2 }}
          >
            <div
              className="relative rounded-md border-2 bg-midnight/90 backdrop-blur-sm p-3 shadow-lg"
              style={{ borderColor: color }}
            >
              {/* Content */}
              <div className="relative z-10 text-sm" style={{ color: "#E0E0E0" }}>
                {content}
              </div>

              {/* Glitch effect */}
              {glitch && (
                <motion.div
                  className="absolute inset-0 rounded-md opacity-20 pointer-events-none"
                  style={{ backgroundColor: color }}
                  animate={{ opacity: [0.1, 0.2, 0.1] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                />
              )}

              {/* Arrow */}
              <div
                className="absolute w-3 h-3 border-2 rotate-45 bg-midnight"
                style={{
                  borderColor: color,
                  top: position === "bottom" ? -6 : position === "top" ? "auto" : "50%",
                  bottom: position === "top" ? -6 : "auto",
                  left: position === "right" ? -6 : position === "left" ? "auto" : "50%",
                  right: position === "left" ? -6 : "auto",
                  marginTop: position === "left" || position === "right" ? -6 : 0,
                  marginLeft: position === "top" || position === "bottom" ? -6 : 0,
                  borderTop: position === "bottom" ? `2px solid ${color}` : "none",
                  borderLeft: position === "right" ? `2px solid ${color}` : "none",
                  borderBottom: position === "top" ? `2px solid ${color}` : "none",
                  borderRight: position === "left" ? `2px solid ${color}` : "none",
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
