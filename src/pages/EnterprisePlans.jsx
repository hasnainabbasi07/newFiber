import PageHero from "../components/ui/PageHero.jsx"
import { ChecklistIllustration } from "../components/ui/Illustrations.jsx"
import PlanCard from "../components/ui/PlanCard.jsx"
import { enterpriseHero, enterpriseIntro, enterprisePlansList } from "../data/enterprisePlansData.js"
import "./AboutUs.css"

export default function EnterprisePlans() {
  return (
    <>
      <PageHero
        eyebrow={enterpriseHero.eyebrow}
        title={enterpriseHero.title}
        visual={<ChecklistIllustration />}
      />

      {/* Intro section */}
      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">{enterpriseIntro.heading}</h2>
          <div className="about-us__text">
            {enterpriseIntro.paragraphs.map((paragraph, index) => (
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
            <span className="eyebrow">Enterprise Packages</span>
            <h2 className="section-title">Tailored Solutions For Your Business</h2>
          </div>

          <div className="plans__grid" style={{ marginTop: "2rem" }}>
            {enterprisePlansList.map((plan) => (
              <PlanCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}