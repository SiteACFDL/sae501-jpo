export default function ListeRessources({ ressources }) {
  return (
    <div className="grille">
      {ressources.map(r => (
        <div className="carte carte-survol" key={r.id}>
          <span className="badge badge-violet" style={{ alignSelf: 'flex-start', marginBottom: 10 }}>{r.type}</span>
          {r.type === 'affiche' && <img src={r.url} alt={r.titre} style={{ marginBottom: 12 }} />}
          {r.type === 'video' && r.url.match(/\.(mp4|webm)$/) && (
            <video src={r.url} controls style={{ width: '100%', marginBottom: 12 }} />
          )}
          <h3>{r.titre}</h3>
          <div className="bas">
            <a href={r.url} target="_blank" rel="noreferrer" className="btn btn-contour btn-petit">Ouvrir</a>
          </div>
        </div>
      ))}
    </div>
  )
}
