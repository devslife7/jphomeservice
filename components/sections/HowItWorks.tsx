import AnimateOnScroll from "@/components/ui/AnimateOnScroll"
import { Phone, ClipboardList, Hammer, ThumbsUp } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Get in Touch",
    description:
      "Call us or fill out the contact form. Tell us about your project and we'll schedule a visit.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Free Estimate",
    description:
      "We'll assess the work on-site and provide a detailed, no-obligation quote — no surprises.",
  },
  {
    number: "03",
    icon: Hammer,
    title: "We Get to Work",
    description:
      "Our skilled team completes the project on schedule, keeping you informed every step of the way.",
  },
  {
    number: "04",
    icon: ThumbsUp,
    title: "You're Happy",
    description:
      "We do a final walkthrough with you to make sure everything meets your expectations.",
  },
]

export default function HowItWorks() {
  return (
    <section id="process" className="steps-section" aria-label="Our process">
      <AnimateOnScroll stagger className="site-container steps-grid">
        {steps.map(({ number, icon: Icon, title, description }) => (
          <article key={number} className={number === "02" ? "step-card is-highlighted" : "step-card"}>
            <div className="step-icon-circle"><Icon size={30} strokeWidth={1.6} /></div>
            <h2 className="step-title">{number}. {title}</h2>
            <p className="step-desc">{description}</p>
          </article>
        ))}
      </AnimateOnScroll>
    </section>
  )
}
