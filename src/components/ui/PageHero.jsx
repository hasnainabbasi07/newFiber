import "./PageHero.css"

/**
 * Reusable inner-page banner.
 * visual: optional JSX (svg/illustration) shown on the right side.
 */
export default function PageHero({ eyebrow, title, visual }) {
  return (
    <section className="page-hero section--dark">
      <div className="container page-hero__grid">
        <div>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="page-hero__title">{title}</h1>
        </div>
        {visual && <div className="page-hero__visual">{visual}</div>}
      </div>
    </section>
  )
}
