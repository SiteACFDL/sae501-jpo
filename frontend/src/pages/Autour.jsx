import { useRef, useState } from 'react'
import { photos } from '../photos'
import BandeauPage from '../components/BandeauPage'
import Reveal from '../components/Reveal'
import { LIEUX_PROCHES } from '../lieuxProches'

const ADRESSE_IUT = '17 rue Jablinot, 77100 Meaux'

const MODES = [
  { code: 'r', google: 'transit', nom: 'Transports', phrase: 'en transports' },
  { code: '', google: 'driving', nom: 'Voiture', phrase: 'en voiture' },
  { code: 'w', google: 'walking', nom: 'À pied', phrase: 'à pied' },
  { code: 'b', google: 'bicycling', nom: 'Vélo', phrase: 'à vélo' }
]

const DEPARTS = [
  { nom: "Paris, Gare de l'Est", adresse: "Gare de l'Est, Paris" },
  { nom: 'Gare de Meaux', adresse: 'Gare de Meaux, Meaux' },
  { nom: 'Marne-la-Vallée Chessy', adresse: 'Gare de Marne-la-Vallée Chessy' }
]

const IUT = { nom: "l'IUT", adresse: ADRESSE_IUT }

const CARTE_IUT = { type: 'lieu', adresse: 'IUT de Meaux, ' + ADRESSE_IUT, titre: "L'IUT de Meaux" }

const CATEGORIES = [
  { nom: 'Restaurants', recherche: 'restaurants' },
  { nom: 'Fast-food', recherche: 'fast food' },
  { nom: 'Boulangeries', recherche: 'boulangerie' },
  { nom: 'Cafés', recherche: 'café' },
  { nom: 'Supermarchés', recherche: 'supermarché' },
  { nom: 'Cinémas', recherche: 'cinéma' },
  { nom: 'Loisirs', recherche: 'loisirs' },
  { nom: 'Parcs', recherche: 'parc' },
  { nom: 'Salles de sport', recherche: 'salle de sport' },
  { nom: 'Hôtels', recherche: 'hôtel' },
  { nom: 'Pharmacies', recherche: 'pharmacie' }
]

const LIEUX = [
  { nom: 'Gare de Meaux', adresse: 'Gare de Meaux, Meaux', type: 'Transport',
    texte: "La gare de la ligne P du Transilien, environ 25 minutes depuis la Gare de l'Est." },
  { nom: 'Cathédrale Saint-Étienne', adresse: 'Cathédrale Saint-Étienne, Meaux', type: 'Patrimoine',
    texte: 'Une cathédrale gothique au cœur de la vieille ville de Meaux.' },
  { nom: 'Jardin Bossuet', adresse: 'Jardin Bossuet, Meaux', type: 'Balade',
    texte: 'Un jardin en accès libre au pied de la cathédrale, avec une belle vue sur la ville.' },
  { nom: 'Musée de la Grande Guerre', adresse: 'Musée de la Grande Guerre, Meaux', type: 'Culture',
    texte: 'Un grand musée sur la Première Guerre mondiale et les batailles de la Marne.' },
  { nom: 'Parc du Pâtis', adresse: 'Parc du Pâtis, Meaux', type: 'Balade',
    texte: 'Un grand parc au bord de la Marne pour se poser après la visite.' },
  { nom: 'Les Saisons de Meaux', adresse: 'Centre commercial Les Saisons de Meaux', type: 'Shopping',
    texte: 'Centre commercial avec boutiques et restaurants, juste à côté de Meaux.' },
  { nom: 'Île de loisirs de Jablines-Annet', adresse: 'Île de loisirs de Jablines-Annet', type: 'Sport',
    texte: 'Plage, baignade en été, activités nautiques et balades en plein air.' },
  { nom: 'Disneyland Paris', adresse: 'Disneyland Paris, Chessy', type: 'Loisirs',
    texte: "Le parc d'attractions, à une vingtaine de minutes en voiture." }
]

function urlCarte(carte) {
  const p = new URLSearchParams({ hl: 'fr' })
  if (carte.type === 'itineraire') {
    p.set('saddr', carte.depart)
    p.set('daddr', carte.arrivee)
    if (carte.mode) p.set('dirflg', carte.mode)
  } else if (carte.type === 'recherche') {
    p.set('q', carte.recherche + ' près de ' + ADRESSE_IUT)
    p.set('z', '15')
  } else {
    p.set('q', carte.adresse)
    p.set('z', '15')
  }
  return 'https://maps.google.com/maps?' + p + '&output=embed'
}

function lienGoogle(origine, destination, mode) {
  const p = new URLSearchParams({ api: '1', destination, travelmode: mode })
  if (origine) p.set('origin', origine)
  return 'https://www.google.com/maps/dir/?' + p
}

function formatDistance(m) {
  return m < 1000 ? Math.round(m / 10) * 10 + ' m' : (m / 1000).toFixed(1).replace('.', ',') + ' km'
}

export default function Autour() {
  const [carte, setCarte] = useState(CARTE_IUT)
  const [trajet, setTrajet] = useState(null)
  const [categorie, setCategorie] = useState(null)
  const [saisie, setSaisie] = useState('')
  const [mode, setMode] = useState(MODES[0])
  const [recherchePosition, setRecherchePosition] = useState(false)
  const [chargee, setChargee] = useState(false)
  const [carteAcceptee, setCarteAcceptee] = useState(sessionStorage.getItem('carte') === 'oui')
  const [erreur, setErreur] = useState('')
  const refCarte = useRef(null)

  function afficher(nouvelle) {
    setChargee(false)
    setCarte(nouvelle)
  }

  // on garde le choix jusqu'à la fermeture de l'onglet
  function accepterCarte() {
    sessionStorage.setItem('carte', 'oui')
    setCarteAcceptee(true)
  }

  // on remonte jusqu'à la carte seulement si elle n'est pas déjà visible
  function montrerCarte() {
    setTimeout(() => {
      const r = refCarte.current.getBoundingClientRect()
      const menu = document.querySelector('.header').offsetHeight
      if (r.top < menu || r.bottom > window.innerHeight) {
        refCarte.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 50)
  }

  function tracer(t, m) {
    setErreur('')
    setTrajet(t)
    afficher({
      type: 'itineraire',
      depart: t.origine.adresse,
      arrivee: t.destination.adresse,
      mode: m.code,
      titre: 'De ' + t.origine.nom + ' à ' + t.destination.nom + ', ' + m.phrase
    })
    montrerCarte()
  }

  function choisirDepart(d) {
    tracer({ origine: d, destination: IUT }, mode)
  }

  // pour un lieu tout proche on passe à pied
  function allerVers(destination, distance) {
    const m = distance !== undefined && distance < 1500 ? MODES[2] : mode
    setMode(m)
    tracer({ origine: IUT, destination }, m)
  }

  function changerMode(m) {
    setMode(m)
    if (trajet) tracer(trajet, m)
  }

  function choisirCategorie(c) {
    setCategorie(c.nom)
    setTrajet(null)
    afficher({ type: 'recherche', recherche: c.recherche, titre: c.nom + " autour de l'IUT" })
  }

  function voirLieu(lieu) {
    setTrajet(null)
    afficher({ type: 'lieu', adresse: lieu.adresse, titre: lieu.nom })
    montrerCarte()
  }

  function valider(e) {
    e.preventDefault()
    if (!saisie.trim()) {
      setErreur('Tapez une adresse, une ville ou une gare.')
      return
    }
    choisirDepart({ nom: saisie.trim(), adresse: saisie.trim() })
  }

  function localiser() {
    setErreur('')
    if (!navigator.geolocation) {
      setErreur("La géolocalisation n'est pas disponible sur cet appareil.")
      return
    }
    setRecherchePosition(true)
    navigator.geolocation.getCurrentPosition(
      pos => {
        setRecherchePosition(false)
        choisirDepart({ nom: 'Ma position', adresse: pos.coords.latitude.toFixed(5) + ',' + pos.coords.longitude.toFixed(5) })
      },
      () => {
        setRecherchePosition(false)
        setErreur('Impossible de trouver votre position. Choisissez un départ ou tapez une adresse.')
      }
    )
  }

  function effacer() {
    setTrajet(null)
    setSaisie('')
    afficher(CARTE_IUT)
  }

  const departActif = nom => trajet?.destination === IUT && trajet.origine.nom === nom
  const arriveeActive = nom => trajet?.origine === IUT && trajet.destination.nom === nom

  return (
    <>
      <BandeauPage
        photo={photos.accueilHall}
        titre="Autour de l'IUT"
        sousTitre="Restaurants, loisirs, parcs et transports : tout ce qu'il y a à côté de l'IUT, avec l'itinéraire pour y aller."
      />

      <div className="conteneur autour">
        <div className="autour-panneau">
          <Reveal className="autour-bloc">
            <h2>Venir à l'IUT</h2>
            <p className="autour-adresse">
              <strong>IUT de Marne-la-Vallée, site de Meaux</strong><br />
              {ADRESSE_IUT}
            </p>

            <p className="etape"><span>1</span> D'où partez-vous ?</p>
            <div className="departs">
              <button type="button" className={'depart' + (departActif('Ma position') ? ' actif' : '')}
                onClick={localiser} disabled={recherchePosition}>
                {recherchePosition ? 'Recherche...' : 'Ma position'}
              </button>
              {DEPARTS.map(d => (
                <button type="button" key={d.nom} className={'depart' + (departActif(d.nom) ? ' actif' : '')}
                  onClick={() => choisirDepart(d)}>
                  {d.nom}
                </button>
              ))}
            </div>
            <form className="autre-adresse" onSubmit={valider}>
              <input aria-label="Autre adresse de départ" value={saisie} onChange={e => setSaisie(e.target.value)}
                placeholder="Ou tapez une adresse, une ville..." />
              <button className="btn">OK</button>
            </form>
            {erreur && <div className="erreur">{erreur}</div>}

            <p className="etape"><span>2</span> Comment venez-vous ?</p>
            <div className="modes" role="radiogroup" aria-label="Moyen de transport">
              {MODES.map(m => (
                <button type="button" key={m.nom} role="radio" aria-checked={mode === m}
                  className={'mode' + (mode === m ? ' actif' : '')} onClick={() => changerMode(m)}>
                  {m.nom}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="autour-bloc" delai={1}>
            <h2>Explorer le quartier</h2>
            <p className="autour-intro">Choisissez ce que vous cherchez, puis un lieu pour avoir l'itinéraire depuis l'IUT.</p>
            <div className="puces">
              {CATEGORIES.map(c => (
                <button key={c.nom} className={'puce' + (categorie === c.nom ? ' actif' : '')}
                  onClick={() => choisirCategorie(c)}>
                  {c.nom}
                </button>
              ))}
            </div>
            {categorie && (
              <div className="proches" key={categorie}>
                <p className="proches-titre">Les plus proches de l'IUT</p>
                <ul>
                  {LIEUX_PROCHES[categorie].map(l => (
                    <li key={l.nom + l.adresse}>
                      <button className={'proche' + (arriveeActive(l.nom) ? ' actif' : '')}
                        onClick={() => allerVers({ nom: l.nom, adresse: l.lat + ',' + l.lng }, l.distance)}>
                        <span className="proche-infos">
                          <strong>{l.nom}</strong>
                          <span>{l.adresse}</span>
                        </span>
                        <span className="proche-distance">{formatDistance(l.distance)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="source">Lieux : © contributeurs OpenStreetMap</p>
              </div>
            )}
          </Reveal>
        </div>

        <div className="autour-carte" ref={refCarte}>
          <div className="autour-carte-titre">{carte.titre}</div>
          <div className={'autour-carte-cadre' + (chargee ? ' chargee' : '')}>
            {carteAcceptee ? (
              <iframe
                key={urlCarte(carte)}
                src={urlCarte(carte)}
                title={'Carte Google Maps : ' + carte.titre}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setChargee(true)}
              ></iframe>
            ) : (
              <div className="autour-carte-accord">
                <p>
                  La carte est fournie par Google Maps. Si vous l'affichez, Google reçoit des informations
                  comme votre adresse IP.
                </p>
                <button type="button" className="btn" onClick={accepterCarte}>Afficher la carte</button>
              </div>
            )}
          </div>
          {trajet && (
            <div className="trajet" key={trajet.origine.nom + trajet.destination.nom}>
              <div className="trajet-actions">
                <a className="btn btn-vert btn-gps" target="_blank" rel="noreferrer"
                  href={lienGoogle(trajet.origine.nom === 'Ma position' ? '' : trajet.origine.adresse, trajet.destination.adresse, mode.google)}>
                  Lancer le GPS dans Google Maps
                </a>
                <button type="button" className="lien-effacer" onClick={effacer}>Effacer</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <section className="section">
        <div className="conteneur">
          <Reveal as="h2" className="titre-section">Nos idées de sorties</Reveal>
          <ol className="lieux">
            {LIEUX.map((l, i) => (
              <Reveal as="li" className="lieu" delai={i % 2} key={l.nom}>
                <span className="lieu-numero">{String(i + 1).padStart(2, '0')}</span>
                <div className="lieu-infos">
                  <span className="lieu-type">{l.type}</span>
                  <h3>{l.nom}</h3>
                  <p>{l.texte}</p>
                  <div className="actions">
                    <button className="btn btn-petit" onClick={() => allerVers({ nom: l.nom, adresse: l.adresse })}>
                      Y aller depuis l'IUT
                    </button>
                    <button className="btn btn-contour btn-petit" onClick={() => voirLieu(l)}>Voir sur la carte</button>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
