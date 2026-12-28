const LIEN_APK = '/ar/APKQRCODE.apk'

const CODES = [
  { fichier: 'qr-BEN.png', nom: 'Ben' },
  { fichier: 'qr-CORBEILLE.png', nom: 'Corbeille' },
  { fichier: 'qr-HORLOGE.png', nom: 'Horloge' },
  { fichier: 'qr-textBUREAU.png', nom: 'Bureau' },
  { fichier: 'qr-textMICROONDE.png', nom: 'Micro-ondes' },
  { fichier: 'qr-textSALLEINFORMATIQUE.png', nom: 'Salle informatique' },
  { fichier: 'qr-textSECURITE.png', nom: 'Sécurité' }
]

export default function InstallationAR() {
  return (
    <div className="section">
      <div className="conteneur">
        <h1 className="titre-page">Visite en réalité augmentée</h1>
        <p className="sous-titre">Installez l'application, puis scannez les QR codes dans le bâtiment.</p>

        <h2 className="titre-section">Installation</h2>
        <p>Il faut un téléphone Android compatible ARCore. L'application n'est pas disponible sur iPhone.</p>
        <ol>
          <li>Téléchargez l'application sur votre téléphone.</li>
          <li>Ouvrez le fichier et autorisez l'installation depuis votre navigateur si Android le demande.</li>
          <li>Lancez l'application et autorisez l'accès à la caméra.</li>
          <li>Visez un QR code.</li>
        </ol>
        <a className="btn" href={LIEN_APK} download>Télécharger l'application</a>

        <h2 className="titre-section" style={{ marginTop: 40 }}>Les QR codes</h2>
        <div className="grille" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
          {CODES.map(c => (
            <div className="carte" key={c.fichier}>
              <img src={'/ar/' + c.fichier} alt={'QR code ' + c.nom} style={{ width: '100%', background: '#fff' }} />
              <h3>{c.nom}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
