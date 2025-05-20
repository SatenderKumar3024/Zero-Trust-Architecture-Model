"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface CyberLoaderProps {
  variant?: "primary" | "warning" | "success" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  className?: string
  text?: string
  type?: "dna" | "binary" | "circle" | "dots"
}

export function CyberLoader({ variant = "primary", size = "md", className, text, type = "dna" }: CyberLoaderProps) {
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
      container: "h-8",
      text: "text-xs",
      dna: { width: 20, height: 20, barWidth: 2 },
      binary: { fontSize: 10 },
      circle: { size: 24, thickness: 2 },
      dots: { size: 4, gap: 3 },
    },
    md: {
      container: "h-12",
      text: "text-sm",
      dna: { width: 30, height: 30, barWidth: 3 },
      binary: { fontSize: 14 },
      circle: { size: 36, thickness: 3 },
      dots: { size: 6, gap: 4 },
    },
    lg: {
      container: "h-16",
      text: "text-base",
      dna: { width: 40, height: 40, barWidth: 4 },
      binary: { fontSize: 18 },
      circle: { size: 48, thickness: 4 },
      dots: { size: 8, gap: 5 },
    },
  }

  // Render different loader types
  const renderLoader = () => {
    switch (type) {
      case "dna":
        return (
          <div
            className="relative"
            style={{
              width: sizeVariants[size].dna.width,
              height: sizeVariants[size].dna.height,
            }}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  width: sizeVariants[size].dna.barWidth,
                  height: "100%",
                  backgroundColor: color,
                  left: `${i * (sizeVariants[size].dna.barWidth * 2)}px`,
                  opacity: 0.2 + i * 0.15,
                }}
                animate={{
                  height: ["60%", "100%", "60%"],
                  y: ["20%", "0%", "20%"],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        )
      case "binary":
        return (
          <div className="flex items-center justify-center overflow-hidden">
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="mx-0.5 font-mono"
                style={{ fontSize: sizeVariants[size].binary.fontSize, color }}
                animate={{
                  opacity: [0, 1, 0],
                  y: [5, 0, 5],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.1,
                }}
              >
                {Math.random() > 0.5 ? "1" : "0"}
              </motion.div>
            ))}
          </div>
        )
      case "circle":
        return (
          <div
            className="relative"
            style={{
              width: sizeVariants[size].circle.size,
              height: sizeVariants[size].circle.size,
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                border: `${sizeVariants[size].circle.thickness}px solid ${color}40`,
              }}
            />
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                borderTop: `${sizeVariants[size].circle.thickness}px solid ${color}`,
                borderRight: `${sizeVariants[size].circle.thickness}px solid transparent`,
                borderBottom: `${sizeVariants[size].circle.thickness}px solid transparent`,
                borderLeft: `${sizeVariants[size].circle.thickness}px solid transparent`,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
          </div>
        )
      case "dots":
        return (
          <div className="flex items-center">
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={i}
                className="rounded-full mx-1"
                style={{
                  width: sizeVariants[size].dots.size,
                  height: sizeVariants[size].dots.size,
                  backgroundColor: color,
                  marginLeft: sizeVariants[size].dots.gap,
                  marginRight: sizeVariants[size].dots.gap,
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className={cn("flex flex-col items-center justify-center", sizeVariants[size].container, className)}>
      {renderLoader()}
      {text && (
        <motion.div
          className={cn("mt-2 font-space-grotesk", sizeVariants[size].text)}
          style={{ color }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          {text}
        </motion.div>
      )}
    </div>
  )
}
