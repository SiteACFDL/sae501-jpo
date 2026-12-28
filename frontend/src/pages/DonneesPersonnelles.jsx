import { Link } from 'react-router-dom'

const CONTACT = 'secretariat.mmi@edu.univ-eiffel.fr'
const DUREE = '6 mois après la JPO'

export default function DonneesPersonnelles() {
  return (
    <div className="section">
      <div className="conteneur">
        <h1 className="titre-page">Données personnelles</h1>
        <p className="sous-titre">Ce que le site de la JPO enregistre, et ce que vous pouvez demander.</p>

        <h2 className="titre-section">Les données demandées</h2>
        <ul>
          <li><strong>Compte :</strong> prénom, nom, email, identifiant et mot de passe (enregistré sous forme chiffrée).</li>
          <li><strong>Inscription à un événement :</strong> type de public, et si vous le souhaitez type de bac, distance entre votre domicile et l'IUT et moyen de transport.</li>
          <li><strong>Utilisation du site :</strong> vos inscriptions, votre présence le jour J, vos commentaires et vos réponses au quiz.</li>
        </ul>

        <h2 className="titre-section">Pourquoi</h2>
        <p>Pour gérer votre compte et vos inscriptions, organiser la journée (places, accueil, présence) et établir des statistiques sur les visiteurs.</p>

        <h2 className="titre-section">Qui les voit</h2>
        <ul>
          <li>Les administrateurs du site, chargés de l'organisation de la JPO.</li>
          <li>Vos commentaires sont visibles par tous, avec votre prénom et l'initiale de votre nom.</li>
          <li>Le site est hébergé par Railway.</li>
        </ul>

        <h2 className="titre-section">Services de Google et cookies</h2>
        <ul>
          <li>Les polices d'écriture sont chargées depuis Google Fonts : Google reçoit alors votre adresse IP.</li>
          <li>La carte de la page « Autour de l'IUT » ne s'affiche qu'avec votre accord. Google Maps reçoit alors votre adresse IP, et le départ saisi ou votre position si vous demandez un itinéraire.</li>
          <li>Le site utilise un cookie de session, nécessaire pour rester connecté. Votre accord pour la carte est gardé jusqu'à la fermeture de l'onglet. Il n'y a pas de cookie publicitaire.</li>
        </ul>

        <h2 className="titre-section">Durée de conservation</h2>
        <p>Les données sont conservées {DUREE}, puis supprimées.</p>

        <h2 className="titre-section">Vos droits</h2>
        <p>
          Vous pouvez demander à consulter, corriger ou supprimer vos données, ou vous opposer à leur utilisation.
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir
          la <a href="https://www.cnil.fr/" target="_blank" rel="noreferrer">CNIL</a>.
        </p>

        <h2 className="titre-section">Contact</h2>
        <p>Pour toute demande : {CONTACT}</p>

        <p><Link to="/">Retour à l'accueil</Link></p>
      </div>
    </div>
  )
}
