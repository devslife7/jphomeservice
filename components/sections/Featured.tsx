"use client"

import AnimateOnScroll from "@/components/ui/AnimateOnScroll"
import { useRef } from "react"
import { ArrowRight, ArrowLeft, House } from "lucide-react"
import Image from "next/image"

const services = [
  {
    title: "Painting Services",
    category: "interior-exterior",
    image: "/img/painting.png",
    alt: "Interior and exterior painting",
  },
  {
    title: "Carpentry & Trim",
    category: "interior-exterior",
    image: "/img/carpentry.avif",
    alt: "Carpentry and trim work",
  },
  {
    title: "Plumbing Services",
    category: "plumbing-electrical",
    image: "/img/plumbing.jpg",
    alt: "Plumbing services",
  },
  {
    title: "Decks & Fences",
    category: "outdoor-services",
    image: "/img/deck1.jpg",
    alt: "Deck and fence installation",
  },
]

export default function Featured() {
  const track = useRef<HTMLDivElement>(null)

  function move(direction: number) {
    const row = track.current
    if (!row) return
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left
    const max = row.scrollWidth - row.clientWidth
    if (direction === 1 && row.scrollLeft >= max - 1) row.scrollTo({ left: 0 })
    else if (direction === -1 && row.scrollLeft <= 1) row.scrollTo({ left: max })
    else row.scrollBy({ left: direction * step })
  }

  return (
    <section id="services" className="services-section" aria-labelledby="services-heading">
      <AnimateOnScroll stagger className="site-container services-layout" id="featured">
        <div>
          <p className="eyebrow"><House size={16} /> What We Offer</p>
          <h2 id="services-heading" className="section-title">Home Remodeling and Repairs</h2>
          <p className="section-copy">
            Explore our interior and exterior work, plumbing and light electrical
            services, and outdoor projects.
          </p>
          <a className="btn-pill" href="/services">All 16 Services <ArrowRight size={16} /></a>
        </div>
        <div className="services-carousel-wrap">
          <div ref={track} className="services-track" role="region" aria-label="Featured services" tabIndex={0}>
            {services.map(service => (
              <a key={service.title} className="service-card" href={`/services#${service.category}`}>
                <Image className="service-card-img" src={service.image} alt={service.alt} fill sizes="300px" />
                <div className="service-card-body">
                  <h3 className="service-card-title">{service.title}</h3>
                  <span className="service-card-link">Read More</span>
                </div>
              </a>
            ))}
          </div>
          <div className="carousel-controls">
            <button type="button" className="carousel-btn" aria-label="Previous service" onClick={() => move(-1)}><ArrowLeft size={19} /></button>
            <button type="button" className="carousel-btn" aria-label="Next service" onClick={() => move(1)}><ArrowRight size={19} /></button>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  )
}
