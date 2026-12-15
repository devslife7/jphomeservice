import Hero from "@/components/sections/Hero"
import HowItWorks from "@/components/sections/HowItWorks"
import Featured from "@/components/sections/Featured"
import AboutUs from "@/components/sections/AboutUs"
import Stats from "@/components/sections/Stats"
import BeforeAfter from "@/components/sections/BeforeAfter"
import ContactUs from "@/components/sections/ContactUs"

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <Featured />
      <AboutUs />
      <Stats />
      <BeforeAfter />
      <ContactUs />
    </main>
  )
}
