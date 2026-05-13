import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LenisProvider } from "@/components/lenis-provider"
import ClickSpark from "@/components/click-spark"
import "./globals.css"

const _inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const _jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "CLUMAZA | The Apex Guardian of 2026",
  description:
    "Forged from the legendary spirits of the Moose, Jaguar, and Eagle, CLUMAZA is the ultimate Ethereum meme token built for domination, unity, and the rise of a new era.",
  keywords: [
    "CLUMAZA",
    "Ethereum meme token",
    "ETH meme coin",
    "crypto mascot",
    "world cup meme token",
    "apex guardian",
    "Ethereum",
    "meme coin",
    "web3 community",
    "crypto culture",
    "sports meme coin",
    "2026 crypto",
    "viral meme token",
    "WORLD CUP MEME",
    "WORLD CUP TOKEN",
    "World Cup 2026 MEME",
    "world cup 2026",
    
  ],
};

export const viewport: Viewport = {
  themeColor: "#AFFF00",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ClickSpark
          sparkColor="#AFFF00"
          sparkSize={12}
          sparkRadius={20}
          sparkCount={8}
          duration={400}
          easing="ease-out"
        >
          <LenisProvider>{children}</LenisProvider>
        </ClickSpark>
        <Analytics />
      </body>
    </html>
  )
}
