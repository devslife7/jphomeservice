import type { Metadata } from "next"
import FAQ from "@/components/sections/FAQ"
import CTABanner from "@/components/sections/CTABanner"
import AnimateOnScroll from "@/components/ui/AnimateOnScroll"

export const metadata: Metadata = {
  title: "FAQ | JP Home Services",
  description:
    "Frequently asked questions about JP Home Services — estimates, service areas, licensing, timelines, and more.",
}

export default function FAQPage() {
  return (
    <main>
      <FAQ />
      <AnimateOnScroll>
        <CTABanner />
      </AnimateOnScroll>
    </main>
  )
}
