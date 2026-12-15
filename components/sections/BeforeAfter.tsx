"use client"

import AnimateOnScroll from "@/components/ui/AnimateOnScroll"
import { useState } from "react"
import { ArrowRight, House } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Kitchen Renovation",
    before: { src: "/img/remodel/kitchen-before.webp", alt: "Oak cabinet doors and an open area beside the stove" },
    after: { src: "/img/remodel/kitchen-after.webp", alt: "White cabinet doors, a hanging pot rack and a butcher-block table" },
    description: "New cabinet doors brighten the kitchen, and a butcher-block table adds prep space.",
  },
  {
    title: "Deck Restoration",
    before: { src: "/img/remodel/deck-before.webp", alt: "Weathered red deck boards with the old railing removed" },
    after: { src: "/img/remodel/deck-after.webp", alt: "New wood decking and a matching railing at the corner of the deck" },
    description: "New boards and a matching wood railing replace the weathered decking.",
  },
]

export default function BeforeAfter({ standalone = false }: { standalone?: boolean }) {
  const [selected, setSelected] = useState(0)
  const project = projects[selected]
  const Heading = standalone ? "h1" : "h2"

  return (
    <section id="portfolio" className="portfolio-section" aria-labelledby="portfolio-heading">
      <Image className="portfolio-marble-bg" src="/img/remodel/marble-bg.png" alt="" fill sizes="100vw" />
      <AnimateOnScroll className="site-container portfolio-inner">
        <p className="eyebrow portfolio-eyebrow"><House size={16} /> Project Examples</p>
        <Heading id="portfolio-heading" className="section-title">Before &amp; After</Heading>
        <div className="portfolio-tabs" role="group" aria-label="Choose a project">
          {projects.map(({ title }, index) => (
            <button key={title} className="portfolio-tab" type="button"
              aria-pressed={index === selected} onClick={() => setSelected(index)}>
              {title}
            </button>
          ))}
        </div>
        <div className="portfolio-gallery" aria-live="polite">
          {(["before", "after"] as const).map(stage => (
            <figure key={project[stage].src} className="portfolio-item">
              <Image src={project[stage].src} alt={project[stage].alt} width={960} height={576}
                sizes="(max-width: 680px) 100vw, (max-width: 1280px) 50vw, 590px" />
              <figcaption>{stage}</figcaption>
            </figure>
          ))}
        </div>
        <p className="portfolio-subtitle">{project.description}</p>
        <div className="portfolio-dots" aria-hidden="true">
          {projects.map(({ title }, index) => (
            <span key={title} className={index === selected ? "portfolio-dot is-active" : "portfolio-dot"} />
          ))}
        </div>
        <a className="btn-pill" href="/#quote-form">Request a Quote <ArrowRight size={16} /></a>
      </AnimateOnScroll>
    </section>
  )
}
