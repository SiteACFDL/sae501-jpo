export const TYPES_PUBLIC = ['Lycéen', 'Étudiant en réorientation', 'Parent', 'Enseignant', 'Autre']
export const TYPES_BAC = ['Général', 'STMG', 'STI2D', 'Autre bac technologique', 'Professionnel', 'Déjà bachelier', 'Autre']
export const TRANSPORTS = ['Voiture', 'Transports en commun', 'Train', 'Vélo ou à pied', 'Autre']
export const TYPES_RESSOURCE = ['lien', 'video', 'brochure', 'affiche', 'document']

export function formatDate(date) {
  return new Date(date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

export function formatHeure(date) {
  return new Date(date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

export function formatDateCourte(date) {
  if (!date) return '-'
  return new Date(date).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export function horaire(evenement) {
  return formatHeure(evenement.dateDebut) + ' - ' + formatHeure(evenement.dateFin)
}

export function placesRestantes(evenement) {
  if (evenement.capacite == null) return null
  return Math.max(evenement.capacite - evenement.nbInscrits, 0)
}

export const LIBELLES_STATUT = {
  EN_ATTENTE: 'En attente',
  CONFIRMEE: 'Confirmée',
  ANNULEE: 'Annulée',
  BROUILLON: 'Brouillon',
  ENVOYEE: 'Envoyée'
}

export const COULEURS_STATUT = {
  EN_ATTENTE: 'badge-orange',
  CONFIRMEE: 'badge-vert',
  ANNULEE: 'badge-rouge',
  BROUILLON: 'badge-orange',
  ENVOYEE: 'badge-vert'
}
