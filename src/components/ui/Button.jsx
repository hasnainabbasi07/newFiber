/**
 * Reusable Button/Link.
 * variant: "primary" | "ember" | "outline" | "ghost"
 * Renders an <a> when href is provided, otherwise a <button>.
 */
export default function Button({
  children,
  href,
  variant = "primary",
  size,
  block = false,
  onClick,
  type = "button",
  className = "",
}) {
  const classes = [
    "btn",
    `btn--${variant}`,
    size === "sm" ? "btn--sm" : "",
    block ? "btn--block" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  )
}
