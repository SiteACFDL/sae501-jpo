import { useEffect, useState } from 'react'
import { api } from '../../api'
import { formatDateCourte, LIBELLES_STATUT, COULEURS_STATUT } from '../../utils'

export default function AdminInscriptions() {
  const [inscriptions, setInscriptions] = useState([])
  const [evenements, setEvenements] = useState([])
  const [evenementId, setEvenementId] = useState('')
  const [presents, setPresents] = useState(false)
  const [recherche, setRecherche] = useState('')
  const [erreur, setErreur] = useState('')

  function charger() {
    const params = new URLSearchParams()
    if (evenementId) params.set('evenementId', evenementId)
    if (presents) params.set('present', 'true')
    api('/admin/inscriptions?' + params).then(setInscriptions).catch(e => setErreur(e.message))
  }

  useEffect(() => {
    api('/evenements').then(setEvenements)
  }, [])

  useEffect(() => {
    charger()
  }, [evenementId, presents])

  async function action(inscription, type) {
    setErreur('')
    try {
      await api('/admin/inscriptions/' + inscription.id + '/' + type, { method: 'POST' })
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  const filtrees = inscriptions.filter(i => {
    const texte = (i.utilisateur.nom + ' ' + i.utilisateur.prenom + ' ' + i.utilisateur.email).toLowerCase()
    return texte.includes(recherche.toLowerCase())
  })

  function exporterCsv() {
    const lignes = [['Nom', 'Prénom', 'Email', 'Événement', 'Public', 'Bac', 'Distance (km)', 'Transport', 'Présent']]
    filtrees.forEach(i => lignes.push([
      i.utilisateur.nom, i.utilisateur.prenom, i.utilisateur.email, i.evenement.titre, i.utilisateur.typePublic || '',
      i.utilisateur.typeBac || '', i.utilisateur.distanceKm ?? '', i.utilisateur.transport || '', i.present ? 'Oui' : 'Non'
    ]))
    const csv = lignes.map(l => l.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(';')).join('\n')
    const lien = document.createElement('a')
    lien.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }))
    lien.download = presents ? 'presents-jpo.csv' : 'inscriptions-jpo.csv'
    lien.click()
  }

  return (
    <>
      <h1>Inscriptions</h1>

      <div className="barre-outils">
        <select value={evenementId} onChange={e => setEvenementId(e.target.value)}>
          <option value="">Tous les événements</option>
          {evenements.map(e => <option key={e.id} value={e.id}>{e.titre}</option>)}
        </select>
        <input placeholder="Rechercher un participant..." value={recherche} onChange={e => setRecherche(e.target.value)} />
        <label><input type="checkbox" checked={presents} onChange={e => setPresents(e.target.checked)} /> Présents uniquement</label>
        <button className="btn btn-petit" onClick={exporterCsv} disabled={filtrees.length === 0}>Exporter en CSV</button>
      </div>

      {erreur && <div className="erreur">{erreur}</div>}
      <p className="meta">{filtrees.length} inscription(s)</p>

      <div className="tableau-scroll">
        <table>
          <thead>
            <tr>
              <th>Participant</th><th>Événement</th><th>Public</th><th>Bac</th><th>Distance</th>
              <th>Transport</th><th>Date</th><th>Statut</th><th>Présent</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtrees.map(i => (
              <tr key={i.id}>
                <td>{i.utilisateur.prenom} {i.utilisateur.nom}<br /><span className="meta">{i.utilisateur.email}</span></td>
                <td>{i.evenement.titre}</td>
                <td>{i.utilisateur.typePublic || '-'}</td>
                <td>{i.utilisateur.typeBac || '-'}</td>
                <td>{i.utilisateur.distanceKm != null ? i.utilisateur.distanceKm + ' km' : '-'}</td>
                <td>{i.utilisateur.transport || '-'}</td>
                <td>{formatDateCourte(i.dateInscription)}</td>
                <td><span className={'badge ' + COULEURS_STATUT[i.statut]}>{LIBELLES_STATUT[i.statut]}</span></td>
                <td>{i.present ? <span className="badge badge-vert">Oui</span> : 'Non'}</td>
                <td>
                  <div className="actions">
                    {i.statut === 'EN_ATTENTE' && <button className="btn btn-petit" onClick={() => action(i, 'confirmer')}>Confirmer</button>}
                    {i.statut !== 'ANNULEE' && !i.present && <button className="btn btn-vert btn-petit" onClick={() => action(i, 'present')}>Présent</button>}
                    {i.statut !== 'ANNULEE' && <button className="btn btn-danger btn-petit" onClick={() => action(i, 'annuler')}>Annuler</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
