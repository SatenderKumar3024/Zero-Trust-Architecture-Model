"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { X, CheckCircle, AlertTriangle, Info, AlertCircle, Shield } from "lucide-react"

export type ToastVariant = "success" | "warning" | "info" | "error" | "default"
export type ToastPosition = "top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center"

export interface ToastProps {
  id: string
  title?: string
  description?: string
  variant?: ToastVariant
  duration?: number
  icon?: React.ReactNode
  action?: React.ReactNode
  onClose?: () => void
  glitch?: boolean
  binary?: boolean
}

export function CyberToast({
  id,
  title,
  description,
  variant = "default",
  duration = 5000,
  icon,
  action,
  onClose,
  glitch = true,
  binary = true,
}: ToastProps) {
  const [progress, setProgress] = useState(100)
  const [isHovered, setIsHovered] = useState(false)

  // Variant styles
  const variantStyles = {
    success: {
      borderColor: "#00FF7F",
      color: "#00FF7F",
      icon: <CheckCircle className="h-5 w-5" />,
    },
    warning: {
      borderColor: "#FF4F4F",
      color: "#FF4F4F",
      icon: <AlertTriangle className="h-5 w-5" />,
    },
    info: {
      borderColor: "#00FFFF",
      color: "#00FFFF",
      icon: <Info className="h-5 w-5" />,
    },
    error: {
      borderColor: "#FF4F4F",
      color: "#FF4F4F",
      icon: <AlertCircle className="h-5 w-5" />,
    },
    default: {
      borderColor: "#FF00FF",
      color: "#FF00FF",
      icon: <Shield className="h-5 w-5" />,
    },
  }

  // Auto-close timer
  useEffect(() => {
    if (isHovered) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0) {
          clearInterval(interval)
          if (onClose) onClose()
          return 0
        }
        return prev - 100 / (duration / 1000)
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [duration, onClose, isHovered])

  // Reset progress when hovering
  useEffect(() => {
    if (!isHovered) return
    setProgress(100)
  }, [isHovered])

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden w-full max-w-sm bg-midnight/90 backdrop-blur-sm border-2 rounded-md shadow-lg",
      )}
      style={{ borderColor: variantStyles[variant].borderColor }}
      initial={{ opacity: 0, y: -20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5"
        style={{ backgroundColor: variantStyles[variant].color, width: `${progress}%` }}
        initial={{ width: "100%" }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3 }}
      />

      {/* Glitch effect */}
      {glitch && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            opacity: [0, 0.1, 0],
            x: [0, -2, 2, -1, 0],
          }}
          transition={{ duration: 0.3, repeat: Number.POSITIVE_INFINITY, repeatDelay: 5 }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: variantStyles[variant].color,
              clipPath: "polygon(0 0, 100% 0, 100% 5%, 0 5%)",
              opacity: 0.5,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: variantStyles[variant].color,
              clipPath: "polygon(0 20%, 100% 20%, 100% 25%, 0 25%)",
              opacity: 0.5,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: variantStyles[variant].color,
              clipPath: "polygon(0 40%, 100% 40%, 100% 45%, 0 45%)",
              opacity: 0.5,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: variantStyles[variant].color,
              clipPath: "polygon(0 60%, 100% 60%, 100% 65%, 0 65%)",
              opacity: 0.5,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: variantStyles[variant].color,
              clipPath: "polygon(0 80%, 100% 80%, 100% 85%, 0 85%)",
              opacity: 0.5,
            }}
          />
        </motion.div>
      )}

      {/* Binary code animation */}
      {binary && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-xs font-mono"
              style={{
                color: variantStyles[variant].color,
                opacity: 0.2,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 0.2, 0],
                y: [0, 10],
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.2,
              }}
            >
              {Math.random() > 0.5 ? "1" : "0"}
            </motion.div>
          ))}
        </div>
      )}

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-3 h-3"
        style={{
          backgroundColor: variantStyles[variant].color,
          clipPath: "polygon(100% 0, 0 0, 100% 100%)",
          opacity: 0.8,
        }}
      />

      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Icon */}
          {(icon || variantStyles[variant].icon) && (
            <div style={{ color: variantStyles[variant].color }}>{icon || variantStyles[variant].icon}</div>
          )}

          {/* Content */}
          <div className="flex-1">
            {title && (
              <h3 className="font-space-grotesk font-medium text-sm" style={{ color: variantStyles[variant].color }}>
                {title}
              </h3>
            )}
            {description && <p className="text-soft-white text-sm mt-1">{description}</p>}
            {action && <div className="mt-3">{action}</div>}
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scan line effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, transparent, ${variantStyles[variant].color}10, transparent)`,
          height: "100%",
          width: "100%",
        }}
        animate={{
          y: ["-100%", "200%"],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 1,
        }}
      />
    </motion.div>
  )
}
