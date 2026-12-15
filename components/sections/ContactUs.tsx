import AnimateOnScroll from "@/components/ui/AnimateOnScroll"
import Image from "next/image"
import { House, Mail, MapPin, Phone, ArrowRight } from "lucide-react"
import { contactInfo } from "@/lib/data"
import { categories } from "@/lib/services"
import ContactForm from "./ContactForm"

const mapUrl = "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d36093.48986257273!2d-77.15705092411386!3d38.872872950293186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1693938889264!5m2!1sen!2sus"

export default function ContactUs({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2"
  return (
    <>
      <section className="quote-section" aria-labelledby="quote-heading">
        <div className="quote-photo-wrap">
          <Image className="quote-photo" src="/img/remodel/quote-kitchen.png" alt="Sage green kitchen cabinetry and quartz countertops"
            fill sizes="(max-width: 860px) 100vw, 50vw" />
        </div>
        <AnimateOnScroll className="quote-form-wrap" id="quote-form">
          <p className="eyebrow"><House size={16} /> Let’s Talk</p>
          <Heading id="quote-heading" className="section-title">Request a Free Estimate</Heading>
          <p className="section-copy">
            Tell us what you have in mind. We’ll set up a visit and give you a detailed quote with no obligation.
          </p>
          <ContactForm>
            {categories.map(category => (
              <optgroup key={category.id} label={category.title}>
                {category.services.map(service => <option key={service.name}>{service.name}</option>)}
              </optgroup>
            ))}
          </ContactForm>
        </AnimateOnScroll>
      </section>
      <section id="contact" className="location-section" aria-labelledby="location-heading">
        <div className="site-container">
          <div className="location-header">
            <div>
              <p className="eyebrow"><MapPin size={16} /> Service Area</p>
              <h2 id="location-heading" className="section-title">Virginia, Washington, DC, and Maryland</h2>
            </div>
            <a className="btn-pill" href={contactInfo.phoneHref}><Phone size={16} /> Call Us</a>
          </div>
          <AnimateOnScroll stagger className="location-grid">
            <div>
              <p className="section-copy">
                We visit homes in Arlington, Fairfax, Alexandria, Washington, DC, Bethesda,
                Silver Spring and surrounding communities. Call or email us to check your address.
              </p>
              <div className="find-us-card">
                <Image className="studio-thumb" src="/img/remodel/studio-thumb.png" width={352} height={280} alt="" />
                <div>
                  <h3 className="find-us-title">JP Home Services</h3>
                  <ul className="find-us-list">
                    <li><a href={`mailto:${contactInfo.email}`}><Mail size={16} />{contactInfo.email}</a></li>
                    <li><a href={contactInfo.phoneHref}><Phone size={16} />{contactInfo.phoneFull}</a></li>
                  </ul>
                </div>
              </div>
              <a className="btn-pill" href="/faq">Frequently Asked Questions <ArrowRight size={16} /></a>
            </div>
            <iframe src={mapUrl} className="map-link-card" width="100%" height="340"
              title="Washington, DC area map" loading="lazy" />
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
