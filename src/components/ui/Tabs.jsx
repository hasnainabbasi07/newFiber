import { useState } from "react"
import "./Tabs.css"

/**
 * Reusable tabs.
 * items: [{ id, tabLabel, ...anything else }]
 * renderPanel: (activeItem) => JSX
 */
export default function Tabs({ items, renderPanel }) {
  const [activeId, setActiveId] = useState(items[0]?.id)
  const activeItem = items.find((item) => item.id === activeId) || items[0]

  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist">
        {items.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={item.id === activeId}
            className={`tabs__trigger ${item.id === activeId ? "is-active" : ""}`}
            onClick={() => setActiveId(item.id)}
          >
            {item.tabLabel}
          </button>
        ))}
      </div>
      <div className="tabs__panel" role="tabpanel">
        {renderPanel(activeItem)}
      </div>
    </div>
  )
}
