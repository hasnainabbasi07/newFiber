import { plansIntro, plans, plansFootnote } from "../../data/plansData.js"
import PlanCard from "../ui/PlanCard.jsx"
import "./Plans.css"

export default function Plans() {
  return (
    <section className="section section--paper" id="plans">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">{plansIntro.subtitle}</span>
          <h2 className="section-title">{plansIntro.title}</h2>
        </div>

        <div className="plans__grid">
          {plans.map((plan) => (
            <PlanCard key={plan.name} {...plan} />
          ))}
        </div>

        <p className="plans__footnote">
          <a href={plansFootnote.href}>{plansFootnote.label}</a>
        </p>
      </div>
    </section>
  )
}
