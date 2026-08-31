import PageHero from "../components/ui/PageHero.jsx"
import { SignalIllustration } from "../components/ui/Illustrations.jsx"
import PlanCard from "../components/ui/PlanCard.jsx"
import { broadbandHero, broadbandIntro, broadbandPlansList } from "../data/broadbandplansData.js"
import "./AboutUs.css"

export default function BroadbandPlans() {
  return (
    <>
      <PageHero
        eyebrow={broadbandHero.eyebrow}
        title={broadbandHero.title}
        visual={<SignalIllustration />}
      />

      {/* Intro section */}
      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">{broadbandIntro.heading}</h2>
          <div className="about-us__text">
            {broadbandIntro.paragraphs.map((paragraph, index) => (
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
            <span className="eyebrow">Packages</span>
            <h2 className="section-title">Choose Your Speed</h2>
          </div>

          <div className="plans__grid" style={{ marginTop: "2rem" }}>
            {broadbandPlansList.map((plan) => (
              <PlanCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}