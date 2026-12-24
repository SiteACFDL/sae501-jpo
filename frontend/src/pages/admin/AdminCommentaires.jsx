import { useEffect, useState } from 'react'
import { api } from '../../api'
import { formatDateCourte } from '../../utils'

export default function AdminCommentaires() {
  const [commentaires, setCommentaires] = useState([])
  const [evenementId, setEvenementId] = useState('')
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    api('/admin/commentaires').then(setCommentaires).catch(e => setErreur(e.message))
  }, [])

  async function supprimer(c) {
    if (!window.confirm('Supprimer ce commentaire ?')) return
    await api('/commentaires/' + c.id, { method: 'DELETE' })
    setCommentaires(commentaires.filter(x => x.id !== c.id))
  }

  const evenements = [...new Map(commentaires.map(c => [c.evenement.id, c.evenement])).values()]
  const filtres = evenementId ? commentaires.filter(c => c.evenement.id === Number(evenementId)) : commentaires

  return (
    <>
      <h1>Commentaires et retours</h1>
      <p className="meta">Retours laissés par les visiteurs sur les événements, pour améliorer l'organisation des prochaines JPO.</p>

      <div className="barre-outils">
        <select value={evenementId} onChange={e => setEvenementId(e.target.value)}>
          <option value="">Tous les événements</option>
          {evenements.map(e => <option key={e.id} value={e.id}>{e.titre}</option>)}
        </select>
        <span className="meta">{filtres.length} commentaire(s)</span>
      </div>

      {erreur && <div className="erreur">{erreur}</div>}

      <div className="tableau-scroll">
        <table>
          <thead>
            <tr><th>Date</th><th>Auteur</th><th>Événement</th><th>Commentaire</th><th></th></tr>
          </thead>
          <tbody>
            {filtres.map(c => (
              <tr key={c.id}>
                <td>{formatDateCourte(c.dateCreation)}</td>
                <td>{c.auteur}</td>
                <td>{c.evenement.titre}</td>
                <td>{c.contenu}</td>
                <td><button className="btn btn-danger btn-petit" onClick={() => supprimer(c)}>Supprimer</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
