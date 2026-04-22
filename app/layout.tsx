import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Hatim Unwala - MERN Stack Developer Portfolio",
    template: `%s | Hatim Unwala`
  },
  description: "MERN Stack Developer with 40+ Full Stack projects and 15+ hackathon participated",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: '/H.png',
        href: '/H.png',
      },
    ],
  },
  openGraph: {
    title: "Hatim Unwala - MERN Stack Developer Portfolio",
    description: "MERN Stack Developer with 40+ Full Stack projects and 15+ hackathon participated",
    images: [
      {
        url: '/H.png',
        width: 32,
        height: 32,
        alt: 'H Logo',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          {children}
          <Toaster />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
