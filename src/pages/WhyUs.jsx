import PageHero from "../components/ui/PageHero.jsx"
import { ChecklistIllustration } from "../components/ui/Illustrations.jsx"
import { whyUsHero, whyUsSections } from "../data/whyUsData.js"
import "./AboutUs.css"

export default function WhyUs() {
  const [whySection, differentSection] = whyUsSections

  return (
    <>
      <PageHero
        eyebrow={whyUsHero.eyebrow}
        title={whyUsHero.title}
        visual={<ChecklistIllustration />}
      />

      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">{whySection.heading}</h2>
          <div className="about-us__text">
            {whySection.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "" : "text-muted"}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container about-us__block">
          <h2 className="section-title">{differentSection.heading}</h2>
          <div className="about-us__text">
            {differentSection.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
