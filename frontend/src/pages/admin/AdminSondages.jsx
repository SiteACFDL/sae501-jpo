import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../api'
import { useSondage } from '../../useSondage'
import ResultatsSondage from '../../components/ResultatsSondage'

export default function AdminSondages() {
  const { sondage: direct } = useSondage()
  const [sondages, setSondages] = useState([])
  const [form, setForm] = useState(null)
  const [erreur, setErreur] = useState('')

  const charger = () => api('/admin/sondages').then(setSondages).catch(e => setErreur(e.message))

  useEffect(() => {
    charger()
  }, [])

  function modifierChoix(index, valeur) {
    const choix = [...form.choix]
    choix[index] = valeur
    setForm({ ...form, choix })
  }

  async function creer(e) {
    e.preventDefault()
    setErreur('')
    try {
      await api('/admin/sondages', { method: 'POST', body: form })
      setForm(null)
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function action(sondage, type) {
    setErreur('')
    try {
      await api('/admin/sondages/' + sondage.id + '/' + type, { method: 'POST' })
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function supprimer(sondage) {
    if (!window.confirm('Supprimer « ' + sondage.question + ' » et ses votes ?')) return
    setErreur('')
    try {
      await api('/admin/sondages/' + sondage.id, { method: 'DELETE' })
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  // le sondage suivi en direct a des votes plus récents que ceux de la liste
  const liste = sondages.map(s => (s.id === direct?.id ? direct : s))
  const ouvert = liste.find(s => s.ouvert)

  return (
    <>
      <h1>Sondages en direct</h1>
      <p className="meta">Lancez une question pendant un événement : elle s'affiche sur la page <Link to="/direct">En direct</Link> des visiteurs.</p>
      <div className="barre-outils">
        <button className="btn" onClick={() => { setErreur(''); setForm({ question: '', choix: ['', ''] }) }}>Créer un sondage</button>
      </div>

      {erreur && !form && <div className="erreur">{erreur}</div>}

      {ouvert && (
        <div className="encadre sondage" style={{ marginBottom: 24 }}>
          <span className="badge badge-vert">En cours</span>
          <h2>{ouvert.question}</h2>
          <ResultatsSondage sondage={ouvert} />
          <button className="btn btn-danger btn-petit" onClick={() => action(ouvert, 'terminer')}>Terminer</button>
        </div>
      )}

      {liste.length === 0 && <p className="vide">Aucun sondage pour le moment.</p>}
      {liste.length > 0 && (
        <div className="tableau-scroll">
          <table>
            <thead>
              <tr><th>Question</th><th>Résultats</th><th>Votes</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {liste.map(s => (
                <tr key={s.id}>
                  <td>{s.question}</td>
                  <td>{s.choix.map(c => c.libelle + ' : ' + c.nbVotes).join(', ')}</td>
                  <td>{s.totalVotes}</td>
                  <td>
                    <div className="actions">
                      {s.ouvert ? (
                        <span className="badge badge-vert">En cours</span>
                      ) : (
                        <>
                          <button className="btn btn-vert btn-petit" onClick={() => action(s, 'lancer')}>Lancer</button>
                          <button className="btn btn-danger btn-petit" onClick={() => supprimer(s)}>Supprimer</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {form && (
        <div className="modale-fond">
          <form className="modale" onSubmit={creer}>
            <h2>Nouveau sondage</h2>
            {erreur && <div className="erreur">{erreur}</div>}
            <div className="champ">
              <label htmlFor="question">Question *</label>
              <input id="question" value={form.question} onChange={e => setForm({ ...form, question: e.target.value })} required maxLength={300} />
            </div>
            {form.choix.map((c, i) => (
              <div className="champ" key={i}>
                <label htmlFor={'choix' + i}>Réponse {i + 1} *</label>
                <input id={'choix' + i} value={c} onChange={e => modifierChoix(i, e.target.value)} required maxLength={100} />
              </div>
            ))}
            <div className="actions" style={{ marginBottom: 16 }}>
              {form.choix.length < 6 && (
                <button type="button" className="btn btn-contour btn-petit" onClick={() => setForm({ ...form, choix: [...form.choix, ''] })}>+ Réponse</button>
              )}
              {form.choix.length > 2 && (
                <button type="button" className="btn btn-contour btn-petit" onClick={() => setForm({ ...form, choix: form.choix.slice(0, -1) })}>- Réponse</button>
              )}
            </div>
            <div className="actions">
              <button className="btn">Enregistrer</button>
              <button type="button" className="btn btn-contour" onClick={() => { setForm(null); setErreur('') }}>Annuler</button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
