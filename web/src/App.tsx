import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout.tsx'
import Collection from './pages/Collection.tsx'
import Ajouter from './pages/Ajouter.tsx'
import Detail from './pages/Detail.tsx'
import Profil from './pages/Profil.tsx'

// Les 4 écrans de la v1. Layout affiche l'écran courant et la barre de navigation du bas.
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Collection /> },
      { path: '/ajouter', element: <Ajouter /> },
      { path: '/carte/:id', element: <Detail /> },
      { path: '/profil', element: <Profil /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
