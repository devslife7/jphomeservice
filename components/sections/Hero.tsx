import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <img
        className="hero-bg"
        src="/img/remodel/hero-kitchen.webp"
        alt=""
        width={1902}
        height={827}
        fetchPriority="high"
      />
      <div className="site-container">
        <div className="hero-content">
          <h1 id="hero-heading">Remodeling Made Simple, Done Right.</h1>
          <p className="hero-subtitle">
            We remodel kitchens and bathrooms, restore decks, and handle home repairs
            across Virginia, Maryland, and Washington, DC.
          </p>
          <a className="btn-pill" href="#quote-form">Get a Free Estimate <ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}
