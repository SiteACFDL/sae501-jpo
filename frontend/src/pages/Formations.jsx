import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { useAuth } from '../AuthContext'
import { LIBELLES_STATUT, COULEURS_STATUT } from '../utils'
import { photos } from '../photos'
import BandeauPage from '../components/BandeauPage'
import Reveal from '../components/Reveal'

export default function Formations() {
  const { user } = useAuth()
  const [formations, setFormations] = useState([])
  const [candidatures, setCandidatures] = useState([])
  const [message, setMessage] = useState('')
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    api('/formations').then(setFormations).catch(e => setErreur(e.message))
  }, [])

  useEffect(() => {
    if (user) api('/candidatures').then(setCandidatures)
    else setCandidatures([])
  }, [user])

  async function candidater(formation) {
    setErreur('')
    setMessage('')
    try {
      await api('/candidatures', { method: 'POST', body: { formationId: formation.id } })
      setMessage('Brouillon de candidature créé. Vous pouvez l\'envoyer depuis votre espace.')
      api('/candidatures').then(setCandidatures)
    } catch (err) {
      setErreur(err.message)
    }
  }

  return (
    <>
      <BandeauPage
        photo={photos.standEtudiants}
        titre="Nos formations"
        ariane="Formations"
        sousTitre="Les parcours du BUT Métiers du Multimédia et de l'Internet."
      />
      <div className="conteneur section">
        {message && <div className="succes">{message} <Link to="/mon-espace">Mon espace</Link></div>}
        {erreur && <div className="erreur">{erreur}</div>}

        <div className="grille">
          {formations.map((f, i) => {
            const candidature = candidatures.find(c => c.formation.id === f.id && c.statut !== 'ANNULEE')
            return (
              <Reveal className="carte carte-survol" delai={i} key={f.id}>
                <span className="badge badge-vert" style={{ alignSelf: 'flex-start', marginBottom: 10 }}>
                  {f.niveau} - {f.dureeAnnees} an{f.dureeAnnees > 1 ? 's' : ''}
                </span>
                <h3>{f.intitule}</h3>
                <p>{f.description}</p>
                <div className="bas">
                  {!user && <Link to="/connexion" className="btn btn-petit">Se connecter pour candidater</Link>}
                  {user && !candidature && <button className="btn btn-petit" onClick={() => candidater(f)}>Candidater</button>}
                  {candidature && (
                    <span className={'badge ' + COULEURS_STATUT[candidature.statut]}>
                      Candidature : {LIBELLES_STATUT[candidature.statut]}
                    </span>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </>
  )
}
