import type { Metadata } from "next"
import "@fontsource-variable/inter"
import "@fontsource-variable/roboto-slab"
import "./globals.css"
import "./remodel.css"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

export const metadata: Metadata = {
  metadataBase: new URL("https://jphomeservices.com"),
  title: "JP Home Services",
  description:
    "Remodeling, painting, carpentry, plumbing and deck repairs in Virginia, Washington, DC, and Maryland. Request a free on-site estimate.",
  keywords: [
    "home services",
    "plumbing",
    "painting",
    "carpentry",
    "deck building",
    "home repair",
  ],
  openGraph: {
    title: "JP Home Services",
    description:
      "Professional home services including plumbing, painting, carpentry, and deck building.",
    siteName: "JP Home Services",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "JP Home Services",
    description:
      "Professional home services including plumbing, painting, carpentry, and deck building.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body id="top" className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
