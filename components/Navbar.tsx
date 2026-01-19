'use client'

import { useState } from 'react'
import Link from 'next/link'

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'CRM', href: '/crm' },
  { name: 'Habit Tracker', href: '/habit-tracker' },
  { name: 'Website', href: '/website' },
  { name: 'App', href: '/app-product' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">

          <Link href="/" className="text-lg font-semibold text-white">
            Product<span className="text-cyan-400">Hub</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-gray-300 hover:text-white transition"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            ☰
          </button>

        </div>
      </header>

      {/* Mobile Sidebar */}
      {open && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/60"
          />

          {/* Sidebar */}
          <aside className="fixed left-0 top-0 z-50 h-full w-64 bg-black border-r border-white/10 p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-semibold text-white">
                Product<span className="text-cyan-400">Hub</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-gray-300 hover:text-white transition"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </aside>
        </>
      )}
    </>
  )
}
