import { useEffect, useRef, useState } from 'react'

// fait apparaître le contenu quand il arrive à l'écran
export default function Reveal({ as: Balise = 'div', delai = 0, className = '', style, children, ...reste }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [fini, setFini] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    let minuteur
    const observateur = new IntersectionObserver(([entree]) => {
      if (entree.isIntersecting) {
        setVisible(true)
        minuteur = setTimeout(() => setFini(true), 1000 + delai * 90)
        observateur.disconnect()
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    observateur.observe(element)
    return () => {
      observateur.disconnect()
      clearTimeout(minuteur)
    }
  }, [delai])

  return (
    <Balise
      ref={ref}
      className={'reveal' + (visible ? ' visible' : '') + (fini ? ' fini' : '') + (className ? ' ' + className : '')}
      style={{ '--delai': delai, ...style }}
      {...reste}
    >
      {children}
    </Balise>
  )
}
