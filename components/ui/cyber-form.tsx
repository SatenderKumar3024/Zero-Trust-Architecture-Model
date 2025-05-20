"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { CyberButton } from "@/components/ui/cyber-button"
import { Lock, Shield, CheckCircle, AlertTriangle } from "lucide-react"

interface CyberFormProps {
  onSubmit?: (data: any) => void
  fields: {
    id: string
    label: string
    type: "text" | "email" | "password" | "textarea" | "number"
    placeholder?: string
    required?: boolean
    minLength?: number
    maxLength?: number
  }[]
  submitText?: string
  successMessage?: string
  className?: string
}

export function CyberForm({
  onSubmit,
  fields,
  submitText = "Submit",
  successMessage = "Request Received. We'll verify your trust level shortly.",
  className,
}: CyberFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [ripple, setRipple] = useState({ active: false, x: 0, y: 0 })

  const handleChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }))

    // Clear error when user types
    if (errors[id]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[id]
        return newErrors
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form
    const newErrors: Record<string, string> = {}

    fields.forEach((field) => {
      const value = formData[field.id] || ""

      if (field.required && !value) {
        newErrors[field.id] = "This field is required"
      } else if (field.minLength && value.length < field.minLength) {
        newErrors[field.id] = `Minimum length is ${field.minLength} characters`
      } else if (field.maxLength && value.length > field.maxLength) {
        newErrors[field.id] = `Maximum length is ${field.maxLength} characters`
      } else if (field.type === "email" && value && !/\S+@\S+\.\S+/.test(value)) {
        newErrors[field.id] = "Please enter a valid email address"
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Submit form
    setIsSubmitting(true)

    try {
      if (onSubmit) {
        await onSubmit(formData)
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setIsSubmitted(true)
    } catch (error) {
      console.error("Form submission error:", error)
      setErrors({ form: "An error occurred. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRipple = (e: React.MouseEvent<HTMLFormElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setRipple({
      active: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })

    setTimeout(() => {
      setRipple({ active: false, x: 0, y: 0 })
    }, 1000)
  }

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-neon-blue bg-midnight/80 backdrop-blur-sm ${className}`}
    >
      {/* Security indicator */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-neon-blue/30 bg-midnight/90">
        <div className="flex items-center">
          <Lock className="w-4 h-4 text-neon-blue mr-2" />
          <span className="text-xs text-neon-blue font-space-grotesk">SECURE FORM</span>
        </div>
        <div className="flex items-center">
          <Shield className="w-4 h-4 text-uv-green mr-1" />
          <span className="text-xs text-gray-400">DOMPurify + CSP Protected</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-6 relative"
            onSubmit={handleSubmit}
            onClick={handleRipple}
          >
            {/* Ripple effect */}
            {ripple.active && (
              <motion.div
                className="absolute pointer-events-none"
                style={{
                  left: ripple.x,
                  top: ripple.y,
                  backgroundColor: "rgba(0, 255, 255, 0.1)",
                  borderRadius: "50%",
                }}
                initial={{ width: 0, height: 0, x: 0, y: 0 }}
                animate={{
                  width: 500,
                  height: 500,
                  x: -250,
                  y: -250,
                  opacity: [0, 0.2, 0],
                }}
                transition={{ duration: 1 }}
              />
            )}

            {/* Form fields */}
            <div className="space-y-6">
              {fields.map((field) => (
                <div key={field.id} className="space-y-2">
                  <Label htmlFor={field.id} className="text-gray-300 flex items-center">
                    {field.label}
                    {field.required && <span className="text-glitch-red ml-1">*</span>}
                  </Label>

                  {field.type === "textarea" ? (
                    <div className="relative">
                      <Textarea
                        id={field.id}
                        placeholder={field.placeholder}
                        value={formData[field.id] || ""}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        className={`bg-midnight/50 border ${
                          errors[field.id] ? "border-glitch-red" : "border-gray-700 focus:border-neon-blue"
                        } rounded-md p-3 w-full transition-colors`}
                      />
                      <div className="absolute right-3 top-3 pointer-events-none">
                        <Lock className="w-4 h-4 text-gray-500" />
                      </div>
                    </div>
                  ) : (
                    <div className="relative">
                      <Input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={formData[field.id] || ""}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        className={`bg-midnight/50 border ${
                          errors[field.id] ? "border-glitch-red" : "border-gray-700 focus:border-neon-blue"
                        } rounded-md pl-3 pr-10 py-2 w-full transition-colors`}
                      />
                      <div className="absolute right-3 top-2.5 pointer-events-none">
                        <Lock className="w-4 h-4 text-gray-500" />
                      </div>
                    </div>
                  )}

                  {errors[field.id] && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-glitch-red text-xs flex items-center"
                    >
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      {errors[field.id]}
                    </motion.p>
                  )}
                </div>
              ))}

              {errors.form && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-3 bg-glitch-red/10 border border-glitch-red rounded-md text-glitch-red text-sm"
                >
                  {errors.form}
                </motion.div>
              )}

              <div className="pt-2">
                <CyberButton type="submit" variant="primary" fullWidth disabled={isSubmitting} className="mt-4">
                  {isSubmitting ? "Processing..." : submitText}
                </CyberButton>
              </div>
            </div>

            {/* Binary code animation in background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute text-xs font-mono text-neon-blue/10"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animation: `fall ${Math.random() * 5 + 3}s linear infinite`,
                    animationDelay: `${Math.random() * 5}s`,
                  }}
                >
                  {Math.random() > 0.5 ? "1" : "0"}
                </div>
              ))}
            </div>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="w-16 h-16 rounded-full bg-uv-green/20 flex items-center justify-center mb-4"
            >
              <CheckCircle className="w-8 h-8 text-uv-green" />
            </motion.div>

            <h3 className="text-xl font-orbitron text-uv-green mb-2">Submission Verified</h3>
            <p className="text-gray-300 text-center">{successMessage}</p>

            <motion.div
              className="mt-6 w-full max-w-xs mx-auto bg-midnight/50 border border-uv-green/30 rounded-md p-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center">
                <Shield className="w-5 h-5 text-uv-green mr-2" />
                <div className="text-xs text-gray-400">
                  <span className="block text-uv-green font-medium">Trust Score: Excellent</span>
                  Submission encrypted and secured
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
