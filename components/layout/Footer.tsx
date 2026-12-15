import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"
import { contactInfo, navigationLinks } from "@/lib/data"
import { categories } from "@/lib/services"

export default function Footer() {
  return (
    <footer className="site-footer">
      <Image className="footer-bg" src="/img/remodel/about-kitchen.png" fill sizes="100vw" alt="" />
      <div className="site-container footer-inner">
        <div className="footer-grid">
          <div>
            <a className="footer-logo-box" href="/">
              <img src="/svgs/logojp.svg" width="265" height="100" alt="JP Home Services" />
            </a>
            <p className="footer-links">Remodeling Made Simple, Done Right.</p>
          </div>
          <div>
            <h2 className="footer-heading">Useful Links</h2>
            <ul className="footer-links">
              {navigationLinks.map(link => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer-heading">Services</h2>
            <ul className="footer-links">
              {categories.map(category => (
                <li key={category.id}><a href={`/services#${category.id}`}>{category.title}</a></li>
              ))}
              <li><a href="/services">All Services</a></li>
              <li><a href="/projects">Before &amp; After</a></li>
              <li><a href="/contact">Request a Quote</a></li>
            </ul>
          </div>
          <div>
            <h2 className="footer-heading">Contact Us</h2>
            <div className="footer-contact-item">
              <Phone size={18} />
              <a className="footer-contact-value" href={contactInfo.phoneHref}>{contactInfo.phoneFull}</a>
            </div>
            <div className="footer-contact-item">
              <Mail size={18} />
              <a className="footer-contact-value" href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </div>
            <div className="footer-contact-item"><MapPin size={18} />{contactInfo.address}</div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} JP Home Services. All rights reserved.</p>
          <a href="/photo-credits">Photo Credits</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
