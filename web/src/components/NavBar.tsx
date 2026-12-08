import { NavLink } from 'react-router'
import './NavBar.css'

/** Barre de navigation du bas, style appli mobile. « Ajouter » est mis en avant au centre. */
export default function NavBar() {
  return (
    <nav className="navbar" aria-label="Navigation principale">
      <NavLink to="/" end className="navbar-item">
        <CollectionIcon />
        <span>Collection</span>
      </NavLink>
      <NavLink to="/ajouter" className="navbar-item navbar-add">
        <span className="navbar-add-bubble">
          <PlusIcon />
        </span>
        <span>Ajouter</span>
      </NavLink>
      <NavLink to="/profil" className="navbar-item">
        <ProfileIcon />
        <span>Profil</span>
      </NavLink>
    </nav>
  )
}

function CollectionIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="7.5" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="13.5" y="3" width="7.5" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="3" y="16" width="7.5" height="5" rx="1.5" fill="currentColor" />
      <rect x="13.5" y="16" width="7.5" height="5" rx="1.5" fill="currentColor" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function ProfileIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
