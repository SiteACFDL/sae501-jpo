import { Link } from 'react-router-dom'
import logoBlanc from '../assets/logo-iut-blanc.svg'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="conteneur">
        <div className="footer-inner">
          <div>
            <img src={logoBlanc} alt="Université Gustave Eiffel - IUT" />
            <p>Département MMI<br />Métiers du Multimédia et de l'Internet</p>
            <p className="footer-adresse">IUT de Marne-la-Vallée, site de Meaux<br />17 rue Jablinot, 77100 Meaux</p>
          </div>
          <div>
            <p><strong>Journée Portes Ouvertes</strong></p>
            <p>
              <Link to="/programme">Programme</Link><br />
              <Link to="/formations">Formations</Link><br />
              <Link to="/autour">Autour de l'IUT</Link><br />
              <Link to="/direct">En direct</Link><br />
              <Link to="/installation-ar">Réalité augmentée</Link><br />
              <Link to="/connexion">S'inscrire</Link>
            </p>
          </div>
          <div>
            <p><strong>Liens utiles</strong></p>
            <p>
              <a href="https://iut.univ-gustave-eiffel.fr/" target="_blank" rel="noreferrer">Site de l'IUT</a><br />
              <a href="https://www.univ-gustave-eiffel.fr/" target="_blank" rel="noreferrer">Université Gustave Eiffel</a><br />
              <a href="https://www.parcoursup.gouv.fr/" target="_blank" rel="noreferrer">Parcoursup</a>
            </p>
          </div>
        </div>
        <div className="footer-bas">
          SAÉ 501 - Application de gestion de la JPO du département MMI
          <br /><Link to="/donnees-personnelles">Données personnelles</Link>
        </div>
      </div>
    </footer>
  )
}
