import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "LEADRUM 🥁 - Prospectez intelligent",
  description:
    "Leadrum scrape Google Maps, analyse chaque site web avec l'IA et vous livre uniquement les entreprises avec un site à refaire + le pitch parfait.",
  generator: "v0.app",
  keywords: ["prospection", "agence web", "freelance", "leads", "IA", "Google Maps", "scraping"],
  authors: [{ name: "LEADRUM" }],
  openGraph: {
    title: "LEADRUM 🥁 - Prospectez intelligent",
    description: "Ne prospectez que des clients qui ont BESOIN de vous",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
