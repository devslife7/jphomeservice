import { contactInfo, navigationLinks } from "@/lib/data"
import { ArrowRight, Mail, Phone } from "lucide-react"
import { MobileMenu } from "./MobileMenu"
import Link from "next/link"

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="utility-bar">
        <Link className="brand-logo-link" href="/">
          <img className="brand-logo" src="/svgs/logojp.svg" width="265" height="100" alt="JP Home Services" />
        </Link>
        <div className="header-contacts">
          <a href={`mailto:${contactInfo.email}`} className="header-contact-item">
            <Mail aria-hidden="true" />
            <span>
              <span className="contact-label">Email</span>
              <span className="contact-value">{contactInfo.email}</span>
            </span>
          </a>
          <a href={contactInfo.phoneHref} className="header-contact-item">
            <Phone aria-hidden="true" />
            <span>
              <span className="contact-label">Call Us</span>
              <span className="contact-value">{contactInfo.phone}</span>
            </span>
          </a>
        </div>
        <a className="mobile-estimate" href="/#quote-form">Free Estimate <ArrowRight size={16} /></a>
      </div>
      <div className="nav-band">
        <div className="header-inner">
          <a className="mobile-quick-call" href={contactInfo.phoneHref}>
            <Phone size={17} /> {contactInfo.phone}
          </a>
          <nav className="site-nav" aria-label="Primary">
            <ul className="site-menu">
              {navigationLinks.map(({ href, label }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
            <a className="btn-pill btn-pill-white nav-cta-inline" href="/#quote-form">
              Request a Quote <ArrowRight size={16} />
            </a>
          </nav>
          <MobileMenu links={navigationLinks} className="lg:hidden" />
        </div>
      </div>
    </header>
  )
}
