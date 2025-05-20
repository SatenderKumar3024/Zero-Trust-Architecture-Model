"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Shield, AlertTriangle, CheckCircle, XCircle } from "lucide-react"

interface TrustScoreMeterProps {
  score: number
  maxScore?: number
  size?: "sm" | "md" | "lg"
  showLabel?: boolean
  label?: string
  className?: string
  animate?: boolean
  threshold?: {
    low: number
    medium: number
    high: number
  }
}

export function TrustScoreMeter({
  score,
  maxScore = 100,
  size = "md",
  showLabel = true,
  label = "Trust Score",
  className,
  animate = true,
  threshold = { low: 30, medium: 70, high: 90 },
}: TrustScoreMeterProps) {
  const [currentScore, setCurrentScore] = useState(0)
  const [status, setStatus] = useState<"low" | "medium" | "high" | "critical">("low")
  const meterRef = useRef<HTMLDivElement>(null)

  // Normalize score as percentage
  const normalizedScore = (score / maxScore) * 100

  // Determine status based on score
  useEffect(() => {
    if (normalizedScore < threshold.low) {
      setStatus("critical")
    } else if (normalizedScore < threshold.medium) {
      setStatus("low")
    } else if (normalizedScore < threshold.high) {
      setStatus("medium")
    } else {
      setStatus("high")
    }
  }, [normalizedScore, threshold])

  // Animate score
  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => {
        setCurrentScore(normalizedScore)
      }, 500)
      return () => clearTimeout(timer)
    } else {
      setCurrentScore(normalizedScore)
    }
  }, [normalizedScore, animate])

  // Size variants
  const sizeVariants = {
    sm: {
      container: "w-32 h-32",
      innerCircle: "w-24 h-24",
      icon: "w-8 h-8",
      text: "text-xl",
      label: "text-xs",
    },
    md: {
      container: "w-48 h-48",
      innerCircle: "w-36 h-36",
      icon: "w-10 h-10",
      text: "text-3xl",
      label: "text-sm",
    },
    lg: {
      container: "w-64 h-64",
      innerCircle: "w-48 h-48",
      icon: "w-12 h-12",
      text: "text-4xl",
      label: "text-base",
    },
  }

  // Status colors
  const statusColors = {
    critical: {
      primary: "#FF4F4F",
      secondary: "#FF000080",
      icon: <XCircle className={cn("text-glitch-red", sizeVariants[size].icon)} />,
    },
    low: {
      primary: "#FF4F4F",
      secondary: "#FF4F4F80",
      icon: <AlertTriangle className={cn("text-glitch-red", sizeVariants[size].icon)} />,
    },
    medium: {
      primary: "#FFFF00",
      secondary: "#FFFF0080",
      icon: <Shield className={cn("text-yellow-300", sizeVariants[size].icon)} />,
    },
    high: {
      primary: "#00FF7F",
      secondary: "#00FF7F80",
      icon: <CheckCircle className={cn("text-uv-green", sizeVariants[size].icon)} />,
    },
  }

  // Calculate stroke dash offset for circular progress
  const radius = size === "sm" ? 50 : size === "md" ? 75 : 100
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (currentScore / 100) * circumference

  return (
    <div className={cn("relative flex flex-col items-center justify-center", className)}>
      <div className={cn("relative", sizeVariants[size].container)}>
        {/* Background circle */}
        <svg className="w-full h-full" viewBox="0 0 200 200">
          <defs>
            <linearGradient id={`gradient-${status}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={statusColors[status].primary} stopOpacity="0.2" />
              <stop offset="100%" stopColor={statusColors[status].secondary} stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Background circle with gradient */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={`url(#gradient-${status})`}
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.3"
          />

          {/* Progress circle */}
          <motion.circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={statusColors[status].primary}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
            transform="rotate(-90 100 100)"
          />

          {/* Tick marks */}
          {[0, 25, 50, 75].map((tick) => {
            const angle = (tick / 100) * 360 - 90
            const x1 = 100 + (radius - 4) * Math.cos((angle * Math.PI) / 180)
            const y1 = 100 + (radius - 4) * Math.sin((angle * Math.PI) / 180)
            const x2 = 100 + (radius + 4) * Math.cos((angle * Math.PI) / 180)
            const y2 = 100 + (radius + 4) * Math.sin((angle * Math.PI) / 180)

            return <line key={tick} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#E0E0E0" strokeWidth="2" opacity="0.5" />
          })}
        </svg>

        {/* Inner circle with score */}
        <div
          className={cn(
            "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full flex flex-col items-center justify-center bg-midnight border-2",
            sizeVariants[size].innerCircle,
          )}
          style={{ borderColor: statusColors[status].primary }}
          ref={meterRef}
        >
          <div className="mb-1">{statusColors[status].icon}</div>
          <motion.div
            className={cn("font-orbitron font-bold", sizeVariants[size].text)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ color: statusColors[status].primary }}
          >
            {Math.round(currentScore)}%
          </motion.div>
          {showLabel && <div className={cn("text-gray-300", sizeVariants[size].label)}>{label}</div>}
        </div>

        {/* Glowing effect */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow: `0 0 15px ${statusColors[status].primary}40`,
            animation: "pulse 2s infinite",
          }}
        />
      </div>

      {/* Binary code animation in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-xs font-mono"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              color: statusColors[status].primary,
              animation: `fall ${Math.random() * 5 + 3}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            {Math.random() > 0.5 ? "1" : "0"}
          </div>
        ))}
      </div>
    </div>
  )
}
