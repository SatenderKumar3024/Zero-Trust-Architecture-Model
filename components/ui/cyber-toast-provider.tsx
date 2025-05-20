"use client"

import type React from "react"
import type { ToastProps, ToastPosition } from "@/components/ui/cyber-toast"

import { createContext, useContext, useState, useCallback } from "react"
import { AnimatePresence } from "framer-motion"
import { CyberToast } from "@/components/ui/cyber-toast"
import { CyberButton } from "@/components/ui/cyber-button"

interface ToastContextProps {
  toast: (props: Omit<ToastProps, "id" | "onClose">) => string
  update: (id: string, props: Partial<Omit<ToastProps, "id" | "onClose">>) => void
  dismiss: (id: string) => void
  dismissAll: () => void
}

const ToastContext = createContext<ToastContextProps | undefined>(undefined)

interface ToastProviderProps {
  children: React.ReactNode
  position?: ToastPosition
  maxToasts?: number
  swipeDirection?: "up" | "down" | "left" | "right"
  swipeThreshold?: number
}

export function CyberToastProvider({
  children,
  position = "top-right",
  maxToasts = 5,
  swipeDirection = "right",
  swipeThreshold = 50,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  // Add a new toast
  const toast = useCallback(
    (props: Omit<ToastProps, "id" | "onClose">) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
      const newToast = { ...props, id }

      setToasts((prevToasts) => {
        // Remove oldest toasts if we exceed maxToasts
        const updatedToasts = [...prevToasts, newToast]
        if (updatedToasts.length > maxToasts) {
          return updatedToasts.slice(updatedToasts.length - maxToasts)
        }
        return updatedToasts
      })

      return id
    },
    [maxToasts],
  )

  // Update an existing toast
  const update = useCallback((id: string, props: Partial<Omit<ToastProps, "id" | "onClose">>) => {
    setToasts((prevToasts) => prevToasts.map((toast) => (toast.id === id ? { ...toast, ...props } : toast)))
  }, [])

  // Dismiss a toast
  const dismiss = useCallback((id: string) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id))
  }, [])

  // Dismiss all toasts
  const dismissAll = useCallback(() => {
    setToasts([])
  }, [])

  // Position styles
  const positionStyles = {
    "top-right": "top-0 right-0",
    "top-left": "top-0 left-0",
    "bottom-right": "bottom-0 right-0",
    "bottom-left": "bottom-0 left-0",
    "top-center": "top-0 left-1/2 -translate-x-1/2",
    "bottom-center": "bottom-0 left-1/2 -translate-x-1/2",
  }

  return (
    <ToastContext.Provider value={{ toast, update, dismiss, dismissAll }}>
      {children}
      <div
        className={`fixed z-50 flex flex-col gap-2 p-4 max-h-screen overflow-hidden ${positionStyles[position]}`}
        style={{
          maxWidth: "calc(100vw - 2rem)",
          pointerEvents: "none",
        }}
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <div key={toast.id} style={{ pointerEvents: "auto" }}>
              <CyberToast {...toast} onClose={() => dismiss(toast.id)} />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useCyberToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error("useCyberToast must be used within a CyberToastProvider")
  }

  // Helper functions for common toast types
  const success = useCallback(
    (props: Omit<ToastProps, "id" | "onClose" | "variant">) => {
      return context.toast({ ...props, variant: "success" })
    },
    [context],
  )

  const error = useCallback(
    (props: Omit<ToastProps, "id" | "onClose" | "variant">) => {
      return context.toast({ ...props, variant: "error" })
    },
    [context],
  )

  const warning = useCallback(
    (props: Omit<ToastProps, "id" | "onClose" | "variant">) => {
      return context.toast({ ...props, variant: "warning" })
    },
    [context],
  )

  const info = useCallback(
    (props: Omit<ToastProps, "id" | "onClose" | "variant">) => {
      return context.toast({ ...props, variant: "info" })
    },
    [context],
  )

  // Toast with action button
  const withAction = useCallback(
    (
      props: Omit<ToastProps, "id" | "onClose" | "action">,
      actionText: string,
      actionFn: () => void,
      actionVariant: "primary" | "warning" | "success" | "outline" | "ghost" = "primary",
    ) => {
      const action = (
        <CyberButton variant={actionVariant} size="sm" onClick={actionFn}>
          {actionText}
        </CyberButton>
      )
      return context.toast({ ...props, action })
    },
    [context],
  )

  return {
    ...context,
    success,
    error,
    warning,
    info,
    withAction,
  }
}
