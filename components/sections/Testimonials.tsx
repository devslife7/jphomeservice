import Image from "next/image"

const testimonials = [
  {
    name: "Sarah M.",
    location: "Arlington, VA",
    rating: 5,
    text: "JP Home Services transformed our outdated kitchen into a modern masterpiece. The team was professional, on time, and the craftsmanship exceeded our expectations.",
    service: "Kitchen Remodel",
  },
  {
    name: "David R.",
    location: "Fairfax, VA",
    rating: 5,
    text: "We hired them for deck installation and couldn't be happier. They helped us design the perfect outdoor space and built it to last. Highly recommend!",
    service: "Deck Installation",
  },
  {
    name: "Maria L.",
    location: "Bethesda, MD",
    rating: 5,
    text: "From painting to plumbing repairs, they've handled multiple projects for us. Always reliable, fair pricing, and great communication throughout.",
    service: "Multiple Services",
  },
  {
    name: "James K.",
    location: "Alexandria, VA",
    rating: 5,
    text: "The trim and carpentry work they did in our home is absolutely beautiful. Attention to detail is next level. We've already booked them for our next project.",
    service: "Carpentry & Trim",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section" aria-label="Client testimonials">
      <Image className="testimonials-bg" src="/img/remodel/service-flooring.png" alt="" fill sizes="100vw" />
      <div className="site-container testimonials-grid">
        {testimonials.map(({ name, location, rating, text, service }) => (
          <article key={name} className="testimonial-card">
            <div>
              <div className="testimonial-head">
                <span className="stars" aria-label={`${rating} out of 5 stars`}>{"★".repeat(rating)}</span>
                <span className="testimonial-badge">{service}</span>
              </div>
              <blockquote className="testimonial-quote">“{text}”</blockquote>
            </div>
            <div className="testimonial-author">
              <span className="author-avatar" aria-hidden="true">{name.split(" ").map(word => word[0]).join("")}</span>
              <div>
                <p className="author-name">{name}</p>
                <p className="author-role">{location}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
