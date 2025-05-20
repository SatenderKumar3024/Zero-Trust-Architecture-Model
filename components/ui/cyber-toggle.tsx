"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface CyberToggleProps {
  leftLabel?: string
  rightLabel?: string
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  variant?: "primary" | "warning" | "success" | "outline" | "ghost"
  className?: string
  disabled?: boolean
}

export function CyberToggle({
  leftLabel,
  rightLabel,
  defaultChecked = false,
  onChange,
  variant = "primary",
  className,
  disabled = false,
}: CyberToggleProps) {
  const [isChecked, setIsChecked] = useState(defaultChecked)

  // Variant colors
  const variantColors = {
    primary: "#00FFFF",
    warning: "#FF4F4F",
    success: "#00FF7F",
    outline: "#FF00FF",
    ghost: "#888888",
  }

  const color = variantColors[variant]

  const handleToggle = () => {
    if (disabled) return

    const newValue = !isChecked
    setIsChecked(newValue)

    if (onChange) {
      onChange(newValue)
    }
  }

  return (
    <div className={cn("flex items-center", className)}>
      {leftLabel && (
        <span
          className={`mr-3 text-sm ${isChecked ? "text-gray-500" : "text-gray-300"}`}
          style={{ color: !isChecked ? color : undefined }}
        >
          {leftLabel}
        </span>
      )}

      <motion.button
        type="button"
        role="switch"
        aria-checked={isChecked}
        onClick={handleToggle}
        className={cn(
          "relative inline-flex h-8 w-16 items-center rounded-full border-2 transition-colors focus:outline-none",
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        )}
        style={{ borderColor: color, backgroundColor: isChecked ? `${color}30` : "transparent" }}
        whileTap={{ scale: disabled ? 1 : 0.95 }}
      >
        {/* Track */}
        <span className="sr-only">{isChecked ? rightLabel : leftLabel}</span>

        {/* Thumb */}
        <motion.span
          className="inline-block h-6 w-6 rounded-full bg-gray-800 shadow-lg"
          animate={{
            translateX: isChecked ? "calc(100% - 2px)" : "1px",
            backgroundColor: isChecked ? color : "#333",
            boxShadow: isChecked ? `0 0 10px ${color}` : "none",
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />

        {/* Glow effect */}
        <motion.span
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: isChecked ? `0 0 8px ${color}` : "none",
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Binary code animation */}
        <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
          {isChecked &&
            Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-xs font-mono"
                initial={{ opacity: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  y: [0, 10],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.2,
                }}
                style={{
                  color,
                  left: `${i * 20 + 10}%`,
                  top: Math.random() * 100 + "%",
                  fontSize: "8px",
                }}
              >
                {Math.random() > 0.5 ? "1" : "0"}
              </motion.div>
            ))}
        </div>
      </motion.button>

      {rightLabel && (
        <span
          className={`ml-3 text-sm ${!isChecked ? "text-gray-500" : "text-gray-300"}`}
          style={{ color: isChecked ? color : undefined }}
        >
          {rightLabel}
        </span>
      )}
    </div>
  )
}
