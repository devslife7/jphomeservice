import AnimateOnScroll from "@/components/ui/AnimateOnScroll"
import { ArrowRight, CheckCircle2, House } from "lucide-react"
import Image from "next/image"

export default function AboutUs() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <AnimateOnScroll stagger className="site-container about-grid">
        <Image
          className="about-photo"
          src="/img/remodel/about-kitchen.png"
          alt="White kitchen with a dark island and marble countertops"
          width={1036}
          height={996}
          sizes="(min-width: 820px) 50vw, 100vw"
        />
        <div>
          <p className="eyebrow"><House size={16} /> Our Company</p>
          <h2 id="about-heading" className="section-title">Meet JP Home Services</h2>
          <p className="about-lead">A family-owned team serving Virginia, Washington, DC, and Maryland.</p>
          <p className="section-copy">
            For over a decade, we’ve helped local homeowners remodel kitchens,
            restore decks and tackle everyday repairs. We visit your home to
            scope the work, agree on a timeline with you and walk through the
            finished project together.
          </p>
          <ul className="checklist">
            {["Licensed and insured", "Free on-site estimates", "Craftsmanship warranties", "Regular project updates"].map(value => (
              <li key={value}><CheckCircle2 size={18} className="check-icon" /> {value}</li>
            ))}
          </ul>
          <a className="btn-pill" href="#portfolio">View Gallery <ArrowRight size={16} /></a>
        </div>
      </AnimateOnScroll>
    </section>
  )
}
