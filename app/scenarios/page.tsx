"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, XCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const scenarios = [
  {
    id: "remote-work",
    title: "Remote Work Breach",
    description:
      "An employee working from a coffee shop connects to an unsecured WiFi network. Their credentials are stolen through a man-in-the-middle attack.",
    traditional: {
      outcome: "breach",
      explanation:
        "Once VPN access is granted, the attacker has broad network access and can move laterally to critical systems.",
    },
    zeroTrust: {
      outcome: "protected",
      explanation:
        "Even with stolen credentials, the attacker fails MFA, device verification, and behavioral checks. Each application requires separate verification.",
    },
    image: "/coffee-shop-work-hacker.png",
  },
  {
    id: "insider-threat",
    title: "Insider Threat",
    description:
      "A disgruntled employee attempts to download sensitive customer data outside their normal job responsibilities.",
    traditional: {
      outcome: "breach",
      explanation:
        "With broad access permissions to the department's resources, the employee can access and download data they shouldn't need.",
    },
    zeroTrust: {
      outcome: "protected",
      explanation:
        "Least privilege access prevents the employee from accessing data outside their role. Behavioral analytics flags the unusual download attempt.",
    },
    image: "/suspicious-office-worker.png",
  },
  {
    id: "supply-chain",
    title: "Supply Chain Attack",
    description:
      "A vendor's system is compromised, and attackers use their legitimate access to target your organization.",
    traditional: {
      outcome: "breach",
      explanation:
        "The vendor's VPN access provides a trusted connection to the network, allowing attackers to move laterally once inside.",
    },
    zeroTrust: {
      outcome: "protected",
      explanation:
        "Vendor access is limited to specific applications with continuous verification. Unusual behavior from the vendor account triggers alerts.",
    },
    image:
      "/placeholder.svg?height=300&width=500&query=digital supply chain with one compromised node highlighted in red",
  },
]

export default function ScenariosPage() {
  return (
    <div className="container max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <h1 className="font-orbitron text-4xl sm:text-5xl font-bold text-white mb-6">
          Real-World <span className="text-neon-blue">Breach Scenarios</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          See how Zero Trust architecture protects against common attack scenarios that traditional security models
          often fail to prevent.
        </p>
      </motion.div>

      <div className="space-y-24 mb-16">
        {scenarios.map((scenario, index) => (
          <ScenarioSection key={scenario.id} scenario={scenario} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-midnight/50 border border-neon-blue/20 rounded-xl p-8 mb-16"
      >
        <h2 className="font-orbitron text-2xl font-bold text-neon-blue mb-6">Key Takeaways</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-midnight border-neon-blue/30">
            <CardHeader>
              <CardTitle className="font-space-grotesk text-white">Assume Breach</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                Zero Trust operates on the assumption that breaches are inevitable. The goal is to minimize damage by
                verifying every access request.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-midnight border-neon-blue/30">
            <CardHeader>
              <CardTitle className="font-space-grotesk text-white">Least Privilege</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                Users and systems should only have access to the specific resources they need to perform their job,
                nothing more.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-midnight border-neon-blue/30">
            <CardHeader>
              <CardTitle className="font-space-grotesk text-white">Continuous Verification</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                Trust is never permanent. Every access request is verified regardless of where it originates or what
                resource it accesses.
              </p>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      <div className="text-center">
        <h2 className="font-orbitron text-2xl font-bold text-white mb-6">Ready to test your knowledge?</h2>
        <Button asChild size="lg" className="bg-neon-blue hover:bg-neon-blue/80 text-midnight font-medium">
          <Link href="/test-yourself">
            Take the Zero Trust Quiz
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  )
}

interface ScenarioSectionProps {
  scenario: (typeof scenarios)[0]
  index: number
}

function ScenarioSection({ scenario, index }: ScenarioSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
          <h2 className="font-orbitron text-3xl font-bold text-white mb-4">{scenario.title}</h2>
          <p className="text-gray-300 text-lg mb-6">{scenario.description}</p>

          <Tabs defaultValue="traditional" className="w-full">
            <TabsList className="bg-midnight/50 border border-neon-blue/20 w-full">
              <TabsTrigger
                value="traditional"
                className="flex-1 data-[state=active]:bg-glitch-red data-[state=active]:text-white"
              >
                Traditional Security
              </TabsTrigger>
              <TabsTrigger
                value="zeroTrust"
                className="flex-1 data-[state=active]:bg-uv-green data-[state=active]:text-midnight"
              >
                Zero Trust
              </TabsTrigger>
            </TabsList>

            <TabsContent value="traditional">
              <Card className="bg-midnight border-glitch-red/30 mt-4">
                <CardHeader className="flex flex-row items-center gap-4">
                  {scenario.traditional.outcome === "breach" ? (
                    <XCircle className="h-8 w-8 text-glitch-red" />
                  ) : (
                    <CheckCircle className="h-8 w-8 text-uv-green" />
                  )}
                  <div>
                    <CardTitle className="font-space-grotesk text-white">
                      {scenario.traditional.outcome === "breach" ? "Security Breach" : "Protected"}
                    </CardTitle>
                    <CardDescription>Traditional Security Model</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">{scenario.traditional.explanation}</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="zeroTrust">
              <Card className="bg-midnight border-uv-green/30 mt-4">
                <CardHeader className="flex flex-row items-center gap-4">
                  {scenario.zeroTrust.outcome === "protected" ? (
                    <CheckCircle className="h-8 w-8 text-uv-green" />
                  ) : (
                    <XCircle className="h-8 w-8 text-glitch-red" />
                  )}
                  <div>
                    <CardTitle className="font-space-grotesk text-white">
                      {scenario.zeroTrust.outcome === "protected" ? "Protected" : "Security Breach"}
                    </CardTitle>
                    <CardDescription>Zero Trust Model</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">{scenario.zeroTrust.explanation}</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className={`relative h-[300px] rounded-lg overflow-hidden ${index % 2 === 1 ? "lg:order-1" : ""}`}>
          <Image
            src={scenario.image || "/placeholder.svg"}
            alt={scenario.title}
            fill
            className="object-cover rounded-lg"
          />
        </div>
      </div>
    </motion.div>
  )
}
