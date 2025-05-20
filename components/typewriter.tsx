"use client"

import { useEffect, useState } from "react"

interface TypewriterProps {
  text: string
  delay?: number
}

export default function TypewriterComponent({ text, delay = 50 }: TypewriterProps) {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, delay)

      return () => clearTimeout(timeout)
    }
  }, [currentIndex, delay, text])

  return (
    <span className="font-space-grotesk text-xl md:text-2xl text-glitch-red font-medium">
      {displayText}
      <span className="animate-blink">|</span>
    </span>
  )
}
