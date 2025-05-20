"use client"

import { Share2, Twitter, Facebook, Linkedin, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface SocialShareProps {
  title: string
  text: string
  url?: string
}

export default function SocialShare({ title, text, url }: SocialShareProps) {
  const [showShare, setShowShare] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareUrl = url || typeof window !== "undefined" ? window.location.href : ""

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url: shareUrl,
        })
      } catch (error) {
        console.error("Error sharing:", error)
      }
    } else {
      setShowShare(!showShare)
    }
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareOnTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`,
      "_blank",
    )
  }

  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank")
  }

  const shareOnLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, "_blank")
  }

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={handleShare}
        className="border-cyber-purple text-cyber-purple hover:bg-cyber-purple/10"
      >
        <Share2 className="h-4 w-4 mr-2" />
        Share
      </Button>

      <AnimatePresence>
        {showShare && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute right-0 mt-2 p-3 bg-midnight border border-cyber-purple/30 rounded-lg shadow-lg z-50 w-48"
          >
            <div className="flex flex-col gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="flex justify-start hover:bg-cyber-purple/10 hover:text-cyber-purple"
                onClick={shareOnTwitter}
              >
                <Twitter className="h-4 w-4 mr-2" />
                Twitter
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="flex justify-start hover:bg-cyber-purple/10 hover:text-cyber-purple"
                onClick={shareOnFacebook}
              >
                <Facebook className="h-4 w-4 mr-2" />
                Facebook
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="flex justify-start hover:bg-cyber-purple/10 hover:text-cyber-purple"
                onClick={shareOnLinkedIn}
              >
                <Linkedin className="h-4 w-4 mr-2" />
                LinkedIn
              </Button>
              <hr className="border-cyber-purple/20 my-1" />
              <Button
                variant="ghost"
                size="sm"
                className="flex justify-start hover:bg-cyber-purple/10 hover:text-cyber-purple"
                onClick={handleCopyLink}
              >
                {copied ? <Check className="h-4 w-4 mr-2 text-green-500" /> : <Copy className="h-4 w-4 mr-2" />}
                {copied ? "Copied!" : "Copy Link"}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
