import { useState } from 'react'
import { photos } from '../photos'
import { useSondage } from '../useSondage'
import BandeauPage from '../components/BandeauPage'
import ResultatsSondage from '../components/ResultatsSondage'

export default function EnDirect() {
  const { sondage, etat, voter, dejaVote } = useSondage()
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')

  async function choisir(choix) {
    setErreur('')
    setEnvoi(true)
    try {
      await voter(choix)
    } catch (err) {
      setErreur(err.message)
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <>
      <BandeauPage
        photo={photos.amphi}
        titre="En direct"
        sousTitre="Répondez aux questions posées pendant la journée et suivez les résultats en temps réel."
      />
      <section className="section">
        <div className="conteneur">
          <div className="encadre sondage">
            {etat === 'coupe' && <div className="erreur">Connexion perdue. Si rien ne revient, rechargez la page.</div>}
            {erreur && <div className="erreur">{erreur}</div>}

            {/* aria-live : un lecteur d'écran annonce la nouvelle question */}
            <div aria-live="polite">
              {etat === 'chargement' && <p>Chargement...</p>}
              {etat === 'connecte' && !sondage && (
                <p className="vide">Aucun sondage pour le moment. Restez sur cette page, la prochaine question s'affichera toute seule.</p>
              )}
              {sondage && (
                <>
                  <span className={'badge ' + (sondage.ouvert ? 'badge-vert' : '')}>{sondage.ouvert ? 'En cours' : 'Terminé'}</span>
                  <h2>{sondage.question}</h2>
                </>
              )}
            </div>

            {/* on montre les résultats seulement après avoir voté, pour ne pas influencer */}
            {sondage && sondage.ouvert && !dejaVote && (
              <div className="sondage-choix">
                {sondage.choix.map(c => (
                  <button key={c.id} type="button" onClick={() => choisir(c)} disabled={envoi}>{c.libelle}</button>
                ))}
              </div>
            )}
            {sondage && (dejaVote || !sondage.ouvert) && (
              <>
                {dejaVote && <div className="succes">Merci, votre réponse est enregistrée.</div>}
                <ResultatsSondage sondage={sondage} />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
