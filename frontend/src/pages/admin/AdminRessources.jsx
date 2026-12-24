import { useEffect, useState } from 'react'
import { api } from '../../api'
import { TYPES_RESSOURCE } from '../../utils'

const VIDE = { titre: '', type: 'lien', url: '', evenementId: '' }

export default function AdminRessources() {
  const [ressources, setRessources] = useState([])
  const [evenements, setEvenements] = useState([])
  const [form, setForm] = useState(null)
  const [erreur, setErreur] = useState('')

  const charger = () => api('/ressources').then(setRessources).catch(e => setErreur(e.message))

  useEffect(() => {
    charger()
    api('/evenements').then(setEvenements)
  }, [])

  function ouvrir(r) {
    setErreur('')
    setForm(r ? { id: r.id, titre: r.titre, type: r.type, url: r.url, evenementId: r.evenement?.id ?? '' } : VIDE)
  }

  async function enregistrer(e) {
    e.preventDefault()
    setErreur('')
    const body = { ...form, evenementId: form.evenementId === '' ? null : Number(form.evenementId) }
    try {
      if (form.id) await api('/admin/ressources/' + form.id, { method: 'PUT', body })
      else await api('/admin/ressources', { method: 'POST', body })
      setForm(null)
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function supprimer(r) {
    if (!window.confirm('Supprimer la ressource « ' + r.titre + ' » ?')) return
    await api('/admin/ressources/' + r.id, { method: 'DELETE' })
    charger()
  }

  const changer = e => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <>
      <h1>Ressources</h1>
      <p className="meta">Vidéos, affiches, brochures et liens affichés sur le site. Sans événement, la ressource apparaît sur l'accueil.</p>
      <div className="barre-outils">
        <button className="btn" onClick={() => ouvrir(null)}>Ajouter une ressource</button>
      </div>

      {erreur && !form && <div className="erreur">{erreur}</div>}

      <div className="tableau-scroll">
        <table>
          <thead>
            <tr><th>Titre</th><th>Type</th><th>URL</th><th>Événement</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {ressources.map(r => (
              <tr key={r.id}>
                <td>{r.titre}</td>
                <td><span className="badge badge-violet">{r.type}</span></td>
                <td><a href={r.url} target="_blank" rel="noreferrer">{r.url}</a></td>
                <td>{r.evenement?.titre || <span className="meta">Accueil</span>}</td>
                <td>
                  <div className="actions">
                    <button className="btn btn-petit" onClick={() => ouvrir(r)}>Modifier</button>
                    <button className="btn btn-danger btn-petit" onClick={() => supprimer(r)}>Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="modale-fond">
          <form className="modale" onSubmit={enregistrer}>
            <h2>{form.id ? 'Modifier la ressource' : 'Nouvelle ressource'}</h2>
            {erreur && <div className="erreur">{erreur}</div>}
            <div className="champ"><label>Titre *</label><input name="titre" value={form.titre} onChange={changer} required maxLength={150} /></div>
            <div className="ligne-champs">
              <div className="champ">
                <label>Type *</label>
                <select name="type" value={form.type} onChange={changer}>
                  {TYPES_RESSOURCE.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="champ">
                <label>Événement</label>
                <select name="evenementId" value={form.evenementId} onChange={changer}>
                  <option value="">Aucun (accueil)</option>
                  {evenements.map(e => <option key={e.id} value={e.id}>{e.titre}</option>)}
                </select>
              </div>
            </div>
            <div className="champ"><label>URL *</label><input name="url" value={form.url} onChange={changer} required maxLength={500} placeholder="https://..." /></div>
            <div className="actions">
              <button className="btn">Enregistrer</button>
              <button type="button" className="btn btn-contour" onClick={() => setForm(null)}>Annuler</button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
