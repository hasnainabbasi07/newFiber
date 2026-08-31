import { heroData } from "../../data/heroData.js"
import Button from "../ui/Button.jsx"
import "./Hero.css"

export default function Hero() {
  return (
    <section className="hero section--dark" id="home">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="tag hero__tag">{heroData.tag}</span>
          <h1 className="hero__title">
            Fiber internet that keeps up with your Islamabad.
          </h1>
          <p className="hero__subtitle">{heroData.subheading}</p>

          <div className="flex gap-sm flex--wrap hero__actions">
            <Button href={heroData.primaryCta.href} variant="primary">
              {heroData.primaryCta.label}
            </Button>
            <Button href={heroData.secondaryCta.href} variant="outline">
              {heroData.secondaryCta.label}
            </Button>
          </div>

          <dl className="hero__stats">
            {heroData.stats.map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <dt className="hero__stat-value">
                  {stat.value}
                  <span className="hero__stat-suffix">{stat.suffix}</span>
                </dt>
                <dd className="hero__stat-label text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <svg viewBox="0 0 420 420" className="hero__signal">
            <circle cx="210" cy="210" r="150" className="hero__ring hero__ring--1" />
            <circle cx="210" cy="210" r="110" className="hero__ring hero__ring--2" />
            <circle cx="210" cy="210" r="70" className="hero__ring hero__ring--3" />
            <path
              className="hero__pulse"
              d="M40 230 L140 230 L165 160 L195 290 L225 210 L260 210 L285 150 L305 250 L380 250"
              fill="none"
            />
            <circle cx="210" cy="210" r="14" className="hero__core" />
          </svg>
        </div>
      </div>
    </section>
  )
}
