import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { useAuth } from '../AuthContext'
import { formatDateCourte, horaire, LIBELLES_STATUT, COULEURS_STATUT } from '../utils'

export default function MonEspace() {
  const { user } = useAuth()
  const [onglet, setOnglet] = useState('itineraire')
  const [inscriptions, setInscriptions] = useState([])
  const [candidatures, setCandidatures] = useState([])
  const [participations, setParticipations] = useState([])
  const [quiz, setQuiz] = useState([])
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    api('/inscriptions').then(setInscriptions)
    api('/candidatures').then(setCandidatures)
    api('/participations').then(setParticipations)
    api('/quiz').then(setQuiz)
  }, [])

  const actives = inscriptions
    .filter(i => i.statut !== 'ANNULEE')
    .sort((a, b) => (a.ordreVisite ?? 999) - (b.ordreVisite ?? 999))

  async function deplacer(index, sens) {
    const liste = [...actives]
    const cible = index + sens
    if (cible < 0 || cible >= liste.length) return
    ;[liste[index], liste[cible]] = [liste[cible], liste[index]]
    try {
      const resultat = await api('/inscriptions/itineraire', { method: 'PUT', body: liste.map(i => i.id) })
      setInscriptions(resultat)
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function annulerInscription(inscription) {
    if (!window.confirm('Annuler votre inscription à « ' + inscription.evenement.titre + ' » ?')) return
    await api('/inscriptions/' + inscription.id + '/annuler', { method: 'POST' })
    api('/inscriptions').then(setInscriptions)
  }

  async function actionCandidature(candidature, action) {
    setErreur('')
    try {
      await api('/candidatures/' + candidature.id + '/' + action, { method: 'POST' })
      api('/candidatures').then(setCandidatures)
    } catch (err) {
      setErreur(err.message)
    }
  }

  return (
    <div className="conteneur">
      <div className="fil-ariane"><Link to="/">Accueil</Link> / Mon espace</div>
      <h1 className="titre-page">Bonjour {user.prenom}</h1>
      <p className="sous-titre">Retrouvez votre itinéraire de visite, vos candidatures et vos questionnaires.</p>

      <div className="onglets">
        <button className={onglet === 'itineraire' ? 'actif' : ''} onClick={() => setOnglet('itineraire')}>Mon itinéraire</button>
        <button className={onglet === 'candidatures' ? 'actif' : ''} onClick={() => setOnglet('candidatures')}>Mes candidatures</button>
        <button className={onglet === 'quiz' ? 'actif' : ''} onClick={() => setOnglet('quiz')}>Questionnaires</button>
      </div>

      {erreur && <div className="erreur">{erreur}</div>}

      {onglet === 'itineraire' && (
        <>
          {actives.length === 0 ? (
            <p className="vide">Vous n'êtes inscrit à aucun événement. <Link to="/programme">Voir le programme</Link></p>
          ) : (
            <>
              <p>Organisez l'ordre de votre visite avec les flèches.</p>
              <ol className="itineraire">
                {actives.map((i, index) => (
                  <li key={i.id}>
                    <span className="numero">{index + 1}</span>
                    <div className="infos">
                      <strong>{i.evenement.titre}</strong><br />
                      <span className="meta">{horaire(i.evenement)} - {i.evenement.lieu}</span>
                    </div>
                    <span className={'badge ' + COULEURS_STATUT[i.statut]}>{LIBELLES_STATUT[i.statut]}</span>
                    <div className="actions">
                      <button className="btn btn-contour btn-petit" onClick={() => deplacer(index, -1)} disabled={index === 0} aria-label="Monter">▲</button>
                      <button className="btn btn-contour btn-petit" onClick={() => deplacer(index, 1)} disabled={index === actives.length - 1} aria-label="Descendre">▼</button>
                      <button className="btn btn-danger btn-petit" onClick={() => annulerInscription(i)}>Annuler</button>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
        </>
      )}

      {onglet === 'candidatures' && (
        <>
          {candidatures.length === 0 ? (
            <p className="vide">Aucune candidature. <Link to="/formations">Voir les formations</Link></p>
          ) : (
            <div className="tableau-scroll">
              <table>
                <thead>
                  <tr><th>Formation</th><th>Statut</th><th>Date d'envoi</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {candidatures.map(c => (
                    <tr key={c.id}>
                      <td>{c.formation.intitule}</td>
                      <td><span className={'badge ' + COULEURS_STATUT[c.statut]}>{LIBELLES_STATUT[c.statut]}</span></td>
                      <td>{formatDateCourte(c.dateDepot)}</td>
                      <td className="actions">
                        {c.statut === 'BROUILLON' && (
                          <button className="btn btn-vert btn-petit" onClick={() => actionCandidature(c, 'soumettre')}>Envoyer</button>
                        )}
                        {c.statut !== 'ANNULEE' && (
                          <button className="btn btn-danger btn-petit" onClick={() => actionCandidature(c, 'annuler')}>Annuler</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="meta" style={{ marginTop: 16 }}>Une candidature envoyée ne vaut pas admission à la formation.</p>
        </>
      )}

      {onglet === 'quiz' && (
        <>
          {quiz.length === 0 && <p className="vide">Aucun questionnaire disponible.</p>}
          <div className="grille">
            {quiz.map(q => {
              const participation = participations.find(p => p.quiz.id === q.id)
              return (
                <div className="carte" key={q.id}>
                  <h3>{q.titre}</h3>
                  <p>{q.description}</p>
                  <p className="meta">{q.nbQuestions} questions - {q.evenement.titre}</p>
                  <div className="bas">
                    {participation?.soumise
                      ? <span className="badge badge-vert">Répondu le {formatDateCourte(participation.dateSoumission)}</span>
                      : <Link to={'/quiz/' + q.id} className="btn btn-vert btn-petit">Répondre</Link>}
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
