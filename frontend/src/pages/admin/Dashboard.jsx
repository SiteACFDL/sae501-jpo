import { useEffect, useState } from 'react'
import { api } from '../../api'

function Repartition({ titre, donnees }) {
  const total = Object.values(donnees).reduce((a, b) => a + b, 0)
  return (
    <div className="encadre">
      <h3 style={{ marginTop: 0, color: 'var(--violet)' }}>{titre}</h3>
      {total === 0 && <p className="vide">Pas encore de données.</p>}
      {Object.entries(donnees).map(([libelle, nb]) => (
        <div className="barre-ligne" key={libelle}>
          <span>{libelle}</span>
          <div className="barre"><div style={{ width: (total ? (nb / total) * 100 : 0) + '%' }}></div></div>
          <strong>{nb}</strong>
        </div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [erreur, setErreur] = useState('')
  const [presents, setPresents] = useState(true)

  useEffect(() => {
    api('/admin/stats?presents=' + presents).then(setStats).catch(e => setErreur(e.message))
  }, [presents])

  if (erreur) return <div className="erreur">{erreur}</div>
  if (!stats) return <p>Chargement...</p>

  const chiffres = [
    ['Inscriptions', stats.nbInscriptions],
    ['En attente', stats.nbEnAttente],
    ['Confirmées', stats.nbConfirmees],
    ['Présents', stats.nbPresents],
    ['Comptes', stats.nbComptes],
    [presents ? 'Distance moyenne (présents)' : 'Distance moyenne (inscrits)', stats.distanceMoyenne + ' km'],
    ['Réponses au quiz', stats.nbParticipationsQuiz]
  ]

  return (
    <>
      <h1>Tableau de bord</h1>

      <div className="chiffres">
        {chiffres.map(([libelle, valeur]) => (
          <div className="chiffre" key={libelle}>
            <div className="valeur">{valeur}</div>
            <div className="libelle">{libelle}</div>
          </div>
        ))}
      </div>

      <h2 className="titre-section">Participation par événement</h2>
      <div className="tableau-scroll" style={{ marginBottom: 30 }}>
        <table>
          <thead>
            <tr><th>Événement</th><th>Inscrits</th><th>Capacité</th><th>Présents</th><th>Taux de présence</th></tr>
          </thead>
          <tbody>
            {stats.evenements.map(e => (
              <tr key={e.id}>
                <td>{e.titre}</td>
                <td>{e.inscrits}</td>
                <td>{e.capacite ?? 'Libre'}</td>
                <td>{e.presents}</td>
                <td>{e.tauxPresence} %</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="titre-section">Profil des visiteurs</h2>
      <div className="onglets">
        <button type="button" className={presents ? '' : 'actif'} onClick={() => setPresents(false)}>Inscrits</button>
        <button type="button" className={presents ? 'actif' : ''} onClick={() => setPresents(true)}>Présents</button>
      </div>
      <div className="grille">
        <Repartition titre="Type de public" donnees={stats.typePublic} />
        <Repartition titre="Type de bac" donnees={stats.typeBac} />
        <Repartition titre="Transport" donnees={stats.transport} />
        <Repartition titre="Distance" donnees={stats.distances} />
      </div>
    </>
  )
}
