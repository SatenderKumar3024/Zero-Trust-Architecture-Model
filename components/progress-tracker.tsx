"use client"

import { useEffect, useState } from "react"
import { Progress } from "@/components/ui/progress"
import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

interface ProgressTrackerProps {
  sections: string[]
  currentSection?: string
}

export default function ProgressTracker({ sections, currentSection }: ProgressTrackerProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Calculate progress based on current section
    if (currentSection) {
      const currentIndex = sections.indexOf(currentSection)
      if (currentIndex >= 0) {
        setProgress(((currentIndex + 1) / sections.length) * 100)
      }
    }
  }, [currentSection, sections])

  // If no current section is provided, use localStorage to track progress
  useEffect(() => {
    if (!currentSection) {
      const savedProgress = localStorage.getItem("zeroTrustProgress")
      if (savedProgress) {
        setProgress(Number.parseInt(savedProgress))
      }
    }
  }, [currentSection])

  return (
    <div className="w-full bg-midnight/50 border border-neon-blue/20 rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-neon-blue font-space-grotesk font-medium">Learning Progress</h3>
        <span className="text-white font-mono">{Math.round(progress)}%</span>
      </div>
      <Progress value={progress} className="h-2" />

      <div className="mt-4 grid grid-cols-2 gap-2">
        {sections.map((section, index) => {
          const sectionProgress = ((index + 1) / sections.length) * 100
          const isCompleted = progress >= sectionProgress

          return (
            <motion.div
              key={section}
              initial={{ opacity: 0.6 }}
              animate={{ opacity: isCompleted ? 1 : 0.6 }}
              className={`flex items-center gap-2 p-2 rounded-md ${
                isCompleted ? "bg-cyber-purple/10" : "bg-gray-800/30"
              }`}
            >
              {isCompleted ? (
                <CheckCircle className="h-4 w-4 text-cyber-purple" />
              ) : (
                <div className="h-4 w-4 rounded-full border border-gray-500" />
              )}
              <span className={`text-xs ${isCompleted ? "text-white" : "text-gray-400"}`}>{section}</span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
