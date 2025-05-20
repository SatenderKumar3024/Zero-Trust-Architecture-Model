"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Menu, X, Shield } from "lucide-react"
import { motion } from "framer-motion"
import { ThemeToggle } from "@/components/theme-toggle"

const navItems = [
  { name: "Zero Trust", href: "/zero-trust" },
  { name: "ZTAA Model", href: "/ztaa-model" },
  { name: "4D Simulator", href: "/ztaa-4d-simulator" },
  { name: "Scenarios", href: "/scenarios" },
  { name: "Test Yourself", href: "/test-yourself" },
  { name: "Resources", href: "/resources" },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyber-purple/20 backdrop-blur-md bg-midnight/80">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-neon-blue" />
          <Link href="/" className="font-orbitron text-base md:text-lg font-bold text-neon-blue">
            <span className="mr-2">Satender Kumar</span>
          </Link>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative font-space-grotesk text-sm font-medium transition-colors hover:text-neon-blue",
                pathname === item.href ? "text-neon-blue" : "text-gray-400",
              )}
            >
              {pathname === item.href && (
                <motion.span
                  className="absolute -bottom-[1px] left-0 h-[2px] w-full bg-neon-blue"
                  layoutId="underline"
                />
              )}
              {item.name}
            </Link>
          ))}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile menu button */}
        <button type="button" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6 text-neon-blue" /> : <Menu className="h-6 w-6 text-neon-blue" />}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden"
        >
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block py-2 font-space-grotesk text-base font-medium",
                  pathname === item.href ? "text-neon-blue" : "text-gray-400 hover:text-neon-blue",
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  )
}
