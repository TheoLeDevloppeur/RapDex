import { Outlet } from 'react-router'
import NavBar from './NavBar.tsx'
import './Layout.css'

/** Cadre commun à tous les écrans : le contenu défile, la barre de navigation reste en bas. */
export default function Layout() {
  return (
    <div className="layout">
      <main className="layout-main">
        <Outlet />
      </main>
      <NavBar />
    </div>
  )
}
