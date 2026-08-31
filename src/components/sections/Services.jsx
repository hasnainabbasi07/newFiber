import { servicesIntro, services } from "../../data/servicesData.js"
import Tabs from "../ui/Tabs.jsx"
import "./Services.css"

export default function Services() {
  return (
    <section className="section section--surface" id="services">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Solutions</span>
          <h2 className="section-title">{servicesIntro.title}</h2>
          <p className="section-lede">{servicesIntro.subtitle}</p>
        </div>

        <Tabs
          items={services}
          renderPanel={(item) => (
            <div className="services__panel">
              <h3 className="services__panel-title">{item.title}</h3>
              {item.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-muted services__panel-text">
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        />
      </div>
    </section>
  )
}
