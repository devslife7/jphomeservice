import type { Metadata } from "next"
import BeforeAfter from "@/components/sections/BeforeAfter"

export const metadata: Metadata = {
  title: "Project Examples | JP Home Services",
  description: "Compare before and after photos of a kitchen update and deck restoration for ideas for your home.",
}

export default function ProjectsPage() {
  return <main><BeforeAfter standalone /></main>
}
