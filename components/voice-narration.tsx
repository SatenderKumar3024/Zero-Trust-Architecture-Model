"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX, Pause, Play } from "lucide-react"

interface VoiceNarrationProps {
  text: string
  title?: string
}

export default function VoiceNarration({ text, title }: VoiceNarrationProps) {
  const [speaking, setSpeaking] = useState(false)
  const [supported, setSupported] = useState(true)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    // Check if speech synthesis is supported
    if (typeof window !== "undefined" && !window.speechSynthesis) {
      setSupported(false)
    }

    // Cleanup function to stop speaking when component unmounts
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const speak = () => {
    if (!supported) return

    if (paused && window.speechSynthesis.paused) {
      window.speechSynthesis.resume()
      setPaused(false)
      setSpeaking(true)
      return
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(title ? `${title}. ${text}` : text)

    // Set voice properties
    utterance.rate = 0.9 // Slightly slower than default
    utterance.pitch = 1

    // Try to use a more natural voice if available
    const voices = window.speechSynthesis.getVoices()
    const preferredVoice = voices.find(
      (voice) => voice.name.includes("Google") || voice.name.includes("Natural") || voice.name.includes("Samantha"),
    )

    if (preferredVoice) {
      utterance.voice = preferredVoice
    }

    // Event handlers
    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => {
      setSpeaking(false)
      setPaused(false)
    }
    utterance.onerror = () => {
      setSpeaking(false)
      setPaused(false)
    }

    window.speechSynthesis.speak(utterance)
  }

  const stop = () => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
    setPaused(false)
  }

  const pauseOrResume = () => {
    if (!supported || !speaking) return

    if (paused) {
      window.speechSynthesis.resume()
      setPaused(false)
    } else {
      window.speechSynthesis.pause()
      setPaused(true)
    }
  }

  if (!supported) {
    return null
  }

  return (
    <div className="flex items-center gap-2">
      {!speaking ? (
        <Button
          variant="outline"
          size="sm"
          onClick={speak}
          className="border-cyber-purple text-cyber-purple hover:bg-cyber-purple/10"
        >
          <Volume2 className="h-4 w-4 mr-2" />
          Listen
        </Button>
      ) : (
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={pauseOrResume}
            className="border-cyber-purple text-cyber-purple hover:bg-cyber-purple/10"
          >
            {paused ? <Play className="h-4 w-4 mr-2" /> : <Pause className="h-4 w-4 mr-2" />}
            {paused ? "Resume" : "Pause"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={stop}
            className="border-glitch-red text-glitch-red hover:bg-glitch-red/10"
          >
            <VolumeX className="h-4 w-4 mr-2" />
            Stop
          </Button>
        </>
      )}
    </div>
  )
}
