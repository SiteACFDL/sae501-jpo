import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import logo from '../assets/logo-iut.svg'

export default function Header() {
  const { user, estAdmin, logout } = useAuth()
  const [ouvert, setOuvert] = useState(false)
  const [defile, setDefile] = useState(false)
  const navigate = useNavigate()

  
  useEffect(() => {
    const surDefilement = () => setDefile(window.scrollY > 10)
    window.addEventListener('scroll', surDefilement)
    return () => window.removeEventListener('scroll', surDefilement)
  }, [])

  async function deconnexion() {
    await logout()
    setOuvert(false)
    navigate('/')
  }

  const fermer = () => setOuvert(false)

  return (
    <header className={'header' + (defile ? ' defile' : '') + (user ? ' connecte' : '')}>
      <div className="conteneur header-inner">
        <Link to="/" className="header-logo" onClick={fermer}>
          <img src={logo} alt="Université Gustave Eiffel - IUT" />
          <span>JPO MMI</span>
        </Link>

        <button className={'burger' + (ouvert ? ' ouvert' : '')} onClick={() => setOuvert(!ouvert)} aria-label="Ouvrir le menu">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={'nav' + (ouvert ? ' ouvert' : '')}>
          <NavLink to="/" end onClick={fermer}>Accueil</NavLink>
          <NavLink to="/programme" onClick={fermer}>Programme</NavLink>
          <NavLink to="/formations" onClick={fermer}>Formations</NavLink>
          <NavLink to="/autour" onClick={fermer}>Autour de l'IUT</NavLink>
          {!estAdmin && <NavLink to="/direct" onClick={fermer}>En direct</NavLink>}
          <NavLink to="/installation-ar" onClick={fermer}>Visite AR</NavLink>
          {user && <NavLink to="/mon-espace" onClick={fermer}>Mon espace</NavLink>}
          {estAdmin && <NavLink to="/admin" onClick={fermer}>Administration</NavLink>}
          {user ? (
            <button className="btn btn-contour btn-petit" onClick={deconnexion}>Déconnexion</button>
          ) : (
            <Link to="/connexion" className="btn btn-petit" onClick={fermer}>Connexion</Link>
          )}
        </nav>
      </div>
    </header>
  )
}
