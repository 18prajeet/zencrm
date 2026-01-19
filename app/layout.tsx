import './globals.css'
import Navbar from '@/components/Navbar'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Product Showcase',
  description: 'Minimal product showcase built with Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${inter.className} bg-black text-white`}
      >
        <Navbar />
      <div className="pt-16">
      {children}
      </div>

      </body>
    </html>
  )
}
