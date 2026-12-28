import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { TRANSPORTS, TYPES_BAC, TYPES_PUBLIC } from '../utils'

export default function FormulaireInscription({ evenementId, utilisateur, onInscrit }) {
  const [form, setForm] = useState({
    typePublic: utilisateur?.typePublic || '',
    typeBac: utilisateur?.typeBac || '',
    distanceKm: utilisateur?.distanceKm ?? '',
    transport: utilisateur?.transport || ''
  })
  const [erreur, setErreur] = useState('')
  const [envoi, setEnvoi] = useState(false)

  const changer = e => setForm({ ...form, [e.target.name]: e.target.value })

  async function valider(e) {
    e.preventDefault()
    setErreur('')
    setEnvoi(true)
    try {
      await api('/inscriptions', {
        method: 'POST',
        body: {
          evenementId,
          typePublic: form.typePublic,
          typeBac: form.typeBac || null,
          distanceKm: form.distanceKm === '' ? null : Number(form.distanceKm),
          transport: form.transport || null
        }
      })
      onInscrit()
    } catch (err) {
      setErreur(err.message)
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <form onSubmit={valider}>
      {erreur && <div className="erreur">{erreur}</div>}
      <div className="champ">
        <label>Vous êtes *</label>
        <select name="typePublic" value={form.typePublic} onChange={changer} required>
          <option value="">Choisir...</option>
          {TYPES_PUBLIC.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="champ">
        <label>Type de bac</label>
        <select name="typeBac" value={form.typeBac} onChange={changer}>
          <option value="">Non renseigné</option>
          {TYPES_BAC.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="champ">
        <label>Distance domicile - IUT (km)</label>
        <input type="number" name="distanceKm" min="0" max="2000" step="0.1" value={form.distanceKm} onChange={changer} />
      </div>
      <div className="champ">
        <label>Moyen de transport</label>
        <select name="transport" value={form.transport} onChange={changer}>
          <option value="">Non renseigné</option>
          {TRANSPORTS.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <button className="btn btn-vert" disabled={envoi}>{envoi ? 'Envoi...' : "Je m'inscris"}</button>
      <p className="meta">
        Ces informations servent à gérer votre inscription et aux statistiques de la JPO. <Link to="/donnees-personnelles">Données personnelles</Link>
      </p>
    </form>
  )
}
