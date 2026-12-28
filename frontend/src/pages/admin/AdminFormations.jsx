import { useEffect, useState } from 'react'
import { api } from '../../api'
import { SITES } from '../../utils'

const VIDE = { specialite: '', intitule: '', description: '', site: SITES[0], niveau: 'Bac+3', dureeAnnees: 3 }

export default function AdminFormations() {
  const [formations, setFormations] = useState([])
  const [form, setForm] = useState(null)
  const [erreur, setErreur] = useState('')

  function charger() {
    api('/formations').then(setFormations).catch(e => setErreur(e.message))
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
    if (!window.confirm('Supprimer « ' + f.intitule + ' » ?')) return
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

      <div className="tableau-scroll">
        <table>
          <thead>
            <tr><th>Spécialité</th><th>Parcours</th><th>Site</th><th>Niveau</th><th>Durée</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {formations.map(f => (
              <tr key={f.id}>
                <td>{f.specialite}</td>
                <td>{f.intitule}</td>
                <td>{f.site}</td>
                <td>{f.niveau}</td>
                <td>{f.dureeAnnees} an(s)</td>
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

      {form && (
        <div className="modale-fond">
          <form className="modale" onSubmit={enregistrer}>
            <h2>{form.id ? 'Modifier la formation' : 'Nouvelle formation'}</h2>
            {erreur && <div className="erreur">{erreur}</div>}
            <div className="champ"><label>Spécialité *</label><input name="specialite" value={form.specialite} onChange={changer} required maxLength={100} placeholder="BUT ..." /></div>
            <div className="champ"><label>Parcours *</label><input name="intitule" value={form.intitule} onChange={changer} required maxLength={150} /></div>
            <div className="champ"><label>Description</label><textarea name="description" rows="4" value={form.description} onChange={changer} /></div>
            <div className="champ">
              <label>Site *</label>
              <select name="site" value={form.site} onChange={changer} required>
                {SITES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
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
