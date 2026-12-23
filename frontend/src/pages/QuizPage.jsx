import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api'

export default function QuizPage() {
  const { id } = useParams()
  const [quiz, setQuiz] = useState(null)
  const [participation, setParticipation] = useState(null)
  const [choix, setChoix] = useState({})
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    api('/quiz/' + id).then(setQuiz).catch(e => setErreur(e.message))
    api('/quiz/' + id + '/participer', { method: 'POST' }).then(setParticipation).catch(e => setErreur(e.message))
  }, [id])

  async function soumettre(e) {
    e.preventDefault()
    setErreur('')
    if (Object.keys(choix).length < quiz.questions.length) {
      setErreur('Merci de répondre à toutes les questions.')
      return
    }
    try {
      const p = await api('/participations/' + participation.id + '/soumettre', {
        method: 'POST',
        body: { reponses: Object.values(choix) }
      })
      setParticipation(p)
    } catch (err) {
      setErreur(err.message)
    }
  }

  if (!quiz || !participation) {
    return <div className="conteneur section">{erreur ? <div className="erreur">{erreur}</div> : 'Chargement...'}</div>
  }

  return (
    <div className="conteneur">
      <div className="fil-ariane"><Link to="/">Accueil</Link> / <Link to="/mon-espace">Mon espace</Link> / {quiz.titre}</div>
      <h1 className="titre-page">{quiz.titre}</h1>
      <p className="sous-titre">{quiz.description}</p>

      {participation.soumise ? (
        <div className="encadre">
          <div className="succes">Merci ! Vos réponses ont bien été enregistrées.</div>
          <Link to="/mon-espace" className="btn">Retour à mon espace</Link>
        </div>
      ) : (
        <form onSubmit={soumettre} className="encadre" style={{ maxWidth: 720 }}>
          {quiz.questions.map((q, index) => (
            <div className="question" key={q.id}>
              <h3>{index + 1}. {q.libelle}</h3>
              {q.reponses.map(r => (
                <label className="choix" key={r.id}>
                  <input type="radio" name={'q' + q.id} checked={choix[q.id] === r.id}
                         onChange={() => setChoix({ ...choix, [q.id]: r.id })} />
                  {r.libelle}
                </label>
              ))}
            </div>
          ))}
          {erreur && <div className="erreur">{erreur}</div>}
          <button className="btn btn-vert">Envoyer mes réponses</button>
        </form>
      )}
    </div>
  )
}
