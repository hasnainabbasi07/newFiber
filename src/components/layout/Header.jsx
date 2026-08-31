import { useState, useRef } from "react"
import { Link } from "react-router-dom"
import { navLinks } from "../../data/siteData.js"
import Button from "../ui/Button.jsx"
import "./Header.css"

function NavItem({ link, onNavigate }) {
  const hasChildren = Boolean(link.children?.length)
  const [open, setOpen] = useState(false)

  const closeDropdown = () => setOpen(false)

  const handleLinkClick = () => {
    closeDropdown()
    onNavigate()
  }

  return (
    <li
      className={hasChildren ? "header__nav-item has-dropdown" : "header__nav-item"}
      {...(hasChildren
        ? {
            onMouseEnter: () => setOpen(true),
            onMouseLeave: () => setOpen(false),
          }
        : {})}
    >
      <Link
        to={link.to}
        onClick={handleLinkClick}
        onFocus={() => hasChildren && setOpen(true)}
      >
        {link.label}
        {hasChildren && (
          <span
            className="header__caret"
            aria-hidden="true"
            onClick={(e) => {
              // on touch devices, tapping the caret toggles the dropdown
              // instead of immediately navigating
              e.preventDefault()
              e.stopPropagation()
              setOpen((o) => !o)
            }}
          />
        )}
      </Link>

      {hasChildren && (
        <ul className={`header__dropdown${open ? " is-open" : ""}`}>
          {link.children.map((child) => (
            <NavItem key={child.label} link={child} onNavigate={handleLinkClick} />
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          <span className="header__logo-mark" aria-hidden="true" />
          Now Fiber
        </Link>

        <nav className={`header__nav ${menuOpen ? "is-open" : ""}`}>
          <ul className="header__nav-list">
            {navLinks.map((link) => (
              <NavItem key={link.label} link={link} onNavigate={() => setMenuOpen(false)} />
            ))}
          </ul>
          <div className="header__nav-cta">
            <Button href="/#plans" variant="primary" size="sm">
              Get Connection
            </Button>
          </div>
        </nav>

        <button
          className="header__menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}