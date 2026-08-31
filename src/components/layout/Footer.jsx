import { Link } from "react-router-dom"
import { footerData, contact, socialLinks } from "../../data/siteData.js"
import "./Footer.css"

export default function Footer() {
  return (
    <footer className="footer section--dark" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="footer__brand">Now Fiber</p>
            <p className="footer__about text-muted">{footerData.about}</p>
            <div className="footer__socials">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} className="footer__social">
                  {social.label[0]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="footer__heading">Quick links</p>
            <ul className="footer__links">
              {footerData.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer__heading">Contact us</p>
            <p className="text-muted">Phone Number UAN</p>
            <p className="footer__contact-value">{contact.uan}</p>
            <p className="text-muted" style={{ marginTop: "1rem" }}>Email</p>
            <p className="footer__contact-value">{contact.email}</p>
          </div>
        </div>

        <hr className="hairline" style={{ margin: "2.5rem 0 1.5rem" }} />

        <div className="footer__bottom">
          <p className="text-muted">{footerData.copyright}</p>
          <div className="footer__legal">
            {footerData.legalLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-muted">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
