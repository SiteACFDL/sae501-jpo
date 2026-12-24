import { useEffect, useState } from 'react'
import { api } from '../../api'
import { formatDateCourte } from '../../utils'

const VIDE = { titre: '', description: '', dateDebut: '', dateFin: '', lieu: '', capacite: '' }

export default function AdminEvenements() {
  const [evenements, setEvenements] = useState([])
  const [form, setForm] = useState(null)
  const [erreur, setErreur] = useState('')

  const charger = () => api('/evenements').then(setEvenements).catch(e => setErreur(e.message))

  useEffect(() => {
    charger()
  }, [])

  function ouvrir(e) {
    setErreur('')
    setForm(e ? {
      id: e.id,
      titre: e.titre,
      description: e.description || '',
      dateDebut: e.dateDebut.slice(0, 16),
      dateFin: e.dateFin.slice(0, 16),
      lieu: e.lieu,
      capacite: e.capacite ?? ''
    } : VIDE)
  }

  async function enregistrer(e) {
    e.preventDefault()
    setErreur('')
    const body = { ...form, capacite: form.capacite === '' ? null : Number(form.capacite) }
    try {
      if (form.id) await api('/admin/evenements/' + form.id, { method: 'PUT', body })
      else await api('/admin/evenements', { method: 'POST', body })
      setForm(null)
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function supprimer(e) {
    if (!window.confirm('Supprimer « ' + e.titre + ' » ? Les inscriptions, commentaires et questionnaires liés seront supprimés.')) return
    try {
      await api('/admin/evenements/' + e.id, { method: 'DELETE' })
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  const changer = e => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <>
      <h1>Événements</h1>
      <div className="barre-outils">
        <button className="btn" onClick={() => ouvrir(null)}>Ajouter un événement</button>
      </div>

      {erreur && !form && <div className="erreur">{erreur}</div>}

      <div className="tableau-scroll">
        <table>
          <thead>
            <tr><th>Titre</th><th>Début</th><th>Fin</th><th>Lieu</th><th>Inscrits</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {evenements.map(e => (
              <tr key={e.id}>
                <td>{e.titre}</td>
                <td>{formatDateCourte(e.dateDebut)}</td>
                <td>{formatDateCourte(e.dateFin)}</td>
                <td>{e.lieu}</td>
                <td>{e.nbInscrits}{e.capacite ? ' / ' + e.capacite : ''}</td>
                <td>
                  <div className="actions">
                    <button className="btn btn-petit" onClick={() => ouvrir(e)}>Modifier</button>
                    <button className="btn btn-danger btn-petit" onClick={() => supprimer(e)}>Supprimer</button>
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
            <h2>{form.id ? "Modifier l'événement" : 'Nouvel événement'}</h2>
            {erreur && <div className="erreur">{erreur}</div>}
            <div className="champ"><label>Titre *</label><input name="titre" value={form.titre} onChange={changer} required maxLength={150} /></div>
            <div className="champ"><label>Description</label><textarea name="description" rows="4" value={form.description} onChange={changer} /></div>
            <div className="ligne-champs">
              <div className="champ"><label>Début *</label><input type="datetime-local" name="dateDebut" value={form.dateDebut} onChange={changer} required /></div>
              <div className="champ"><label>Fin *</label><input type="datetime-local" name="dateFin" value={form.dateFin} onChange={changer} required /></div>
            </div>
            <div className="ligne-champs">
              <div className="champ"><label>Lieu *</label><input name="lieu" value={form.lieu} onChange={changer} required maxLength={100} /></div>
              <div className="champ"><label>Capacité (vide = illimitée)</label><input type="number" min="1" name="capacite" value={form.capacite} onChange={changer} /></div>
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
