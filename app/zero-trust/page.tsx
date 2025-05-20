"use client"

import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Lock, User, Server } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import VoiceNarration from "@/components/voice-narration"

export default function ZeroTrustPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6], [0, 1, 1, 0])

  return (
    <div className="container max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-6">
          Introduction to <span className="text-neon-blue">Zero Trust</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-4">
          Trust is a vulnerability. In the Zero Trust model, no one is trusted by default, regardless of whether they're
          inside or outside the network perimeter.
        </p>
        <div className="flex justify-center">
          <VoiceNarration
            title="Introduction to Zero Trust"
            text="Trust is a vulnerability. In the Zero Trust model, no one is trusted by default, regardless of whether they're inside or outside the network perimeter. Zero Trust requires all users to be authenticated, authorized, and continuously validated before being granted access to applications and data."
          />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="font-orbitron text-2xl font-bold text-neon-blue mb-6">What is Zero Trust?</h2>
          <p className="text-gray-300 mb-4">
            Zero Trust is a security framework that requires all users, whether inside or outside the organization's
            network, to be authenticated, authorized, and continuously validated before being granted access to
            applications and data.
          </p>
          <p className="text-gray-300 mb-6">
            Unlike traditional security models that focus on defending the perimeter, Zero Trust assumes breach and
            verifies each request as though it originates from an untrusted network.
          </p>
          <div className="flex items-center p-4 bg-cyber-purple/10 border border-cyber-purple rounded-lg">
            <Shield className="h-8 w-8 text-cyber-purple mr-4 flex-shrink-0" />
            <p className="text-white italic">"Never trust, always verify. Verify explicitly."</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative h-[300px] sm:h-[400px] rounded-lg overflow-hidden"
        >
          <Image
            src="/zero-trust-cybersecurity.png"
            alt="Zero Trust Concept"
            fill
            className="object-cover rounded-lg"
          />
        </motion.div>
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-20"
      >
        <h2 className="font-orbitron text-3xl font-bold text-center text-white mb-10">
          Zero Trust <span className="text-neon-blue">Explained Simply</span>
        </h2>

        <div className="bg-midnight/50 border border-neon-blue/20 rounded-xl p-6 mb-8">
          <h3 className="font-space-grotesk text-xl font-bold text-neon-blue mb-4">🧠 The Toothbrush Analogy</h3>
          <p className="text-gray-200 text-lg">
            Zero Trust is like not letting anyone borrow your toothbrush — even your best friend. No matter how much you
            trust someone, some things just require strict verification and limited access.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "MFA = Prove it's you — twice!",
              description: "Like showing both your ID and knowing the secret password to enter a club.",
              icon: <Lock className="h-10 w-10 text-neon-blue" />,
            },
            {
              title: "Microsegmentation = Laser fences for apps",
              description:
                "Each application lives in its own protected zone, like items in separate safety deposit boxes.",
              icon: <Server className="h-10 w-10 text-glitch-red" />,
            },
            {
              title: "Continuous Verification",
              description:
                "Like a security guard that checks your badge every 5 minutes, not just when you enter the building.",
              icon: <User className="h-10 w-10 text-cyber-purple" />,
            },
          ].map((item, index) => (
            <Card key={index} className="bg-midnight border-neon-blue/30 hover:border-neon-blue/60 transition-all">
              <CardHeader>
                <div className="mb-2">{item.icon}</div>
                <CardTitle className="font-space-grotesk text-white">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300 text-base">{item.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-center"
      >
        <h2 className="font-orbitron text-2xl font-bold text-white mb-6">Ready to dive deeper?</h2>
        <Button asChild size="lg" className="bg-neon-blue hover:bg-neon-blue/80 text-midnight font-medium">
          <Link href="/ztaa-model">
            Explore the ZTAA Model
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </motion.div>
    </div>
  )
}
