import type React from "react"
import type { Metadata } from "next"
import { Indie_Flower, Funnel_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const indieFlower = Indie_Flower({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-indie",
})

const funnelDisplay = Funnel_Display({
  subsets: ["latin"],
  variable: "--font-funnel",
})

export const metadata: Metadata = {
  title: "Para Nosotros | 7 Años Juntos",
  description: "Una pequeña sorpresa para celebrar nuestro amor.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${indieFlower.variable} ${funnelDisplay.variable} antialiased bg-neutral-950 text-white`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
