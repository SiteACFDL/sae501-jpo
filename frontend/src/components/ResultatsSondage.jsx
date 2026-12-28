export default function ResultatsSondage({ sondage }) {
  const total = sondage.totalVotes

  return (
    <div className="sondage-resultats">
      {sondage.choix.map(c => {
        const pourcent = total ? Math.round((c.nbVotes / total) * 100) : 0
        return (
          <div className="sondage-ligne" key={c.id}>
            <div className="sondage-libelle">
              <span>{c.libelle}</span>
              <strong>{pourcent} %</strong>
            </div>
            <div className="barre"><div style={{ width: pourcent + '%' }}></div></div>
          </div>
        )
      })}
      <p className="meta">{total} vote{total > 1 ? 's' : ''}</p>
    </div>
  )
}
