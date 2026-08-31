import Button from "./Button.jsx"
import "./PlanCard.css"

export default function PlanCard({ name, speed, price, perks, highlighted, tag, currency = "Rs" }) {
  return (
    <div className={`plan-card ${highlighted ? "plan-card--highlighted" : ""}`}>
      {tag && <span className="plan-card__tag">{tag}</span>}
      <p className="plan-card__name">{name}</p>
      <p className="plan-card__speed text-muted">{speed}</p>

      <p className="plan-card__price">
        <span className="plan-card__currency">{currency}</span>
        {price}
        <span className="plan-card__period">/month</span>
      </p>

      <ul className="plan-card__perks">
        {perks.map((perk) => (
          <li key={perk}>{perk}</li>
        ))}
      </ul>

      <Button href="/#contact" variant={highlighted ? "primary" : "ghost"} block>
        Choose Plan
      </Button>
    </div>
  )
}
