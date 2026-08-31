import PageHero from "../components/ui/PageHero.jsx"
import { ChecklistIllustration, DeviceIllustration } from "../components/ui/Illustrations.jsx"
import { aboutUsHero, aboutUsSections } from "../data/aboutUsData.js"
import "./AboutUs.css"

export default function AboutUs() {
  const [aboutSection, coverageSection] = aboutUsSections

  return (
    <>
      <PageHero
        eyebrow={aboutUsHero.eyebrow}
        title={aboutUsHero.title}
        visual={<ChecklistIllustration />}
      />

      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">{aboutSection.heading}</h2>
          <div className="about-us__text">
            {aboutSection.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "" : "text-muted"}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="about-us__device">
          <DeviceIllustration />
        </div>
      </div>

      <section className="section section--paper">
        <div className="container about-us__block">
          <h2 className="section-title">{coverageSection.heading}</h2>
          <div className="about-us__text">
            {coverageSection.paragraphs.map((paragraph, index) => (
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
