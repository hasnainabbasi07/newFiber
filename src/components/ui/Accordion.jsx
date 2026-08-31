import { useState } from "react"
import Icon from "./Icon.jsx"
import "./Accordion.css"

/**
 * Reusable accordion. Pass items as [{ question, answer }, ...]
 * Only one item is open at a time.
 */
export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <div className="accordion__item" key={item.question}>
            <button
              className="accordion__trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span>{item.question}</span>
              <Icon name={isOpen ? "minus" : "plus"} size={18} className="accordion__icon" />
            </button>
            <div className={`accordion__panel ${isOpen ? "is-open" : ""}`}>
              <p className="accordion__answer text-muted">{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
