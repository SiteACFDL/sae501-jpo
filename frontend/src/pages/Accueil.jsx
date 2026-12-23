import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import { useAuth } from '../AuthContext'
import { formatDate, formatHeure } from '../utils'
import { photos, videos, galerie, photoEvenement } from '../photos'
import ListeRessources from '../components/ListeRessources'
import Reveal from '../components/Reveal'
import Galerie from '../components/Galerie'

const TITRE = 'Journée Portes Ouvertes du département MMI'

const DOMAINES = ['Développement web', 'Design graphique', 'Audiovisuel', '3D', 'Communication', 'UX design', 'Création numérique', 'Alternance']

const BLOCS = [
  {
    titre: 'La formation',
    texte: "Le BUT MMI se prépare en 3 ans après le bac. Il forme aux métiers du web, de la création numérique et de la communication, avec des projets concrets tout au long du cursus.",
    photo: photos.salleCours
  },
  {
    titre: 'Les enseignements',
    texte: 'Développement web, design graphique, audiovisuel, 3D, culture numérique, communication, anglais et gestion de projet. Stages et alternance possible en 3e année.',
    photo: photos.salleInfo
  },
  {
    titre: 'Les locaux',
    texte: 'Salles informatiques équipées, studio audiovisuel avec fond vert, salle de création et fablab : vous pourrez tout visiter pendant la journée.',
    video: videos.videoStudio,
    poster: videos.posterStudio
  }
]

export default function Accueil() {
  const { user } = useAuth()
  const [evenements, setEvenements] = useState([])
  const [ressources, setRessources] = useState([])
  const [avecVideo, setAvecVideo] = useState(false)

  useEffect(() => {
    api('/evenements').then(setEvenements).catch(() => {})
    api('/ressources?generales=true').then(setRessources).catch(() => {})
    // pas de vidéo sur smartphone ni si l'utilisateur limite les animations
    setAvecVideo(window.matchMedia('(min-width: 700px) and (prefers-reduced-motion: no-preference)').matches)
  }, [])

  const premier = evenements[0]
  const dernier = evenements.reduce((max, e) => (!max || e.dateFin > max.dateFin ? e : max), null)

  return (
    <>
      <section className="hero">
        {avecVideo
          ? <video className="hero-media" src={videos.videoHero} poster={videos.posterHero} autoPlay muted loop playsInline />
          : <img className="hero-media hero-zoom" src={videos.posterHero} alt="" />}
        <div className="hero-voile"></div>

        <div className="conteneur hero-contenu">
          {premier && <p className="hero-sur-titre">{formatDate(premier.dateDebut)}</p>}
          <h1>
            {TITRE.split(' ').map((mot, i) => (
              <span className="mot" style={{ '--i': i }} key={i}>{mot} </span>
            ))}
          </h1>
          <p className="hero-texte">
            Venez découvrir le BUT Métiers du Multimédia et de l'Internet : rencontrez les enseignants et
            les étudiants, visitez nos locaux et participez à nos ateliers.
          </p>
          <div className="hero-boutons">
            <Link to="/programme" className="btn">Voir le programme</Link>
            {!user && <Link to="/connexion" className="btn btn-transparent">Je m'inscris</Link>}
          </div>

          {premier && (
            <div className="hero-infos">
              <div><strong>Date</strong>{formatDate(premier.dateDebut)}</div>
              <div><strong>Horaires</strong>{formatHeure(premier.dateDebut)} - {formatHeure(dernier.dateFin)}</div>
              <div><strong>Où</strong>IUT de Meaux, 17 rue Jablinot</div>
            </div>
          )}
        </div>
      </section>

      <div className="defilant" aria-hidden="true">
        <div className="defilant-piste">
          {[...DOMAINES, ...DOMAINES].map((d, i) => <span key={i}>{d}</span>)}
        </div>
      </div>

      <section className="section" id="decouvrir">
        <div className="conteneur">
          <Reveal as="h2" className="titre-section">Le BUT MMI</Reveal>
          {BLOCS.map((b, i) => (
            <div className={'bloc' + (i % 2 === 1 ? ' bloc-inverse' : '')} key={b.titre}>
              <Reveal className="bloc-media">
                <div className="bloc-rideau">
                  {b.video
                    ? <video src={b.video} poster={b.poster} autoPlay muted loop playsInline />
                    : <img src={b.photo} alt={b.titre} loading="lazy" />}
                </div>
              </Reveal>
              <Reveal className="bloc-texte" delai={2}>
                <span className="bloc-numero">0{i + 1}</span>
                <h3>{b.titre}</h3>
                <p>{b.texte}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-beige">
        <div className="conteneur">
          <Reveal as="h2" className="titre-section">Le programme de la journée</Reveal>
          {evenements.length === 0 && <p className="vide">Le programme sera bientôt disponible.</p>}
          <Reveal as="ol" className="frise">
            {evenements.map((e, i) => (
              <Reveal as="li" className="frise-etape" delai={i} key={e.id}>
                <span className="frise-heure">{formatHeure(e.dateDebut)}</span>
                <span className="frise-point"></span>
                <Link to={'/programme/' + e.id} className="frise-contenu">
                  <div>
                    <h3>{e.titre}</h3>
                    <p className="meta">{e.lieu}</p>
                    <span className="frise-lien">Détails et inscription</span>
                  </div>
                  <img src={photoEvenement(e)} alt="" loading="lazy" />
                </Link>
              </Reveal>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="conteneur">
          <Reveal as="h2" className="titre-section">La JPO en images</Reveal>
          <Galerie images={galerie} />
        </div>
      </section>

      <section className="autour-pub">
        <div className="conteneur">
          <Reveal className="autour-pub-inner">
            <h2>Venir à l'IUT et profiter du quartier</h2>
            <p>
              Restaurants, loisirs, parcs, transports : retrouvez tout ce qu'il y a autour de l'IUT sur la carte,
              avec l'itinéraire depuis chez vous.
            </p>
            <Link to="/autour" className="btn btn-blanc">Voir la carte</Link>
          </Reveal>
        </div>
      </section>

      {ressources.length > 0 && (
        <section className="section">
          <div className="conteneur">
            <Reveal as="h2" className="titre-section">Documents et liens utiles</Reveal>
            <ListeRessources ressources={ressources} />
          </div>
        </section>
      )}
    </>
  )
}
