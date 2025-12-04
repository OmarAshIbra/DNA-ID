import type React from "react"
// FILE: app/layout.tsx
import "./globals.css"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "My Genome ID",
  description: "Future of personalized preventive medicine",
    generator: 'v0.app'
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/personal-map", label: "Personal Map" },
  { href: "/plan", label: "My Plan" },
  { href: "/risks", label: "Risks" },
  { href: "/assistant", label: "Genome Assistant" },
  { href: "/settings", label: "Settings" },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-20">
          <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl border border-teal-400 flex items-center justify-center">
                <span className="text-teal-400 text-lg font-semibold">🧬</span>
              </div>
              <div className="leading-tight">
                <p className="font-semibold text-sm sm:text-base">My Genome ID</p>
                <p className="text-[11px] text-slate-400">Saudi Genome 2040 – هويتي الجينية</p>
              </div>
            </div>
            <nav className="hidden md:flex gap-4 text-sm">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-slate-300 hover:text-teal-400 transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6 pb-20 md:pb-10">{children}</main>

        {/* Mobile bottom nav */}
        <nav className="fixed bottom-0 inset-x-0 md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur">
          <div className="flex justify-around text-[11px] py-1">
            <Link href="/dashboard" className="flex flex-col items-center gap-0.5">
              <span>🏠</span>
              <span>Home</span>
            </Link>
            <Link href="/personal-map" className="flex flex-col items-center gap-0.5">
              <span>🗺️</span>
              <span>Map</span>
            </Link>
            <Link href="/plan" className="flex flex-col items-center gap-0.5">
              <span>✅</span>
              <span>Plan</span>
            </Link>
            <Link href="/assistant" className="flex flex-col items-center gap-0.5">
              <span>🤖</span>
              <span>AI</span>
            </Link>
          </div>
        </nav>
      </body>
    </html>
  )
}
