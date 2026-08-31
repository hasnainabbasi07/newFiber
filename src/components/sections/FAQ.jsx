import { faqIntro, faqs } from "../../data/faqData.js"
import Accordion from "../ui/Accordion.jsx"
import "./FAQ.css"

export default function FAQ() {
  return (
    <section className="section section--paper">
      <div className="container faq__grid">
        <div className="section-head">
          <span className="eyebrow">Support</span>
          <h2 className="section-title">{faqIntro.title}</h2>
        </div>
        <Accordion items={faqs} />
      </div>
    </section>
  )
}
