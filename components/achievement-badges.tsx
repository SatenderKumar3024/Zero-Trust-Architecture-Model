"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Award, Lock, CheckCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface Badge {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  unlocked: boolean
}

export default function AchievementBadges() {
  const [badges, setBadges] = useState<Badge[]>([
    {
      id: "beginner",
      name: "Zero Trust Initiate",
      description: "Completed the introduction to Zero Trust",
      icon: <Award className="h-6 w-6" />,
      unlocked: false,
    },
    {
      id: "quiz_master",
      name: "Quiz Master",
      description: "Scored 80% or higher on the Zero Trust quiz",
      icon: <Award className="h-6 w-6" />,
      unlocked: false,
    },
    {
      id: "simulator",
      name: "Simulation Expert",
      description: "Successfully completed the 4D simulator challenge",
      icon: <Award className="h-6 w-6" />,
      unlocked: false,
    },
    {
      id: "scenarios",
      name: "Scenario Analyst",
      description: "Reviewed all breach scenarios",
      icon: <Award className="h-6 w-6" />,
      unlocked: false,
    },
    {
      id: "resources",
      name: "Resource Explorer",
      description: "Accessed at least 3 learning resources",
      icon: <Award className="h-6 w-6" />,
      unlocked: false,
    },
  ])

  useEffect(() => {
    // Load badges from localStorage
    const savedBadges = localStorage.getItem("zeroTrustBadges")
    if (savedBadges) {
      setBadges(JSON.parse(savedBadges))
    }
  }, [])

  // Function to unlock a badge (to be called from other components)
  const unlockBadge = (badgeId: string) => {
    const updatedBadges = badges.map((badge) => (badge.id === badgeId ? { ...badge, unlocked: true } : badge))
    setBadges(updatedBadges)
    localStorage.setItem("zeroTrustBadges", JSON.stringify(updatedBadges))
  }

  return (
    <div className="bg-midnight/50 border border-neon-blue/20 rounded-xl p-6">
      <h3 className="font-orbitron text-xl font-bold text-neon-blue mb-4">Your Achievements</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {badges.map((badge) => (
          <TooltipProvider key={badge.id}>
            <Tooltip>
              <TooltipTrigger asChild>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border ${
                    badge.unlocked ? "border-cyber-purple bg-cyber-purple/10" : "border-gray-700 bg-gray-900/30"
                  }`}
                >
                  <div
                    className={`relative flex items-center justify-center w-12 h-12 rounded-full mb-2 ${
                      badge.unlocked ? "bg-cyber-purple/20" : "bg-gray-800"
                    }`}
                  >
                    <span className={badge.unlocked ? "text-cyber-purple" : "text-gray-500"}>{badge.icon}</span>
                    {!badge.unlocked && (
                      <div className="absolute -bottom-1 -right-1 bg-gray-800 rounded-full p-1">
                        <Lock className="h-3 w-3 text-gray-500" />
                      </div>
                    )}
                    {badge.unlocked && (
                      <div className="absolute -bottom-1 -right-1 bg-cyber-purple rounded-full p-1">
                        <CheckCircle className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </div>
                  <span
                    className={`text-xs text-center font-medium ${badge.unlocked ? "text-white" : "text-gray-500"}`}
                  >
                    {badge.name}
                  </span>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>{badge.description}</p>
                {!badge.unlocked && <p className="text-xs text-gray-400 mt-1">Keep exploring to unlock!</p>}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ))}
      </div>
    </div>
  )
}
