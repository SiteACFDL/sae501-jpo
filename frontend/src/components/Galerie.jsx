import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Reveal from './Reveal'

export default function Galerie({ images }) {
  const [ouverte, setOuverte] = useState(null)

  useEffect(() => {
    if (ouverte === null) return
    function clavier(e) {
      if (e.key === 'Escape') setOuverte(null)
      if (e.key === 'ArrowRight') setOuverte(i => (i + 1) % images.length)
      if (e.key === 'ArrowLeft') setOuverte(i => (i - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', clavier)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', clavier)
      document.body.style.overflow = ''
    }
  }, [ouverte, images.length])

  return (
    <>
      <div className="galerie">
        {images.map((img, i) => (
          <Reveal key={img.src} delai={i} className={'galerie-item ' + (img.forme || '')}>
            <button onClick={() => setOuverte(i)} aria-label={'Agrandir : ' + img.legende}>
              <img src={img.src} alt={img.legende} loading="lazy" />
              <span className="galerie-legende">{img.legende}</span>
            </button>
          </Reveal>
        ))}
      </div>

      {ouverte !== null && createPortal(
        <div className="visionneuse" onClick={() => setOuverte(null)}>
          <figure key={ouverte} onClick={e => e.stopPropagation()}>
            <img src={images[ouverte].src} alt={images[ouverte].legende} />
            <figcaption>{images[ouverte].legende} <span>{ouverte + 1} / {images.length}</span></figcaption>
          </figure>
          <button className="visionneuse-fleche gauche" aria-label="Photo précédente"
            onClick={e => { e.stopPropagation(); setOuverte((ouverte - 1 + images.length) % images.length) }}>‹</button>
          <button className="visionneuse-fleche droite" aria-label="Photo suivante"
            onClick={e => { e.stopPropagation(); setOuverte((ouverte + 1) % images.length) }}>›</button>
          <button className="visionneuse-fermer" aria-label="Fermer" onClick={() => setOuverte(null)}>×</button>
        </div>,
        document.body
      )}
    </>
  )
}
