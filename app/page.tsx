"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import TypewriterComponent from "@/components/typewriter"
import HeroAnimation from "@/components/hero-animation"
import { Suspense } from "react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <section className="flex-1 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="font-orbitron text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6">
            <span className="text-neon-blue">Trust No One:</span> Enter the Zero Trust Zone
          </h1>
          <div className="h-8 mb-8">
            <TypewriterComponent text="From WiFi to Workload — Everyone's Guilty Until Verified." />
          </div>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Trust is a vulnerability. In the Zero Trust model, no one is trusted by default, regardless of whether
            they're inside or outside the network perimeter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-neon-blue hover:bg-neon-blue/80 text-midnight font-medium">
              <Link href="/zero-trust">
                Start Learning
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-cyber-purple text-cyber-purple hover:bg-cyber-purple/10"
            >
              <Link href="/test-yourself">Test Your Knowledge</Link>
            </Button>
          </div>
        </motion.div>
      </section>

      <div className="h-[40vh] w-full relative overflow-hidden">
        <Suspense fallback={<div className="w-full h-full flex items-center justify-center">Loading...</div>}>
          <HeroAnimation />
        </Suspense>
      </div>
    </div>
  )
}
