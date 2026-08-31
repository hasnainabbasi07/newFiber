import PageHero from "../components/ui/PageHero.jsx"
import PlanCard from "../components/ui/PlanCard.jsx"
import { webHostingHero, webHostingIntro, webHostingPlansList } from "../data/webHostingPlansData.js"
import "./AboutUs.css"

export default function WebHostingPlans() {
  return (
    <>
      <PageHero
        eyebrow={webHostingHero.eyebrow}
        title={webHostingHero.title}
      />

      {/* Intro section */}
      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">{webHostingIntro.heading}</h2>
          <div className="about-us__text">
            {webHostingIntro.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "" : "text-muted"}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="section section--paper">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">Hosting Packages</span>
            <h2 className="section-title">Choose Your Hosting Plan</h2>
          </div>

          <div className="plans__grid" style={{ marginTop: "2rem" }}>
            {webHostingPlansList.map((plan) => (
              <PlanCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
