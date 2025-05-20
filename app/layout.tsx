import type React from "react"
import type { Metadata } from "next"
import { Inter, Orbitron, Space_Grotesk } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import { ThemeProvider } from "@/components/theme-provider"
import { CyberToastProvider } from "@/components/ui/cyber-toast-provider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

export const metadata: Metadata = {
  title: "Trust No One: Enter the Zero Trust Zone",
  description: "From WiFi to Workload — Everyone's Guilty Until Verified",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${orbitron.variable} ${spaceGrotesk.variable} font-sans bg-midnight text-white min-h-screen flex flex-col`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <CyberToastProvider position="top-right" maxToasts={5}>
            <Header />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-cyber-purple/20 py-6">
              <div className="container flex flex-col md:flex-row justify-between items-center">
                <div className="flex items-center mb-4 md:mb-0">
                  <span className="font-orbitron text-neon-blue mr-2">Satender Kumar</span>
                  <span className="text-gray-400 text-sm">© {new Date().getFullYear()} Zero Trust Cybersecurity</span>
                </div>
                <div className="flex items-center gap-4">
                  <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors">
                    Privacy Policy
                  </a>
                  <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors">
                    Terms of Use
                  </a>
                  <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors">
                    Contact
                  </a>
                </div>
              </div>
            </footer>
          </CyberToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
