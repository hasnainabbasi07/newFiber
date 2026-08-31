import { aboutData } from "../../data/aboutData.js"
import "./About.css"

export default function About() {
  return (
    <section className="section section--surface about" id="about">
      <div className="container about__grid">
        <div className="section-head">
          <span className="eyebrow">Why Now Fiber</span>
          <h2 className="section-title">{aboutData.title}</h2>
        </div>
        <div className="about__body">
          {aboutData.paragraphs.map((paragraph, index) => (
            <p key={index} className={index > 0 ? "text-muted" : ""}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
