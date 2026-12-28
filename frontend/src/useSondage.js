import { useEffect, useState } from 'react'
import { api } from './api'

// Suit le sondage en direct : le serveur prévient la page à chaque vote,
// pas besoin de la recharger (EventSource = connexion qui reste ouverte)
export function useSondage() {
  const [sondage, setSondage] = useState(null)
  const [idVote, setIdVote] = useState(null)
  const [etat, setEtat] = useState('chargement')

  useEffect(() => {
    const direct = new EventSource('/api/sondages/direct')

    // à la connexion, et à chaque reconnexion, on récupère le sondage du moment
    direct.onopen = () => {
      api('/sondages/en-cours').then(r => {
        setSondage(r.sondage)
        if (r.dejaVote) setIdVote(r.sondage.id)
        setEtat('connecte')
      }).catch(() => setEtat('coupe'))
    }
    direct.onmessage = e => setSondage(JSON.parse(e.data))
    direct.onerror = () => setEtat('coupe')

    return () => direct.close()
  }, [])

  async function voter(choix) {
    const maj = await api('/sondages/' + sondage.id + '/voter', { method: 'POST', body: { choixId: choix.id } })
    setIdVote(maj.id)
  }

  return { sondage, etat, voter, dejaVote: sondage !== null && sondage.id === idVote }
}
