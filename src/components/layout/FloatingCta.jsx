import "./FloatingCta.css"

export default function FloatingCta({ label = "Get Connection", href = "/#plans" }) {
  return (
    <a href={href} className="floating-cta">
      {label}
    </a>
  )
}
