import { Link, useParams } from 'react-router'

/** Écran Détail d'une carte : grand visuel, rareté, dates (étape 5). */
export default function Detail() {
  const { id } = useParams()

  return (
    <>
      <Link to="/" className="label">
        ← Retour
      </Link>
      <header className="screen-header" style={{ marginTop: 'var(--space-lg)' }}>
        <p className="label">Carte {id}</p>
        <h1 className="title">Détail</h1>
      </header>
      <div className="placeholder">
        <p className="text-small">Le visuel et les infos de la carte arrivent à l'étape 5.</p>
      </div>
    </>
  )
}
