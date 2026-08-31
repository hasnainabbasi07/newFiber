import PageHero from "../components/ui/PageHero.jsx"
import "./AboutUs.css"

export default function ContactUs() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
      />

      {/* Info / Support Cards Section */}
      <section className="section section--surface">
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          
          {/* Only For Employees Box */}
          <div style={{ background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
            <h3 style={{ color: "#e11d48", fontSize: "1.1rem", fontWeight: "700", marginBottom: "1rem", textTransform: "uppercase" }}>
              Only For Employees
            </h3>
            <div style={{ marginBottom: "1rem" }}>
              <p style={{ fontWeight: "600", color: "#1f2937" }}>Islamabad Region</p>
              <p className="text-muted" style={{ fontSize: "0.95rem" }}>
                For Radius: <a href="https://partner.nowfiber.com.pk" target="_blank" rel="noreferrer" style={{ color: "#e11d48" }}>partner.nowfiber.com.pk</a><br />
                For Billing: <a href="https://appil.wasooli.pk/" target="_blank" rel="noreferrer" style={{ color: "#e11d48" }}>https://appil.wasooli.pk/</a>
              </p>
            </div>
            <div>
              <p style={{ fontWeight: "600", color: "#1f2937" }}>Rawalpindi Region</p>
              <p className="text-muted" style={{ fontSize: "0.95rem" }}>
                For Billing: <a href="https://app9l.wasooli.pk/" target="_blank" rel="noreferrer" style={{ color: "#e11d48" }}>https://app9l.wasooli.pk/</a><br />
                For Radius: <a href="https://partner.nowfiber.com.pk" target="_blank" rel="noreferrer" style={{ color: "#e11d48" }}>partner.nowfiber.com.pk</a>
              </p>
            </div>
          </div>

          {/* General Support Box */}
          <div style={{ background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
            <h3 style={{ color: "#e11d48", fontSize: "1.1rem", fontWeight: "700", marginBottom: "1rem", textTransform: "uppercase" }}>
              General Support
            </h3>
            <p className="text-muted" style={{ lineHeight: "1.8", fontSize: "0.95rem" }}>
              <strong>UAN:</strong> 03 1111-014-495<br />
              <strong>For Islamabad:</strong> 0315-7222614<br />
              <strong>For Rawalpindi:</strong> 0343-5100495<br />
              <strong>New Connection:</strong> 0332-333-0614<br />
              <strong>Email:</strong> <span style={{ color: "#e11d48" }}>supportisl@nowfiber.com.pk</span>
            </p>
          </div>

        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "700px" }}>
          <div style={{ background: "#fff", padding: "3rem", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
            <h2 style={{ textAlign: "center", color: "#e11d48", fontSize: "2rem", fontWeight: "700", marginBottom: "2rem" }}>
              Get In Touch
            </h2>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#4b5563", marginBottom: "0.5rem" }}>Full Name</label>
                <input type="text" placeholder="Enter your full name" style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid #d1d5db", borderRadius: "8px", outline: "none" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#4b5563", marginBottom: "0.5rem" }}>Email Address</label>
                <input type="email" placeholder="Enter your email" style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid #d1d5db", borderRadius: "8px", outline: "none" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#4b5563", marginBottom: "0.5rem" }}>Subject</label>
                <input type="text" placeholder="What's this about?" style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid #d1d5db", borderRadius: "8px", outline: "none" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#4b5563", marginBottom: "0.5rem" }}>Your Message</label>
                <textarea rows="4" placeholder="Type your message here..." style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid #d1d5db", borderRadius: "8px", outline: "none", resize: "vertical" }}></textarea>
              </div>
              <button type="submit" style={{ background: "#e11d48", color: "#fff", padding: "0.85rem", border: "none", borderRadius: "8px", fontWeight: "600", fontSize: "1rem", cursor: "pointer", transition: "background 0.2s" }}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <div style={{ width: "100%", height: "400px", background: "#f3f4f6" }}>
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.365448375631!2d73.04788757689947!3d33.68442223877028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x605f517870123f8!2sIslamabad%2C%20Islamabad%20Capital%20Territory%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </>
  )
}