import { contact } from "../../data/siteData.js"
import Icon from "../ui/Icon.jsx"
import "./TopBar.css"

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <p className="topbar__line">
          <Icon name="phone" size={14} />
          <span>{contact.uanLabel}: {contact.uan}</span>
        </p>
        <p className="topbar__line topbar__line--secondary">
          {contact.newConnectionLabel}: <strong>{contact.newConnection}</strong>
        </p>
      </div>
    </div>
  )
}
