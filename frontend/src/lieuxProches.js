// Lieux les plus proches de l'IUT de Meaux, récupérés sur OpenStreetMap (décembre 2026)
// distance = à vol d'oiseau depuis l'IUT, en mètres

export const LIEUX_PROCHES = {
  'Restaurants': [
    { nom: "Delishi", adresse: "Rue Jean Bureau, Meaux", lat: 48.956549, lng: 2.876954, distance: 221 },
    { nom: "Le Riverside", adresse: "Quai Victor Hugo, Meaux", lat: 48.95788, lng: 2.876527, distance: 372 },
    { nom: "La Péniche", adresse: "6 Quai Sadi Carnot, Meaux", lat: 48.957361, lng: 2.880891, distance: 388 },
    { nom: "Les Moulins", adresse: "8 Quai Victor Hugo, Meaux", lat: 48.958262, lng: 2.879152, distance: 421 },
    { nom: "Cirkus", adresse: "Place d'Hôtel de Ville Jacques Chirac, Meaux", lat: 48.958414, lng: 2.876896, distance: 426 }
  ],
  'Fast-food': [
    { nom: "Restaurant Mangal", adresse: "25 Rue Cornillon, Meaux", lat: 48.95454, lng: 2.879506, distance: 137 },
    { nom: "Pizza Time", adresse: "Rue Madame Dassy, Meaux", lat: 48.955026, lng: 2.879461, distance: 141 },
    { nom: "Pizza Del Bosco", adresse: "1 Rue Louis Geoffroy, Meaux", lat: 48.958728, lng: 2.87881, distance: 466 },
    { nom: "Yakamoz", adresse: "28 Cours Raoult, Meaux", lat: 48.958253, lng: 2.881974, distance: 515 },
    { nom: "McDonald's", adresse: "Avenue du Président Salvador Allende, Meaux", lat: 48.956965, lng: 2.883974, distance: 532 }
  ],
  'Boulangeries': [
    { nom: "Au Plaisir du Pain", adresse: "14 Rue du Commandant Berge, Meaux", lat: 48.957118, lng: 2.879497, distance: 310 },
    { nom: "Boulangerie Hardy", adresse: "4 Rue des Teinturiers, Meaux", lat: 48.957271, lng: 2.879435, distance: 324 },
    { nom: "L'écrin Et Banette", adresse: "7 Rue Darnetal, Meaux", lat: 48.958673, lng: 2.879561, distance: 473 },
    { nom: "Le Petit Villenoyen", adresse: "1 Rue Sadi Carnot, Villenoy", lat: 48.954872, lng: 2.870485, distance: 523 },
    { nom: "Le Bon Pain", adresse: "Rue Saint-Rémy, Meaux", lat: 48.959969, lng: 2.877392, distance: 596 }
  ],
  'Cafés': [
    { nom: "Brasserie du Luxembourg", adresse: "Rue Madame Dassy, Meaux", lat: 48.955115, lng: 2.879447, distance: 144 },
    { nom: "Berry Coffee", adresse: "Place de la Gare, Meaux", lat: 48.957619, lng: 2.873829, distance: 435 },
    { nom: "La Brûlerie de Meaux", adresse: "Petite Rue Saint-Christophe, Meaux", lat: 48.95896, lng: 2.879535, distance: 503 },
    { nom: "Les Fées Solidaires - L'Éthique Café", adresse: "Rue Saint-Christophe, Meaux", lat: 48.958936, lng: 2.87981, distance: 507 },
    { nom: "Un Air de Famille", adresse: "Rue du Général Leclerc et de la 2è DB, Meaux", lat: 48.959556, lng: 2.880107, distance: 579 }
  ],
  'Supermarchés': [
    { nom: "E.Leclerc Express", adresse: "30 Cours Raoult, Meaux", lat: 48.957961, lng: 2.881717, distance: 477 },
    { nom: "Match", adresse: "Rue du Grand Cerf, Meaux", lat: 48.958804, lng: 2.880248, distance: 504 },
    { nom: "Lidl", adresse: "Rue François de Tessan, Meaux", lat: 48.947433, lng: 2.879258, distance: 807 },
    { nom: "Intermarché Super", adresse: "17 Rue des Cordeliers, Meaux", lat: 48.960838, lng: 2.885512, distance: 900 },
    { nom: "Auchan", adresse: "N 330, Chauconin-Neufmontiers", lat: 48.957943, lng: 2.859908, distance: 1346 }
  ],
  'Cinémas': [
    { nom: "UGC Le Majestic", adresse: "Rue de l'Arbalète, Meaux", lat: 48.95953, lng: 2.88273, distance: 662 }
  ],
  'Loisirs': [
    { nom: "Théâtre Luxembourg", adresse: "Rue Cornillon, Meaux", lat: 48.954768, lng: 2.878839, distance: 90 },
    { nom: "TGP - Théâtre Gérard Philipe", adresse: "Rue du Commandant Berge, Meaux", lat: 48.956831, lng: 2.879699, distance: 290 },
    { nom: "UGC Le Majestic", adresse: "Rue de l'Arbalète, Meaux", lat: 48.95953, lng: 2.88273, distance: 662 },
    { nom: "Piscine Parc Frot", adresse: "13 Rue Louis Braille, Meaux", lat: 48.964065, lng: 2.872155, distance: 1125 }
  ],
  'Parcs': [
    { nom: "Square du 19 Mars 1962", adresse: "Meaux", lat: 48.955935, lng: 2.877127, distance: 152 },
    { nom: "Square Georges Brassens", adresse: "Meaux", lat: 48.955857, lng: 2.878958, distance: 169 },
    { nom: "Jardin des Trinitaires", adresse: "Meaux", lat: 48.955326, lng: 2.874188, distance: 264 },
    { nom: "Square Marbeau", adresse: "Meaux", lat: 48.958936, lng: 2.885016, distance: 723 },
    { nom: "Jardin Bossuet", adresse: "Meaux", lat: 48.96125, lng: 2.8784, distance: 740 }
  ],
  'Salles de sport': [
    { nom: "Fitness Park", adresse: "11 Avenue de la Foulée, Nanteuil-lès-Meaux", lat: 48.939245, lng: 2.881602, distance: 1733 },
    { nom: "Basic-Fit", adresse: "Avenue de la Foulée, Nanteuil-lès-Meaux", lat: 48.937271, lng: 2.880573, distance: 1940 },
    { nom: "Basic-Fit", adresse: "Rue des Buttes Blanches, Meaux", lat: 48.957703, lng: 2.907134, distance: 2182 }
  ],
  'Hôtels': [
    { nom: "Ibis Styles", adresse: "Quai de la Grande Île, Meaux", lat: 48.956801, lng: 2.877343, distance: 245 },
    { nom: "Inter-Hôtel", adresse: "27 Rue Jean-Pierre Plicque, Villenoy", lat: 48.945688, lng: 2.869628, distance: 1151 },
    { nom: "Balladins", adresse: "Mail de la Grande Haie, Mareuil-lès-Meaux", lat: 48.93841, lng: 2.876755, distance: 1802 },
    { nom: "Première Classe", adresse: "Avenue Fridingen, Nanteuil-lès-Meaux", lat: 48.935936, lng: 2.881045, distance: 2091 },
    { nom: "Kyriad", adresse: "Avenue de la Foulée, Nanteuil-lès-Meaux", lat: 48.935499, lng: 2.881026, distance: 2140 }
  ],
  'Pharmacies': [
    { nom: "Pharmacie Cablan Thomasset", adresse: "Rue du Commandant Berge, Meaux", lat: 48.956594, lng: 2.879785, distance: 271 },
    { nom: "Pharmacie du Grand Cerf", adresse: "1 Rue Darnetal, Meaux", lat: 48.958573, lng: 2.87979, distance: 468 },
    { nom: "Pharmacie de la Cathédrale", adresse: "Rue Saint-Étienne, Meaux", lat: 48.959702, lng: 2.879298, distance: 579 },
    { nom: "Grande Pharmacie du Centre", adresse: "Rue du Général Leclerc et de la 2è DB, Meaux", lat: 48.959385, lng: 2.88172, distance: 609 },
    { nom: "Pharmacie Cheret Dupiefort", adresse: "Rue du Faubourg Saint-Nicolas, Meaux", lat: 48.958207, lng: 2.887905, distance: 850 }
  ]
}
