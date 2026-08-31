import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * Mount once near the top of the app.
 * - If the URL has a hash (e.g. "/#plans"), scroll to the element with that id.
 * - Otherwise, scroll to the top when the route changes.
 * This keeps links like "/#plans" working the same way from any page.
 */
export default function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "")
      const target = document.getElementById(id)
      if (target) {
        // wait a tick so the destination page has rendered first
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" })
        })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [pathname, hash])

  return null
}
