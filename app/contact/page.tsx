import type { Metadata } from "next"
import ContactUs from "@/components/sections/ContactUs"

export const metadata: Metadata = {
  title: "Contact Us | JP Home Services",
  description:
    "Get in touch with JP Home Services for a free estimate. Serving Virginia, DC, and Maryland.",
}

export default function ContactPage() {
  return <main><ContactUs standalone /></main>
}
