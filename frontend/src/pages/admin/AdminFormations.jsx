import { useEffect, useState } from 'react'
import { api } from '../../api'
import { formatDateCourte, LIBELLES_STATUT, COULEURS_STATUT } from '../../utils'

const VIDE = { intitule: '', description: '', niveau: 'Bac+3', dureeAnnees: 3 }

export default function AdminFormations() {
  const [formations, setFormations] = useState([])
  const [candidatures, setCandidatures] = useState([])
  const [form, setForm] = useState(null)
  const [erreur, setErreur] = useState('')

  function charger() {
    api('/formations').then(setFormations).catch(e => setErreur(e.message))
    api('/admin/candidatures').then(setCandidatures)
  }

  useEffect(() => {
    charger()
  }, [])

  async function enregistrer(e) {
    e.preventDefault()
    setErreur('')
    const body = { ...form, dureeAnnees: Number(form.dureeAnnees) }
    try {
      if (form.id) await api('/admin/formations/' + form.id, { method: 'PUT', body })
      else await api('/admin/formations', { method: 'POST', body })
      setForm(null)
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function supprimer(f) {
    if (!window.confirm('Supprimer « ' + f.intitule + ' » et ses candidatures ?')) return
    await api('/admin/formations/' + f.id, { method: 'DELETE' })
    charger()
  }

  const changer = e => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <>
      <h1>Formations</h1>
      <div className="barre-outils">
        <button className="btn" onClick={() => { setErreur(''); setForm(VIDE) }}>Ajouter une formation</button>
      </div>

      {erreur && !form && <div className="erreur">{erreur}</div>}

      <div className="tableau-scroll" style={{ marginBottom: 40 }}>
        <table>
          <thead>
            <tr><th>Intitulé</th><th>Niveau</th><th>Durée</th><th>Candidatures</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {formations.map(f => (
              <tr key={f.id}>
                <td>{f.intitule}</td>
                <td>{f.niveau}</td>
                <td>{f.dureeAnnees} an(s)</td>
                <td>{f.nbCandidatures}</td>
                <td>
                  <div className="actions">
                    <button className="btn btn-petit" onClick={() => { setErreur(''); setForm({ ...f, description: f.description || '' }) }}>Modifier</button>
                    <button className="btn btn-danger btn-petit" onClick={() => supprimer(f)}>Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="titre-section">Candidatures reçues</h2>
      {candidatures.length === 0 && <p className="vide">Aucune candidature envoyée.</p>}
      {candidatures.length > 0 && (
        <div className="tableau-scroll">
          <table>
            <thead>
              <tr><th>Candidat</th><th>Email</th><th>Formation</th><th>Date d'envoi</th><th>Statut</th></tr>
            </thead>
            <tbody>
              {candidatures.map(c => (
                <tr key={c.id}>
                  <td>{c.utilisateur.prenom} {c.utilisateur.nom}</td>
                  <td>{c.utilisateur.email}</td>
                  <td>{c.formation.intitule}</td>
                  <td>{formatDateCourte(c.dateDepot)}</td>
                  <td><span className={'badge ' + COULEURS_STATUT[c.statut]}>{LIBELLES_STATUT[c.statut]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {form && (
        <div className="modale-fond">
          <form className="modale" onSubmit={enregistrer}>
            <h2>{form.id ? 'Modifier la formation' : 'Nouvelle formation'}</h2>
            {erreur && <div className="erreur">{erreur}</div>}
            <div className="champ"><label>Intitulé *</label><input name="intitule" value={form.intitule} onChange={changer} required maxLength={150} /></div>
            <div className="champ"><label>Description</label><textarea name="description" rows="4" value={form.description} onChange={changer} /></div>
            <div className="ligne-champs">
              <div className="champ"><label>Niveau *</label><input name="niveau" value={form.niveau} onChange={changer} required maxLength={50} /></div>
              <div className="champ"><label>Durée (années) *</label><input type="number" min="1" max="8" name="dureeAnnees" value={form.dureeAnnees} onChange={changer} required /></div>
            </div>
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
