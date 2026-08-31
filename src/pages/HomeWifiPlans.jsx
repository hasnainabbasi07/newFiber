import PageHero from "../components/ui/PageHero.jsx"
import { ChecklistIllustration } from "../components/ui/Illustrations.jsx"
import PlanCard from "../components/ui/PlanCard.jsx"
import { homeWifiHero, homeWifiIntro, homeWifiPlansList } from "../data/homeWifiPlansData.js"
import "./AboutUs.css"

export default function HomeWifiPlans() {
  return (
    <>
      <PageHero
        eyebrow={homeWifiHero.eyebrow}
        title={homeWifiHero.title}
        visual={<ChecklistIllustration />}
      />

      {/* Intro section */}
      <section className="section section--surface">
        <div className="container about-us__block">
          <h2 className="section-title">{homeWifiIntro.heading}</h2>
          <div className="about-us__text">
            {homeWifiIntro.paragraphs.map((paragraph, index) => (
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
            <span className="eyebrow">Wireless Packages</span>
            <h2 className="section-title">Select Your Wifi Plan</h2>
          </div>

          <div className="plans__grid" style={{ marginTop: "2rem" }}>
            {homeWifiPlansList.map((plan) => (
              <PlanCard key={plan.name} {...plan} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}