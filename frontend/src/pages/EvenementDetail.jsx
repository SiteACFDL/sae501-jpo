import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api'
import { useAuth } from '../AuthContext'
import { formatDate, formatDateCourte, horaire, placesRestantes, LIBELLES_STATUT, COULEURS_STATUT } from '../utils'
import FormulaireInscription from '../components/FormulaireInscription'
import ListeRessources from '../components/ListeRessources'
import Reveal from '../components/Reveal'
import { photoEvenement } from '../photos'

export default function EvenementDetail() {
  const { id } = useParams()
  const { user, estAdmin, rafraichir } = useAuth()
  const [evenement, setEvenement] = useState(null)
  const [ressources, setRessources] = useState([])
  const [quiz, setQuiz] = useState([])
  const [commentaires, setCommentaires] = useState([])
  const [mesInscriptions, setMesInscriptions] = useState([])
  const [nouveau, setNouveau] = useState('')
  const [edition, setEdition] = useState(null)
  const [erreur, setErreur] = useState('')

  function charger() {
    api('/evenements/' + id).then(setEvenement).catch(e => setErreur(e.message))
    api('/evenements/' + id + '/ressources').then(setRessources)
    api('/evenements/' + id + '/quiz').then(setQuiz)
    api('/evenements/' + id + '/commentaires').then(setCommentaires)
  }

  useEffect(() => {
    charger()
  }, [id])

  useEffect(() => {
    if (user) api('/inscriptions').then(setMesInscriptions)
    else setMesInscriptions([])
  }, [user, id])

  async function envoyerCommentaire(e) {
    e.preventDefault()
    setErreur('')
    try {
      await api('/evenements/' + id + '/commentaires', { method: 'POST', body: { contenu: nouveau } })
      setNouveau('')
      api('/evenements/' + id + '/commentaires').then(setCommentaires)
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function modifierCommentaire(e) {
    e.preventDefault()
    try {
      await api('/commentaires/' + edition.id, { method: 'PUT', body: { contenu: edition.contenu } })
      setEdition(null)
      api('/evenements/' + id + '/commentaires').then(setCommentaires)
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function supprimerCommentaire(c) {
    if (!window.confirm('Supprimer ce commentaire ?')) return
    await api('/commentaires/' + c.id, { method: 'DELETE' })
    setCommentaires(commentaires.filter(x => x.id !== c.id))
  }

  function apresInscription() {
    api('/inscriptions').then(setMesInscriptions)
    api('/evenements/' + id).then(setEvenement)
    rafraichir()
  }

  if (!evenement) {
    return <div className="conteneur section">{erreur ? <div className="erreur">{erreur}</div> : 'Chargement...'}</div>
  }

  const monInscription = mesInscriptions.find(i => i.evenement.id === evenement.id && i.statut !== 'ANNULEE')
  const places = placesRestantes(evenement)
  const termine = new Date(evenement.dateFin) < new Date()

  return (
    <div className="conteneur">
      <div className="fil-ariane">
        <Link to="/">Accueil</Link> / <Link to="/programme">Programme</Link> / {evenement.titre}
      </div>

      <div className="deux-colonnes">
        <div>
          <div className="carte-date">{formatDate(evenement.dateDebut)} - {horaire(evenement)}</div>
          <h1 className="titre-page">{evenement.titre}</h1>
          <p className="meta">{evenement.lieu}</p>
          <Reveal className="photo-evenement">
            <img src={photoEvenement(evenement)} alt={evenement.lieu} />
          </Reveal>
          <p>{evenement.description}</p>

          {ressources.length > 0 && (
            <>
              <h2 className="titre-section" style={{ marginTop: 40 }}>Ressources</h2>
              <ListeRessources ressources={ressources} />
            </>
          )}

          {quiz.length > 0 && (
            <>
              <h2 className="titre-section" style={{ marginTop: 40 }}>Questionnaire</h2>
              {quiz.map(q => (
                <div className="encadre" key={q.id} style={{ marginBottom: 12 }}>
                  <strong>{q.titre}</strong>
                  <p>{q.description}</p>
                  <Link to={'/quiz/' + q.id} className="btn btn-vert btn-petit">Répondre</Link>
                </div>
              ))}
            </>
          )}

          <h2 className="titre-section" style={{ marginTop: 40 }}>Commentaires ({commentaires.length})</h2>
          {erreur && <div className="erreur">{erreur}</div>}

          {user ? (
            <form onSubmit={envoyerCommentaire} className="champ">
              <textarea rows="3" value={nouveau} onChange={e => setNouveau(e.target.value)}
                        placeholder="Laissez un commentaire sur cet événement..." maxLength={1000} required />
              <button className="btn btn-petit" style={{ marginTop: 8 }}>Publier</button>
            </form>
          ) : (
            <p><Link to="/connexion">Connectez-vous</Link> pour laisser un commentaire.</p>
          )}

          {commentaires.length === 0 && <p className="vide">Aucun commentaire pour le moment.</p>}
          {commentaires.map(c => (
            <div className="commentaire" key={c.id}>
              <span className="auteur">{c.auteur}</span> <span className="meta">- {formatDateCourte(c.dateCreation)}</span>
              {edition?.id === c.id ? (
                <form onSubmit={modifierCommentaire} className="champ">
                  <textarea rows="3" value={edition.contenu} maxLength={1000}
                            onChange={e => setEdition({ ...edition, contenu: e.target.value })} required />
                  <div className="actions" style={{ marginTop: 8 }}>
                    <button className="btn btn-petit">Enregistrer</button>
                    <button type="button" className="btn btn-contour btn-petit" onClick={() => setEdition(null)}>Annuler</button>
                  </div>
                </form>
              ) : (
                <p style={{ margin: '6px 0' }}>{c.contenu}</p>
              )}
              {user && edition?.id !== c.id && (
                <div className="actions">
                  {c.auteurId === user.id && (
                    <button className="btn btn-contour btn-petit" onClick={() => setEdition({ id: c.id, contenu: c.contenu })}>Modifier</button>
                  )}
                  {(c.auteurId === user.id || estAdmin) && (
                    <button className="btn btn-danger btn-petit" onClick={() => supprimerCommentaire(c)}>Supprimer</button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <aside>
          <div className="encadre">
            <h3 style={{ marginTop: 0, color: 'var(--violet)' }}>Inscription</h3>
            {places !== null && <p><strong>{places}</strong> place(s) restante(s) sur {evenement.capacite}</p>}
            {places === null && <p>Accès libre, inscription conseillée.</p>}

            {termine ? (
              <p className="vide">Cet événement est terminé.</p>
            ) : monInscription ? (
              <>
                <div className="succes">Vous êtes inscrit à cet événement.</div>
                <p>Statut : <span className={'badge ' + COULEURS_STATUT[monInscription.statut]}>{LIBELLES_STATUT[monInscription.statut]}</span></p>
                <Link to="/mon-espace">Voir mon itinéraire</Link>
              </>
            ) : evenement.complet ? (
              <div className="erreur">Cet événement est complet.</div>
            ) : user ? (
              <FormulaireInscription evenementId={evenement.id} utilisateur={user} onInscrit={apresInscription} />
            ) : (
              <p><Link to="/connexion" className="btn">Se connecter pour s'inscrire</Link></p>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
