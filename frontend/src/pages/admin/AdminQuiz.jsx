import { useEffect, useState } from 'react'
import { api } from '../../api'

const nouvelleQuestion = () => ({ libelle: '', reponses: ['', ''] })

export default function AdminQuiz() {
  const [quiz, setQuiz] = useState([])
  const [evenements, setEvenements] = useState([])
  const [form, setForm] = useState(null)
  const [resultats, setResultats] = useState(null)
  const [erreur, setErreur] = useState('')

  const charger = () => api('/quiz').then(setQuiz).catch(e => setErreur(e.message))

  useEffect(() => {
    charger()
    api('/evenements').then(setEvenements)
  }, [])

  function ouvrir(q) {
    setErreur('')
    setForm(q ? {
      id: q.id,
      titre: q.titre,
      description: q.description || '',
      evenementId: q.evenement.id,
      questions: q.questions.map(question => ({ libelle: question.libelle, reponses: question.reponses.map(r => r.libelle) }))
    } : { titre: '', description: '', evenementId: '', questions: [nouvelleQuestion()] })
  }

  function modifierQuestion(index, libelle) {
    const questions = [...form.questions]
    questions[index] = { ...questions[index], libelle }
    setForm({ ...form, questions })
  }

  function modifierReponse(qIndex, rIndex, valeur) {
    const questions = [...form.questions]
    const reponses = [...questions[qIndex].reponses]
    reponses[rIndex] = valeur
    questions[qIndex] = { ...questions[qIndex], reponses }
    setForm({ ...form, questions })
  }

  function ajouterReponse(qIndex) {
    const questions = [...form.questions]
    questions[qIndex] = { ...questions[qIndex], reponses: [...questions[qIndex].reponses, ''] }
    setForm({ ...form, questions })
  }

  function retirerReponse(qIndex, rIndex) {
    const questions = [...form.questions]
    questions[qIndex] = { ...questions[qIndex], reponses: questions[qIndex].reponses.filter((_, i) => i !== rIndex) }
    setForm({ ...form, questions })
  }

  async function enregistrer(e) {
    e.preventDefault()
    setErreur('')
    const body = { ...form, evenementId: Number(form.evenementId) }
    try {
      if (form.id) await api('/admin/quiz/' + form.id, { method: 'PUT', body })
      else await api('/admin/quiz', { method: 'POST', body })
      setForm(null)
      charger()
    } catch (err) {
      setErreur(err.message)
    }
  }

  async function supprimer(q) {
    if (!window.confirm('Supprimer « ' + q.titre + ' » et toutes ses réponses ?')) return
    await api('/admin/quiz/' + q.id, { method: 'DELETE' })
    charger()
  }

  return (
    <>
      <h1>Questionnaires</h1>
      <div className="barre-outils">
        <button className="btn" onClick={() => ouvrir(null)}>Créer un questionnaire</button>
      </div>

      {erreur && !form && <div className="erreur">{erreur}</div>}

      <div className="tableau-scroll">
        <table>
          <thead>
            <tr><th>Titre</th><th>Événement</th><th>Questions</th><th>Participations</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {quiz.map(q => (
              <tr key={q.id}>
                <td>{q.titre}</td>
                <td>{q.evenement.titre}</td>
                <td>{q.nbQuestions}</td>
                <td>{q.nbParticipations}</td>
                <td>
                  <div className="actions">
                    <button className="btn btn-vert btn-petit" onClick={() => setResultats(q)}>Résultats</button>
                    {q.nbParticipations === 0 && <button className="btn btn-petit" onClick={() => ouvrir(q)}>Modifier</button>}
                    <button className="btn btn-danger btn-petit" onClick={() => supprimer(q)}>Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {resultats && (
        <div className="modale-fond" onClick={() => setResultats(null)}>
          <div className="modale" onClick={e => e.stopPropagation()}>
            <h2>{resultats.titre}</h2>
            <p className="meta">{resultats.nbParticipations} participation(s)</p>
            {resultats.questions.map((q, i) => (
              <div key={q.id} style={{ marginBottom: 20 }}>
                <strong>{i + 1}. {q.libelle}</strong>
                {q.reponses.map(r => (
                  <div className="barre-ligne" key={r.id}>
                    <span>{r.libelle}</span>
                    <div className="barre">
                      <div style={{ width: (resultats.nbParticipations ? (r.nbSelections / resultats.nbParticipations) * 100 : 0) + '%' }}></div>
                    </div>
                    <strong>{r.nbSelections}</strong>
                  </div>
                ))}
              </div>
            ))}
            <button className="btn" onClick={() => setResultats(null)}>Fermer</button>
          </div>
        </div>
      )}

      {form && (
        <div className="modale-fond">
          <form className="modale" onSubmit={enregistrer}>
            <h2>{form.id ? 'Modifier le questionnaire' : 'Nouveau questionnaire'}</h2>
            {erreur && <div className="erreur">{erreur}</div>}
            <div className="champ"><label>Titre *</label><input value={form.titre} onChange={e => setForm({ ...form, titre: e.target.value })} required maxLength={150} /></div>
            <div className="champ"><label>Description</label><input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} maxLength={1000} /></div>
            <div className="champ">
              <label>Événement *</label>
              <select value={form.evenementId} onChange={e => setForm({ ...form, evenementId: e.target.value })} required>
                <option value="">Choisir...</option>
                {evenements.map(ev => <option key={ev.id} value={ev.id}>{ev.titre}</option>)}
              </select>
            </div>

            {form.questions.map((q, qi) => (
              <div key={qi} className="encadre" style={{ marginBottom: 14, padding: 16 }}>
                <div className="champ">
                  <label>Question {qi + 1}</label>
                  <input value={q.libelle} onChange={e => modifierQuestion(qi, e.target.value)} required maxLength={500} />
                </div>
                {q.reponses.map((r, ri) => (
                  <div key={ri} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                    <input style={{ flex: 1, padding: 8, border: '1px solid var(--bordure)' }} value={r}
                           placeholder={'Réponse ' + (ri + 1)} onChange={e => modifierReponse(qi, ri, e.target.value)} required maxLength={300} />
                    {q.reponses.length > 2 && (
                      <button type="button" className="btn btn-danger btn-petit" onClick={() => retirerReponse(qi, ri)}>✕</button>
                    )}
                  </div>
                ))}
                <div className="actions">
                  <button type="button" className="btn btn-contour btn-petit" onClick={() => ajouterReponse(qi)}>+ Réponse</button>
                  {form.questions.length > 1 && (
                    <button type="button" className="btn btn-danger btn-petit"
                            onClick={() => setForm({ ...form, questions: form.questions.filter((_, i) => i !== qi) })}>
                      Supprimer la question
                    </button>
                  )}
                </div>
              </div>
            ))}

            <div className="actions">
              <button type="button" className="btn btn-contour" onClick={() => setForm({ ...form, questions: [...form.questions, nouvelleQuestion()] })}>+ Question</button>
              <button className="btn">Enregistrer</button>
              <button type="button" className="btn btn-contour" onClick={() => setForm(null)}>Annuler</button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
