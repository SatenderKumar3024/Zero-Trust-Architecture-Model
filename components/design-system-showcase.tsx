"use client"

import { useState } from "react"
import { CyberButton } from "@/components/ui/cyber-button"
import { CyberCard } from "@/components/ui/cyber-card"
import { TrustScoreMeter } from "@/components/ui/trust-score-meter"
import { CyberForm } from "@/components/ui/cyber-form"
import { AnimatedSection } from "@/components/ui/animated-section"
import { CyberDivider } from "@/components/ui/cyber-divider"
import { CyberTooltip } from "@/components/ui/cyber-tooltip"
import { CyberToggle } from "@/components/ui/cyber-toggle"
import { CyberBadge } from "@/components/ui/cyber-badge"
import { CyberLoader } from "@/components/ui/cyber-loader"
import { CyberProgress } from "@/components/ui/cyber-progress"
import { Shield, Lock, AlertTriangle, Info, CheckCircle, User, Laptop, Server } from "lucide-react"

export default function DesignSystemShowcase() {
  const [trustScore, setTrustScore] = useState(75)
  const [showLegacy, setShowLegacy] = useState(false)

  return (
    <div className="container max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <AnimatedSection className="text-center mb-16">
        <h1 className="font-orbitron text-4xl sm:text-5xl font-bold text-neon-blue text-glow-blue mb-6">
          Cybersecurity Design System
        </h1>
        <p className="text-xl text-soft-white max-w-3xl mx-auto">
          A comprehensive collection of cyberpunk-inspired UI components for Zero Trust applications.
        </p>
      </AnimatedSection>

      <CyberDivider variant="primary" text="COLOR PALETTE" glitch binary className="mb-12" />

      <AnimatedSection className="mb-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {[
            { name: "Midnight", color: "#0B0D17", textColor: "#FFFFFF" },
            { name: "Neon Blue", color: "#00FFFF", textColor: "#000000" },
            { name: "Glitch Red", color: "#FF4F4F", textColor: "#000000" },
            { name: "UV Green", color: "#00FF7F", textColor: "#000000" },
            { name: "Magenta Glow", color: "#FF00FF", textColor: "#000000" },
            { name: "Soft White", color: "#E0E0E0", textColor: "#000000" },
          ].map((item) => (
            <div key={item.name} className="flex flex-col">
              <div
                className="h-24 rounded-t-lg flex items-center justify-center"
                style={{ backgroundColor: item.color, color: item.textColor }}
              >
                <span className="font-mono text-sm">{item.color}</span>
              </div>
              <div className="bg-midnight border border-t-0 border-gray-700 p-2 rounded-b-lg">
                <span className="text-soft-white font-space-grotesk text-sm">{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <CyberDivider variant="warning" text="BUTTONS" glitch binary className="mb-12" />

      <AnimatedSection className="mb-16">
        <CyberCard title="Button Variants" icon={<Shield className="h-5 w-5 text-neon-blue" />}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <h3 className="text-neon-blue font-space-grotesk font-medium mb-2">Primary</h3>
              <CyberButton variant="primary">Primary Button</CyberButton>
              <CyberButton variant="primary" glitch>
                With Glitch Effect
              </CyberButton>
              <CyberButton variant="primary" typewriter>
                Typewriter Effect
              </CyberButton>
              <CyberButton variant="primary" icon={<Lock className="h-4 w-4" />}>
                With Icon
              </CyberButton>
            </div>

            <div className="space-y-4">
              <h3 className="text-glitch-red font-space-grotesk font-medium mb-2">Warning</h3>
              <CyberButton variant="warning">Warning Button</CyberButton>
              <CyberButton variant="warning" glitch>
                With Glitch Effect
              </CyberButton>
              <CyberButton variant="warning" typewriter>
                Typewriter Effect
              </CyberButton>
              <CyberButton variant="warning" icon={<AlertTriangle className="h-4 w-4" />}>
                With Icon
              </CyberButton>
            </div>

            <div className="space-y-4">
              <h3 className="text-uv-green font-space-grotesk font-medium mb-2">Success</h3>
              <CyberButton variant="success">Success Button</CyberButton>
              <CyberButton variant="success" glitch>
                With Glitch Effect
              </CyberButton>
              <CyberButton variant="success" typewriter>
                Typewriter Effect
              </CyberButton>
              <CyberButton variant="success" icon={<CheckCircle className="h-4 w-4" />}>
                With Icon
              </CyberButton>
            </div>
          </div>
        </CyberCard>
      </AnimatedSection>

      <CyberDivider variant="success" text="CARDS & METERS" glitch binary className="mb-12" />

      <AnimatedSection className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-8">
          <CyberCard
            title="Expandable Card"
            subtitle="Click to expand"
            icon={<Info className="h-5 w-5 text-neon-blue" />}
            expandable
            variant="primary"
          >
            <p className="text-soft-white mb-4">
              This card can be expanded and collapsed by clicking on it. It's perfect for FAQs, details, and other
              content that should be hidden by default.
            </p>
            <p className="text-gray-400">The animation is smooth and the content height is calculated automatically.</p>
          </CyberCard>

          <CyberCard title="Security Status" icon={<Shield className="h-5 w-5 text-uv-green" />} variant="success">
            <div className="flex flex-col items-center">
              <TrustScoreMeter score={trustScore} animate showLabel label="Trust Score" />
              <div className="mt-4 w-full">
                <CyberProgress value={trustScore} label="Trust Level" showValue />
                <div className="mt-4">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={trustScore}
                    onChange={(e) => setTrustScore(Number.parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </CyberCard>
        </div>

        <div>
          <CyberCard title="Secure Contact Form" icon={<Lock className="h-5 w-5 text-neon-blue" />} variant="primary">
            <CyberForm
              fields={[
                { id: "name", label: "Name", type: "text", placeholder: "Enter your name", required: true },
                { id: "email", label: "Email", type: "email", placeholder: "your.email@example.com", required: true },
                {
                  id: "message",
                  label: "Message",
                  type: "textarea",
                  placeholder: "Your message here...",
                  required: true,
                },
              ]}
              submitText="Submit Securely"
            />
          </CyberCard>
        </div>
      </AnimatedSection>

      <CyberDivider variant="outline" text="INTERACTIVE ELEMENTS" glitch binary className="mb-12" />

      <AnimatedSection className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <CyberCard title="Tooltips & Badges" icon={<Info className="h-5 w-5 text-magenta-glow" />} variant="outline">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-4">
              <CyberTooltip
                content="Multi-Factor Authentication requires multiple forms of verification"
                variant="primary"
                glitch
              >
                <CyberBadge variant="primary" icon={<Lock className="h-4 w-4" />}>
                  MFA
                </CyberBadge>
              </CyberTooltip>

              <CyberTooltip
                content="Least Privilege Access limits user permissions to only what's necessary"
                variant="success"
                glitch
              >
                <CyberBadge variant="success" icon={<User className="h-4 w-4" />}>
                  Least Privilege
                </CyberBadge>
              </CyberTooltip>

              <CyberTooltip content="Microsegmentation divides the network into secure zones" variant="warning" glitch>
                <CyberBadge variant="warning" icon={<Server className="h-4 w-4" />}>
                  Microsegmentation
                </CyberBadge>
              </CyberTooltip>

              <CyberTooltip
                content="Device Trust verifies device security before granting access"
                variant="outline"
                glitch
              >
                <CyberBadge variant="outline" icon={<Laptop className="h-4 w-4" />}>
                  Device Trust
                </CyberBadge>
              </CyberTooltip>
            </div>

            <div className="flex flex-wrap gap-4">
              <CyberBadge variant="primary" pulse>
                Active
              </CyberBadge>
              <CyberBadge variant="warning" glitch>
                Warning
              </CyberBadge>
              <CyberBadge variant="success">Verified</CyberBadge>
              <CyberBadge variant="outline" pulse>
                Scanning
              </CyberBadge>
            </div>
          </div>
        </CyberCard>

        <CyberCard title="Toggles & Loaders" icon={<Info className="h-5 w-5 text-neon-blue" />} variant="primary">
          <div className="space-y-6">
            <div className="space-y-4">
              <CyberToggle
                leftLabel="Legacy Security"
                rightLabel="Zero Trust"
                defaultChecked={!showLegacy}
                onChange={(checked) => setShowLegacy(!checked)}
                variant="primary"
              />

              <CyberToggle leftLabel="Disabled" rightLabel="Enabled" variant="success" />

              <CyberToggle leftLabel="Off" rightLabel="On" variant="warning" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center">
                <CyberLoader type="dna" variant="primary" text="Scanning" />
              </div>
              <div className="flex flex-col items-center">
                <CyberLoader type="binary" variant="outline" text="Processing" />
              </div>
              <div className="flex flex-col items-center">
                <CyberLoader type="circle" variant="warning" text="Analyzing" />
              </div>
              <div className="flex flex-col items-center">
                <CyberLoader type="dots" variant="success" text="Verifying" />
              </div>
            </div>
          </div>
        </CyberCard>
      </AnimatedSection>

      <CyberDivider variant="primary" text="SECURITY COMPARISON" glitch binary className="mb-12" />

      <AnimatedSection className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <CyberCard
            title={showLegacy ? "Legacy Security" : "Zero Trust Security"}
            icon={
              showLegacy ? (
                <AlertTriangle className="h-5 w-5 text-glitch-red" />
              ) : (
                <Shield className="h-5 w-5 text-uv-green" />
              )
            }
            variant={showLegacy ? "warning" : "success"}
          >
            {showLegacy ? (
              <div className="space-y-4">
                <p className="text-soft-white">Legacy security follows the "castle and moat" approach:</p>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-glitch-red mr-2 mt-0.5 flex-shrink-0" />
                    <span>Trust is based on network location (inside vs. outside)</span>
                  </li>
                  <li className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-glitch-red mr-2 mt-0.5 flex-shrink-0" />
                    <span>Once inside the perimeter, users have broad access</span>
                  </li>
                  <li className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-glitch-red mr-2 mt-0.5 flex-shrink-0" />
                    <span>Vulnerable to lateral movement after initial breach</span>
                  </li>
                  <li className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-glitch-red mr-2 mt-0.5 flex-shrink-0" />
                    <span>Ineffective for remote work and cloud resources</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <CyberProgress value={30} variant="warning" showValue label="Security Effectiveness" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-soft-white">Zero Trust follows the "never trust, always verify" approach:</p>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Every access request is fully authenticated and authorized</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Least privilege access limits what users can access</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Microsegmentation prevents lateral movement</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Continuous monitoring detects anomalies in real-time</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <CyberProgress value={85} variant="success" showValue label="Security Effectiveness" />
                </div>
              </div>
            )}
          </CyberCard>

          <div className="flex items-center justify-center">
            <TrustScoreMeter
              score={showLegacy ? 30 : 85}
              size="lg"
              variant={showLegacy ? "warning" : "success"}
              label={showLegacy ? "Legacy Security Score" : "Zero Trust Security Score"}
            />
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
