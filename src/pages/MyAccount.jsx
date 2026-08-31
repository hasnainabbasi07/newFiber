import PageHero from "../components/ui/PageHero.jsx"
import "./AboutUs.css"

export default function MyAccount() {
  return (
    <>
      <PageHero
        eyebrow="Customer Portal"
        title="My Account"
      />

      {/* Intro Section */}
      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">Manage Your Now Fiber Account</h2>
          <div className="about-us__text">
            <p>
              Welcome to your centralized customer portal. Here you can easily manage your internet subscription, view active bandwidth packages, track billing history, and access regional management tools.
            </p>
            <p className="text-muted">
              Select your respective regional billing or radius portal below to login securely and manage your account details.
            </p>
          </div>
        </div>
      </section>

      {/* Portals Grid Section */}
      <section className="section section--paper">
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          
          {/* Islamabad Region Portal */}
          <div style={{ background: "#fff", padding: "2.5rem", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
            <h3 style={{ color: "#e11d48", fontSize: "1.3rem", fontWeight: "700", marginBottom: "1rem" }}>
              Islamabad Region Portals
            </h3>
            <p className="text-muted" style={{ marginBottom: "1.5rem", fontSize: "0.95rem" }}>
              Access your Islamabad connection billing records and network radius controls.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="https://appil.wasooli.pk/" target="_blank" rel="noreferrer" style={{ padding: "0.75rem 1rem", background: "#f3f4f6", borderRadius: "8px", fontWeight: "600", color: "#1f2937", textDecoration: "none" }}>
                Billing Portal (Wasooli) →
              </a>
              <a href="https://partner.nowfiber.com.pk" target="_blank" rel="noreferrer" style={{ padding: "0.75rem 1rem", background: "#f3f4f6", borderRadius: "8px", fontWeight: "600", color: "#1f2937", textDecoration: "none" }}>
                Radius Management →
              </a>
            </div>
          </div>

          {/* Rawalpindi Region Portal */}
          <div style={{ background: "#fff", padding: "2.5rem", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
            <h3 style={{ color: "#e11d48", fontSize: "1.3rem", fontWeight: "700", marginBottom: "1rem" }}>
              Rawalpindi Region Portals
            </h3>
            <p className="text-muted" style={{ marginBottom: "1.5rem", fontSize: "0.95rem" }}>
              Access your Rawalpindi connection billing records and network settings.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="https://app9l.wasooli.pk/" target="_blank" rel="noreferrer" style={{ padding: "0.75rem 1rem", background: "#f3f4f6", borderRadius: "8px", fontWeight: "600", color: "#1f2937", textDecoration: "none" }}>
                Billing Portal (Wasooli) →
              </a>
              <a href="https://partner.nowfiber.com.pk" target="_blank" rel="noreferrer" style={{ padding: "0.75rem 1rem", background: "#f3f4f6", borderRadius: "8px", fontWeight: "600", color: "#1f2937", textDecoration: "none" }}>
                Radius Management →
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}