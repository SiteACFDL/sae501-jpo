import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { formatDate, horaire, placesRestantes } from '../utils'
import { photos, photoEvenement } from '../photos'
import BandeauPage from '../components/BandeauPage'
import Reveal from '../components/Reveal'

export default function Programme() {
  const [evenements, setEvenements] = useState([])
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    api('/evenements').then(setEvenements).catch(e => setErreur(e.message))
  }, [])

  const parJour = {}
  evenements.forEach(e => {
    const jour = formatDate(e.dateDebut)
    if (!parJour[jour]) parJour[jour] = []
    parJour[jour].push(e)
  })

  return (
    <>
      <BandeauPage
        photo={photos.hallFoule}
        titre="Programme de la JPO"
        ariane="Programme"
        sousTitre="Inscrivez-vous aux activités qui vous intéressent pour construire votre itinéraire de visite."
      />

      <div className="conteneur section">
        {erreur && <div className="erreur">{erreur}</div>}

        {Object.entries(parJour).map(([jour, liste]) => (
          <div key={jour} style={{ marginBottom: 40 }}>
            <Reveal as="h2" className="titre-section">{jour}</Reveal>
            <div className="grille">
              {liste.map((e, i) => {
                const places = placesRestantes(e)
                return (
                  <Reveal className="carte carte-photo carte-survol" delai={i % 3} key={e.id}>
                    <div className="carte-image">
                      <img src={photoEvenement(e)} alt="" loading="lazy" />
                      <span className="carte-heure">{horaire(e)}</span>
                    </div>
                    <div className="carte-corps">
                      <h3>{e.titre}</h3>
                      <p>{e.description}</p>
                      <p className="meta">{e.lieu}</p>
                      <div className="bas">
                        <Link to={'/programme/' + e.id} className="btn btn-petit">Détails et inscription</Link>
                        {e.complet
                          ? <span className="badge badge-rouge">Complet</span>
                          : places !== null && <span className="badge badge-vert">{places} places restantes</span>}
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
