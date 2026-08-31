import PageHero from "../components/ui/PageHero.jsx"
import { ChecklistIllustration } from "../components/ui/Illustrations.jsx"
import Icon from "../components/ui/Icon.jsx"
import PlanCard from "../components/ui/PlanCard.jsx"
import {
  unlimitedPlansHero,
  unlimitedPlansIntro,
  keyMetricsIntro,
  keyMetrics,
  unlimitedFeaturesIntro,
  unlimitedFeatures,
  unlimitedFeaturesClosing,
  highspeedDataIntro,
  unlimitedPlansPricingIntro,
  unlimitedPlansPricing,
  unlimitedPlansPricingFootnote,
  connectionStepsIntro,
  connectionSteps,
  connectionStepsClosing,
} from "../data/unlimitedPlansData.js"
import "./UnlimitedPlans.css"

export default function UnlimitedPlans() {
  return (
    <>
      <PageHero
        eyebrow={unlimitedPlansHero.eyebrow}
        title={unlimitedPlansHero.title}
        visual={<ChecklistIllustration />}
      />

      {/* Intro copy */}
      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">{unlimitedPlansIntro.heading}</h2>
          <div className="about-us__text">
            {unlimitedPlansIntro.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "" : "text-muted"}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Key metrics */}
      <section className="section section--paper">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">{keyMetricsIntro.eyebrow}</span>
            <h2 className="section-title">{keyMetricsIntro.title}</h2>
          </div>

          <div className="key-metrics__grid">
            {keyMetrics.map((metric) => (
              <div className="key-metrics__item" key={metric.label}>
                <span className="key-metrics__icon">
                  <Icon name={metric.icon} size={24} />
                </span>
                <p className="key-metrics__label">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature bullets */}
      <section className="section section--surface">
        <div className="container about-us__block">
          <span className="eyebrow">{unlimitedFeaturesIntro.eyebrow}</span>
          <h2 className="section-title">{unlimitedFeaturesIntro.title}</h2>

          <ul className="unlimited-features__list">
            {unlimitedFeatures.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

          <p className="text-muted unlimited-features__closing">{unlimitedFeaturesClosing}</p>
        </div>
      </section>

      {/* High-speed data plans copy */}
      <section className="section section--paper">
        <div className="container about-us__block">
          <h2 className="section-title">{highspeedDataIntro.heading}</h2>
          <div className="about-us__text">
            {highspeedDataIntro.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "" : "text-muted"}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section section--surface" id="unlimited-pricing">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">{unlimitedPlansPricingIntro.eyebrow}</span>
            <h2 className="section-title">{unlimitedPlansPricingIntro.title}</h2>
          </div>

          <div className="unlimited-plans__grid">
            {unlimitedPlansPricing.map((plan) => (
              <PlanCard key={plan.name} {...plan} currency="$" />
            ))}
          </div>

          <p className="plans__footnote">
            <a href={unlimitedPlansPricingFootnote.href}>{unlimitedPlansPricingFootnote.label}</a>
          </p>
        </div>
      </section>

      {/* Connection steps */}
      <section className="section section--paper">
        <div className="container about-us__block">
          <h2 className="section-title">{connectionStepsIntro.heading}</h2>
          <p className="text-muted connection-steps__lede">{connectionStepsIntro.lede}</p>

          <ol className="connection-steps__list">
            {connectionSteps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>

          <p className="text-muted">{connectionStepsClosing}</p>
        </div>
      </section>
    </>
  )
}
