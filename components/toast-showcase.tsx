"use client"

import { useState } from "react"
import { CyberCard } from "@/components/ui/cyber-card"
import { CyberButton } from "@/components/ui/cyber-button"
import { CyberDivider } from "@/components/ui/cyber-divider"
import { AnimatedSection } from "@/components/ui/animated-section"
import { useCyberToast } from "@/components/ui/cyber-toast-provider"
import { Shield, AlertTriangle, Info, CheckCircle, Terminal, Lock, User, Laptop } from "lucide-react"

export default function ToastShowcase() {
  const toast = useCyberToast()
  const [toastCount, setToastCount] = useState(0)

  const showSuccessToast = () => {
    setToastCount((prev) => prev + 1)
    toast.success({
      title: "Access Granted",
      description: "Your identity has been verified and access has been granted to the requested resource.",
      duration: 5000,
    })
  }

  const showErrorToast = () => {
    setToastCount((prev) => prev + 1)
    toast.error({
      title: "Access Denied",
      description: "Your request has been denied due to insufficient permissions or failed verification.",
      duration: 5000,
    })
  }

  const showWarningToast = () => {
    setToastCount((prev) => prev + 1)
    toast.warning({
      title: "Suspicious Activity Detected",
      description: "Unusual login attempt detected from an unrecognized device.",
      duration: 5000,
    })
  }

  const showInfoToast = () => {
    setToastCount((prev) => prev + 1)
    toast.info({
      title: "System Update",
      description: "Zero Trust security protocols have been updated to version 2.4.1.",
      duration: 5000,
    })
  }

  const showCustomToast = () => {
    setToastCount((prev) => prev + 1)
    toast.toast({
      title: "Scanning Network",
      description: "Performing deep scan of network traffic for potential threats...",
      icon: <Terminal className="h-5 w-5 text-magenta-glow" />,
      variant: "default",
      duration: 5000,
    })
  }

  const showActionToast = () => {
    setToastCount((prev) => prev + 1)
    toast.withAction(
      {
        title: "MFA Required",
        description: "Additional authentication factor required to proceed.",
        variant: "info",
        duration: 8000,
      },
      "Authenticate",
      () => {
        toast.success({
          title: "MFA Successful",
          description: "Multi-factor authentication completed successfully.",
          duration: 3000,
        })
      },
    )
  }

  const showSecurityToasts = () => {
    // Simulate a security scan sequence with multiple notifications
    toast.info({
      title: "Security Scan Initiated",
      description: "Performing comprehensive security scan...",
      icon: <Shield className="h-5 w-5" />,
      duration: 3000,
    })

    setTimeout(() => {
      toast.info({
        title: "Checking Identity",
        description: "Verifying user credentials and permissions...",
        icon: <User className="h-5 w-5" />,
        duration: 3000,
      })
    }, 1000)

    setTimeout(() => {
      toast.info({
        title: "Device Verification",
        description: "Checking device security posture and compliance...",
        icon: <Laptop className="h-5 w-5" />,
        duration: 3000,
      })
    }, 2000)

    setTimeout(() => {
      toast.success({
        title: "Security Scan Complete",
        description: "All security checks passed. Your system is secure.",
        icon: <Lock className="h-5 w-5" />,
        duration: 4000,
      })
    }, 3000)

    setToastCount((prev) => prev + 4)
  }

  return (
    <div className="container max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <AnimatedSection className="text-center mb-16">
        <h1 className="font-orbitron text-4xl sm:text-5xl font-bold text-neon-blue text-glow-blue mb-6">
          Cyberpunk Toast Notifications
        </h1>
        <p className="text-xl text-soft-white max-w-3xl mx-auto">
          Futuristic, animated toast notifications with cyberpunk styling for your Zero Trust application.
        </p>
      </AnimatedSection>

      <CyberDivider variant="primary" text="NOTIFICATION SYSTEM" glitch binary className="mb-12" />

      <AnimatedSection className="mb-16">
        <CyberCard
          title="Toast Notification System"
          subtitle="Click the buttons below to trigger different toast notifications"
          icon={<Info className="h-5 w-5 text-neon-blue" />}
          variant="primary"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h3 className="text-uv-green font-space-grotesk font-medium mb-2">Success Notifications</h3>
              <CyberButton
                variant="success"
                onClick={showSuccessToast}
                icon={<CheckCircle className="h-4 w-4" />}
                fullWidth
              >
                Access Granted
              </CyberButton>
              <p className="text-xs text-gray-400">Shows a success notification with green styling</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-glitch-red font-space-grotesk font-medium mb-2">Error Notifications</h3>
              <CyberButton
                variant="warning"
                onClick={showErrorToast}
                icon={<AlertTriangle className="h-4 w-4" />}
                fullWidth
              >
                Access Denied
              </CyberButton>
              <p className="text-xs text-gray-400">Shows an error notification with red styling</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-yellow-500 font-space-grotesk font-medium mb-2">Warning Notifications</h3>
              <CyberButton
                variant="warning"
                onClick={showWarningToast}
                icon={<AlertTriangle className="h-4 w-4" />}
                fullWidth
              >
                Suspicious Activity
              </CyberButton>
              <p className="text-xs text-gray-400">Shows a warning notification with amber styling</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-neon-blue font-space-grotesk font-medium mb-2">Info Notifications</h3>
              <CyberButton variant="primary" onClick={showInfoToast} icon={<Info className="h-4 w-4" />} fullWidth>
                System Update
              </CyberButton>
              <p className="text-xs text-gray-400">Shows an info notification with blue styling</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-magenta-glow font-space-grotesk font-medium mb-2">Custom Notifications</h3>
              <CyberButton
                variant="outline"
                onClick={showCustomToast}
                icon={<Terminal className="h-4 w-4" />}
                fullWidth
              >
                Custom Toast
              </CyberButton>
              <p className="text-xs text-gray-400">Shows a custom notification with magenta styling</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-neon-blue font-space-grotesk font-medium mb-2">Action Notifications</h3>
              <CyberButton variant="primary" onClick={showActionToast} icon={<Lock className="h-4 w-4" />} fullWidth>
                With Action Button
              </CyberButton>
              <p className="text-xs text-gray-400">Shows a notification with an action button</p>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-800 pt-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="text-neon-blue font-space-grotesk font-medium">Security Scan Sequence</h3>
                <p className="text-sm text-gray-400">Trigger a sequence of security-related notifications</p>
              </div>
              <CyberButton variant="primary" onClick={showSecurityToasts} icon={<Shield className="h-4 w-4" />}>
                Run Security Scan
              </CyberButton>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-800 pt-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-soft-white font-space-grotesk font-medium">Toast Counter</h3>
                <p className="text-sm text-gray-400">
                  You've triggered <span className="text-neon-blue">{toastCount}</span> toast notifications
                </p>
              </div>
              <CyberButton variant="outline" onClick={() => toast.dismissAll()}>
                Dismiss All
              </CyberButton>
            </div>
          </div>
        </CyberCard>
      </AnimatedSection>

      <CyberDivider variant="success" text="FEATURES" glitch binary className="mb-12" />

      <AnimatedSection className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <CyberCard title="Cyberpunk Styling" variant="primary" cornerAccent>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Neon borders with variant colors</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Glitch effect animation</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Binary code background animation</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Scan line effect</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Geometric corner accents</span>
            </li>
          </ul>
        </CyberCard>

        <CyberCard title="Interactive Features" variant="outline" cornerAccent>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Pause timer on hover</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Progress bar animation</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Interactive action buttons</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>One-click dismissal</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Smooth entrance/exit animations</span>
            </li>
          </ul>
        </CyberCard>

        <CyberCard title="Customization Options" variant="success" cornerAccent>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Multiple toast variants</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Configurable duration</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Custom icons</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Optional action buttons</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-5 w-5 text-uv-green mr-2 mt-0.5 flex-shrink-0" />
              <span>Adjustable positioning</span>
            </li>
          </ul>
        </CyberCard>
      </AnimatedSection>

      <AnimatedSection className="text-center">
        <p className="text-gray-400 mb-4">
          The toast notification system is globally available through the <code>useCyberToast</code> hook.
        </p>
        <CyberButton variant="primary" onClick={showInfoToast}>
          Try It Again
        </CyberButton>
      </AnimatedSection>
    </div>
  )
}
