import { useEffect, useState } from 'react'
import { api } from '../../api'
import { useAuth } from '../../AuthContext'
import { horaire, LIBELLES_STATUT, COULEURS_STATUT } from '../../utils'

export default function AdminParticipants() {
  const { user, rafraichir } = useAuth()
  const [utilisateurs, setUtilisateurs] = useState([])
  const [recherche, setRecherche] = useState('')
  const [edition, setEdition] = useState(null)
  const [detail, setDetail] = useState(null)
  const [erreur, setErreur] = useState('')

  function charger(q = recherche) {
    api('/admin/utilisateurs' + (q ? '?q=' + encodeURIComponent(q) : '')).then(setUtilisateurs).catch(e => setErreur(e.message))
  }

  useEffect(() => {
    charger('')
  }, [])

  function rechercher(e) {
    e.preventDefault()
    charger()
  }

  async function enregistrer(e) {
    e.preventDefault()
    setErreur('')
    try {
      await api('/admin/utilisateurs/' + edition.id, {
        method: 'PUT',
        body: { username: edition.username, nom: edition.nom, prenom: edition.prenom, email: edition.email, role: edition.role }
      })
      if (edition.id === user.id) rafraichir()
      setEdition(null)
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function supprimer(v) {
    if (!window.confirm('Supprimer ' + v.prenom + ' ' + v.nom + ' et toutes ses données ?')) return
    try {
      await api('/admin/utilisateurs/' + v.id, { method: 'DELETE' })
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function voir(v) {
    const inscriptions = await api('/admin/utilisateurs/' + v.id + '/inscriptions')
    setDetail({ utilisateur: v, inscriptions })
  }

  const changer = e => setEdition({ ...edition, [e.target.name]: e.target.value })

  return (
    <>
      <h1>Participants</h1>

      <form className="barre-outils" onSubmit={rechercher}>
        <input placeholder="Nom, prénom, email..." value={recherche} onChange={e => setRecherche(e.target.value)} />
        <button className="btn btn-petit">Rechercher</button>
        {recherche && <button type="button" className="btn btn-contour btn-petit" onClick={() => { setRecherche(''); charger('') }}>Effacer</button>}
      </form>

      {erreur && <div className="erreur">{erreur}</div>}

      <div className="tableau-scroll">
        <table>
          <thead>
            <tr><th>Nom</th><th>Identifiant</th><th>Email</th><th>Rôle</th><th>Inscriptions</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {utilisateurs.map(v => (
              <tr key={v.id}>
                <td>{v.prenom} {v.nom}</td>
                <td>{v.username}</td>
                <td>{v.email}</td>
                <td><span className={'badge ' + (v.role === 'ADMIN' ? 'badge-violet' : '')}>{v.role === 'ADMIN' ? 'Admin' : 'Visiteur'}</span></td>
                <td>{v.nbInscriptions}</td>
                <td>
                  <div className="actions">
                    <button className="btn btn-contour btn-petit" onClick={() => voir(v)}>Voir</button>
                    <button className="btn btn-petit" onClick={() => setEdition({ ...v })}>Modifier</button>
                    {v.id !== user.id && <button className="btn btn-danger btn-petit" onClick={() => supprimer(v)}>Supprimer</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {edition && (
        <div className="modale-fond">
          <form className="modale" onSubmit={enregistrer}>
            <h2>Modifier le participant</h2>
            {erreur && <div className="erreur">{erreur}</div>}
            <div className="ligne-champs">
              <div className="champ"><label>Prénom</label><input name="prenom" value={edition.prenom} onChange={changer} required maxLength={80} /></div>
              <div className="champ"><label>Nom</label><input name="nom" value={edition.nom} onChange={changer} required maxLength={80} /></div>
            </div>
            <div className="champ"><label>Email</label><input type="email" name="email" value={edition.email} onChange={changer} required maxLength={150} /></div>
            <div className="champ"><label>Identifiant</label><input name="username" value={edition.username} onChange={changer} required minLength={3} maxLength={50} /></div>
            <div className="champ">
              <label>Niveau d'accès</label>
              <select name="role" value={edition.role} onChange={changer} disabled={edition.id === user.id}>
                <option value="VISITEUR">Visiteur</option>
                <option value="ADMIN">Administrateur</option>
              </select>
            </div>
            <div className="actions">
              <button className="btn">Enregistrer</button>
              <button type="button" className="btn btn-contour" onClick={() => { setEdition(null); setErreur('') }}>Annuler</button>
            </div>
          </form>
        </div>
      )}

      {detail && (
        <div className="modale-fond" onClick={() => setDetail(null)}>
          <div className="modale" onClick={e => e.stopPropagation()}>
            <h2>{detail.utilisateur.prenom} {detail.utilisateur.nom}</h2>
            <p className="meta">{detail.utilisateur.email}</p>
            <p className="meta">{detail.utilisateur.typePublic || '-'} - Bac : {detail.utilisateur.typeBac || '-'} - {detail.utilisateur.distanceKm ?? '-'} km - {detail.utilisateur.transport || '-'}</p>
            {detail.inscriptions.length === 0 && <p className="vide">Aucune inscription.</p>}
            {detail.inscriptions.map(i => (
              <div className="commentaire" key={i.id}>
                <strong>{i.evenement.titre}</strong> <span className="meta">{horaire(i.evenement)}</span><br />
                <span className={'badge ' + COULEURS_STATUT[i.statut]}>{LIBELLES_STATUT[i.statut]}</span>
              </div>
            ))}
            <button className="btn" style={{ marginTop: 16 }} onClick={() => setDetail(null)}>Fermer</button>
          </div>
        </div>
      )}
    </>
  )
}
