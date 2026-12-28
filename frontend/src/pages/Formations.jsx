import { useEffect, useState } from 'react'
import { api } from '../api'
import { photos } from '../photos'
import BandeauPage from '../components/BandeauPage'
import Reveal from '../components/Reveal'

const FILTRES = [
  { valeur: 'Meaux', libelle: 'À Meaux' },
  { valeur: 'Champs-sur-Marne', libelle: 'À Champs-sur-Marne' },
  { valeur: '', libelle: 'Toutes' }
]

export default function Formations() {
  const [formations, setFormations] = useState([])
  const [filtre, setFiltre] = useState('Meaux')
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    api('/formations').then(setFormations).catch(e => setErreur(e.message))
  }, [])

  // une formation présente sur les deux sites apparaît dans les deux filtres
  const surLeSite = site => formations.filter(f => !site || f.site?.includes(site))
  const affichees = surLeSite(filtre)
  const specialites = [...new Set(affichees.map(f => f.specialite))]

  return (
    <>
      <BandeauPage
        photo={photos.standEtudiants}
        titre="Nos formations"
        ariane="Formations"
        sousTitre="Les BUT de l'IUT, leurs parcours et le site où ils sont proposés."
      />
      <section className="section">
        <div className="conteneur">
          {erreur && <div className="erreur">{erreur}</div>}

          <p>
            L'IUT a deux sites : Meaux, où se déroule la JPO, et Champs-sur-Marne. Le parcours se choisit à partir de la 2e année.
            Tous les détails sont sur le <a href="https://formations.univ-gustave-eiffel.fr/bachelor-universitaire-de-technologie" target="_blank" rel="noreferrer">site de l'université</a>.
          </p>

          <div className="onglets">
            {FILTRES.map(({ valeur, libelle }) => (
              <button key={libelle} type="button" className={filtre === valeur ? 'actif' : ''} aria-pressed={filtre === valeur} onClick={() => setFiltre(valeur)}>
                {libelle} ({surLeSite(valeur).length})
              </button>
            ))}
          </div>

          {specialites.map(specialite => (
            <div className="specialite" key={specialite}>
              <h2 className="titre-section">{specialite}</h2>
              <div className="grille">
                {affichees.filter(f => f.specialite === specialite).map((f, i) => (
                  <Reveal className="carte" delai={i} key={f.id}>
                    <h3>{f.intitule}</h3>
                    <p>{f.description}</p>
                    <div className="bas">
                      <span className="badge badge-vert">{f.site}</span>
                      <span className="meta">{f.niveau} - {f.dureeAnnees} an{f.dureeAnnees > 1 ? 's' : ''}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
