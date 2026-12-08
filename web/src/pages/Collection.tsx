import { Link } from 'react-router'

/** Écran Collection : la grille des cartes (étape 2). Pour l'instant vide. */
export default function Collection() {
  return (
    <>
      <header className="screen-header">
        <p className="label">Ma collection</p>
        <h1 className="title">0 carte</h1>
      </header>
      <div className="placeholder">
        <p className="text-small">Aucune carte, va voir un concert !</p>
        <Link to="/ajouter" className="primary-button">
          Ajouter une carte
        </Link>
        {/* Lien provisoire pour tester l'écran Détail, en attendant les vraies cartes */}
        <Link to="/carte/exemple" className="text-small">
          Voir une carte d'exemple
        </Link>
      </div>
    </>
  )
}
