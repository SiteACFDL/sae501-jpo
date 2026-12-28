import { useEffect, useState } from 'react'
import { api } from '../../api'
import { useAuth } from '../../AuthContext'
import { horaire, LIBELLES_STATUT, COULEURS_STATUT, TRANSPORTS, TYPES_BAC, TYPES_PUBLIC } from '../../utils'

const VIDE = { prenom: '', nom: '', email: '', username: '', password: '', role: 'VISITEUR', typePublic: '', typeBac: '', distanceKm: '', transport: '' }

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

  function ouvrir(v) {
    setErreur('')
    setEdition(v ? { ...v, typePublic: v.typePublic || '', typeBac: v.typeBac || '', distanceKm: v.distanceKm ?? '', transport: v.transport || '' } : VIDE)
  }

  async function enregistrer(e) {
    e.preventDefault()
    setErreur('')
    const { username, nom, prenom, email, role, typePublic, typeBac, transport, password } = edition
    const body = { username, nom, prenom, email, role, typePublic, typeBac, transport, distanceKm: edition.distanceKm === '' ? null : Number(edition.distanceKm) }
    try {
      if (edition.id) await api('/admin/utilisateurs/' + edition.id, { method: 'PUT', body })
      else await api('/admin/utilisateurs', { method: 'POST', body: { ...body, password } })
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
      <div className="barre-outils">
        <button className="btn" onClick={() => ouvrir(null)}>Ajouter un participant</button>
      </div>

      <form className="barre-outils" onSubmit={rechercher}>
        <input placeholder="Nom, prénom, email..." value={recherche} onChange={e => setRecherche(e.target.value)} />
        <button className="btn btn-petit">Rechercher</button>
        {recherche && <button type="button" className="btn btn-contour btn-petit" onClick={() => { setRecherche(''); charger('') }}>Effacer</button>}
      </form>

      {erreur && !edition && <div className="erreur">{erreur}</div>}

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
                    <button className="btn btn-petit" onClick={() => ouvrir(v)}>Modifier</button>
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
            <h2>{edition.id ? 'Modifier le participant' : 'Nouveau participant'}</h2>
            {erreur && <div className="erreur">{erreur}</div>}
            <div className="ligne-champs">
              <div className="champ"><label>Prénom</label><input name="prenom" value={edition.prenom} onChange={changer} required maxLength={80} /></div>
              <div className="champ"><label>Nom</label><input name="nom" value={edition.nom} onChange={changer} required maxLength={80} /></div>
            </div>
            <div className="champ"><label>Email</label><input type="email" name="email" value={edition.email} onChange={changer} required maxLength={150} /></div>
            <div className="champ"><label>Identifiant</label><input name="username" value={edition.username} onChange={changer} required minLength={3} maxLength={50} /></div>
            {!edition.id && (
              <div className="champ">
                <label>Mot de passe</label>
                <input name="password" value={edition.password} onChange={changer} required minLength={8} maxLength={100} autoComplete="off" />
                <small className="meta">8 caractères minimum, à donner au participant</small>
              </div>
            )}
            <div className="ligne-champs">
              <div className="champ">
                <label>Type de public</label>
                <select name="typePublic" value={edition.typePublic} onChange={changer}>
                  <option value="">Non renseigné</option>
                  {TYPES_PUBLIC.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="champ">
                <label>Type de bac</label>
                <select name="typeBac" value={edition.typeBac} onChange={changer}>
                  <option value="">Non renseigné</option>
                  {TYPES_BAC.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="ligne-champs">
              <div className="champ"><label>Distance domicile - IUT (km)</label><input type="number" name="distanceKm" min="0" max="2000" step="0.1" value={edition.distanceKm} onChange={changer} /></div>
              <div className="champ">
                <label>Moyen de transport</label>
                <select name="transport" value={edition.transport} onChange={changer}>
                  <option value="">Non renseigné</option>
                  {TRANSPORTS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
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
