import { useParams } from "react-router-dom"
import PageHero from "../components/ui/PageHero.jsx"
import "./AboutUs.css"

const locationData = {
  islamabad: {
    title: "Now Fiber Islamabad",
    eyebrow: "Capital Region",
    description: "Now Fiber provides ultra-fast fiber optic broadband coverage across all major sectors and commercial hubs in Islamabad. Enjoy seamless streaming, gaming, and dedicated corporate connectivity with 24/7 local support.",
    address: "Office #12, Blue Area, Islamabad",
    phone: "0315-7222614"
  },
  rawalpindi: {
    title: "Now Fiber Rawalpindi",
    eyebrow: "Twin City Network",
    description: "Experience high-speed, reliable internet connectivity across Saddar, Bahria Town, DHA, and surrounding areas in Rawalpindi. Designed to meet both residential and business demands effortlessly.",
    address: "Commercial Market, Satellite Town, Rawalpindi",
    phone: "0343-5100495"
  },
  lahore: {
    title: "Now Fiber Lahore",
    eyebrow: "Expansion Network",
    description: "Bringing high-performance fiber internet and enterprise-grade cloud hosting solutions to the heart of Lahore. Experience lightning-fast speeds and uninterrupted uptime for your home and office.",
    address: "Gulberg III, Main Boulevard, Lahore",
    phone: "03 1111-014-495"
  }
}

export default function LocationDetail() {
  const { city } = useParams()
  const currentCity = locationData[city] || {
    title: "Location Not Found",
    eyebrow: "Now Fiber",
    description: "The requested location information is currently unavailable.",
    address: "Islamabad, Pakistan",
    phone: "03 1111-014-495"
  }

  return (
    <>
      <PageHero
        eyebrow={currentCity.eyebrow}
        title={currentCity.title}
      />

      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">High-Speed Fiber In {currentCity.title.replace("Now Fiber ", "")}</h2>
          <div className="about-us__text">
            <p>{currentCity.description}</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container" style={{ maxWidth: "700px" }}>
          <div style={{ background: "#fff", padding: "2.5rem", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", textAlign: "center" }}>
            <h3 style={{ color: "#e11d48", fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem" }}>
              Regional Office & Contact
            </h3>
            <p className="text-muted" style={{ lineHeight: "1.8", fontSize: "1rem" }}>
              <strong>Address:</strong> {currentCity.address}<br />
              <strong>Direct Support:</strong> {currentCity.phone}<br />
              <strong>Email:</strong> supportisl@nowfiber.com.pk
            </p>
          </div>
        </div>
      </section>
    </>
  )
}