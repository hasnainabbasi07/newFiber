import PageHero from "../components/ui/PageHero.jsx"
import "./AboutUs.css"

export default function PartnerWithUs() {
  return (
    <>
      <PageHero
        eyebrow="Join Our Network"
        title="Partner With Us"
      />

      {/* Intro section */}
      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">Grow Your Business With Now Fiber</h2>
          <div className="about-us__text">
            <p>
              Are you looking to expand your business portfolio? Partner with Now Fiber as a franchise, local distributor, or sales partner and bring high-speed fiber internet to more households and corporate sectors.
            </p>
            <p className="text-muted">
              We provide robust backend infrastructure, technical assistance, and attractive profit margins to help our partners succeed and scale rapidly in their regions.
            </p>
          </div>
        </div>
      </section>

      {/* Partnership Form Section */}
      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "700px" }}>
          <div style={{ background: "#fff", padding: "3rem", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
            <h2 style={{ textAlign: "center", color: "#e11d48", fontSize: "2rem", fontWeight: "700", marginBottom: "2rem" }}>
              Partner Registration Form
            </h2>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#4b5563", marginBottom: "0.5rem" }}>Company / Full Name</label>
                <input type="text" placeholder="Enter your business or full name" style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid #d1d5db", borderRadius: "8px", outline: "none" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#4b5563", marginBottom: "0.5rem" }}>Email Address</label>
                <input type="email" placeholder="Enter your email" style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid #d1d5db", borderRadius: "8px", outline: "none" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#4b5563", marginBottom: "0.5rem" }}>Phone Number</label>
                <input type="text" placeholder="Enter your contact number" style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid #d1d5db", borderRadius: "8px", outline: "none" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#4b5563", marginBottom: "0.5rem" }}>Target City / Area</label>
                <input type="text" placeholder="e.g. Islamabad / Rawalpindi" style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid #d1d5db", borderRadius: "8px", outline: "none" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#4b5563", marginBottom: "0.5rem" }}>Proposal / Message</label>
                <textarea rows="4" placeholder="Tell us about your business background..." style={{ width: "100%", padding: "0.75rem 1rem", border: "1px solid #d1d5db", borderRadius: "8px", outline: "none", resize: "vertical" }}></textarea>
              </div>
              <button type="submit" style={{ background: "#e11d48", color: "#fff", padding: "0.85rem", border: "none", borderRadius: "8px", fontWeight: "600", fontSize: "1rem", cursor: "pointer", transition: "background 0.2s" }}>
                Submit Partnership Request
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}