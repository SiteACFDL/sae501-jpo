import accueilHall from './assets/photos/accueil-hall.jpg'
import amphi from './assets/photos/amphi.jpg'
import couloirAffiches from './assets/photos/couloir-affiches.jpg'
import hallFoule from './assets/photos/hall-foule.jpg'
import hallStands from './assets/photos/hall-stands.jpg'
import salleCours from './assets/photos/salle-cours.jpg'
import salleInfo from './assets/photos/salle-info.jpg'
import standAccueil from './assets/photos/stand-accueil.jpg'
import standEtudiants from './assets/photos/stand-etudiants.jpg'
import standIut from './assets/photos/stand-iut.jpg'
import studio from './assets/photos/studio.jpg'
import videoHero from './assets/videos/jpo-hero.mp4'
import posterHero from './assets/videos/jpo-hero-poster.jpg'
import videoStudio from './assets/videos/studio.mp4'
import posterStudio from './assets/videos/studio-poster.jpg'

export const photos = {
  accueilHall, amphi, couloirAffiches, hallFoule, hallStands, salleCours,
  salleInfo, standAccueil, standEtudiants, standIut, studio
}

export const videos = { videoHero, posterHero, videoStudio, posterStudio }

// photos prises pendant la JPO de l'IUT
export const galerie = [
  { src: hallFoule, legende: 'Le hall pendant la JPO', forme: 'grande' },
  { src: standIut, legende: "Le stand de l'IUT", forme: 'haute' },
  { src: amphi, legende: 'Présentation en amphithéâtre' },
  { src: couloirAffiches, legende: 'Échanges devant les affiches' },
  { src: standEtudiants, legende: 'Rencontre avec les étudiants', forme: 'large' },
  { src: accueilHall, legende: "L'accueil des visiteurs" },
  { src: standAccueil, legende: 'Les stands des formations' }
]

// choix d'une photo selon le lieu ou le titre de l'événement
export function photoEvenement(e) {
  const lieu = (e.lieu || '').toLowerCase()
  const titre = (e.titre || '').toLowerCase()
  if (lieu.includes('amphi')) return amphi
  if (lieu.includes('studio') || titre.includes('audiovisuel')) return studio
  if (lieu.includes('informatique') || titre.includes('web')) return salleInfo
  if (lieu.includes('créa') || titre.includes('design')) return salleCours
  if (lieu.includes('hall') || titre.includes('visite')) return hallFoule
  if (lieu.includes('cafét') || titre.includes('étudiant')) return standEtudiants
  return hallStands
}
