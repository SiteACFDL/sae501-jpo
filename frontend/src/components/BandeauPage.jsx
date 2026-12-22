import { Link } from 'react-router-dom'

export default function BandeauPage({ photo, titre, sousTitre, ariane }) {
  return (
    <section className="bandeau">
      <img className="bandeau-photo" src={photo} alt="" />
      <div className="bandeau-voile"></div>
      <div className="conteneur bandeau-contenu">
        <div className="fil-ariane"><Link to="/">Accueil</Link> / {ariane || titre}</div>
        <h1>{titre}</h1>
        {sousTitre && <p>{sousTitre}</p>}
      </div>
    </section>
  )
}
