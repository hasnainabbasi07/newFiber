import { featuresIntro, features } from "../../data/featuresData.js"
import Icon from "../ui/Icon.jsx"
import "./Features.css"

export default function Features() {
  return (
    <section className="section section--paper">
      <div className="container features__grid">
        <div className="section-head features__intro">
          <span className="eyebrow">Our Features</span>
          <h2 className="section-title">Built around how you actually use the internet</h2>
          <p className="section-lede">{featuresIntro.paragraph}</p>
          <p className="section-lede">{featuresIntro.closing}</p>
        </div>

        <ul className="features__list">
          {features.map((feature) => (
            <li className="features__row" key={feature.title}>
              <span className="features__icon">
                <Icon name={feature.icon} size={22} />
              </span>
              <div>
                <p className="features__row-title">{feature.title}</p>
                <p className="text-muted">{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
