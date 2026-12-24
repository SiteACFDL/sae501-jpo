package fr.mmi.jpo.controller;

import fr.mmi.jpo.model.Evenement;
import fr.mmi.jpo.model.StatutCandidature;
import fr.mmi.jpo.model.StatutInscription;
import fr.mmi.jpo.repository.*;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
public class StatistiqueController {

    private final UtilisateurRepository utilisateurRepository;
    private final InscriptionRepository inscriptionRepository;
    private final EvenementRepository evenementRepository;
    private final CandidatureRepository candidatureRepository;
    private final ParticipationQuizRepository participationRepository;
    private final CommentaireRepository commentaireRepository;

    public StatistiqueController(UtilisateurRepository utilisateurRepository, InscriptionRepository inscriptionRepository,
                                 EvenementRepository evenementRepository, CandidatureRepository candidatureRepository,
                                 ParticipationQuizRepository participationRepository, CommentaireRepository commentaireRepository) {
        this.utilisateurRepository = utilisateurRepository;
        this.inscriptionRepository = inscriptionRepository;
        this.evenementRepository = evenementRepository;
        this.candidatureRepository = candidatureRepository;
        this.participationRepository = participationRepository;
        this.commentaireRepository = commentaireRepository;
    }

    @GetMapping("/api/admin/stats")
    public Map<String, Object> stats() {
        Map<String, Object> stats = new LinkedHashMap<>();

        long enAttente = inscriptionRepository.countByStatut(StatutInscription.EN_ATTENTE);
        long confirmees = inscriptionRepository.countByStatut(StatutInscription.CONFIRMEE);

        stats.put("nbComptes", utilisateurRepository.count());
        stats.put("nbInscriptions", enAttente + confirmees);
        stats.put("nbEnAttente", enAttente);
        stats.put("nbConfirmees", confirmees);
        stats.put("nbAnnulees", inscriptionRepository.countByStatut(StatutInscription.ANNULEE));
        stats.put("nbPresents", inscriptionRepository.countByPresentTrue());
        stats.put("nbCandidatures", candidatureRepository.countByStatut(StatutCandidature.ENVOYEE));
        stats.put("nbParticipationsQuiz", participationRepository.countByDateSoumissionIsNotNull());
        stats.put("nbCommentaires", commentaireRepository.count());

        Double moyenne = utilisateurRepository.distanceMoyenne();
        stats.put("distanceMoyenne", moyenne == null ? 0 : Math.round(moyenne * 10) / 10.0);
        stats.put("distances", tranchesDistance(utilisateurRepository.distances()));

        stats.put("typeBac", enMap(utilisateurRepository.compterParTypeBac()));
        stats.put("transport", enMap(utilisateurRepository.compterParTransport()));
        stats.put("typePublic", enMap(utilisateurRepository.compterParTypePublic()));

        List<Map<String, Object>> parEvenement = evenementRepository.findAllByOrderByDateDebutAsc().stream()
                .map(this::statsEvenement)
                .toList();
        stats.put("evenements", parEvenement);

        return stats;
    }

    private Map<String, Object> statsEvenement(Evenement e) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("titre", e.getTitre());
        m.put("capacite", e.getCapacite());
        m.put("inscrits", e.getNbInscrits());
        m.put("presents", e.getNbPresents());
        int taux = e.getNbInscrits() == 0 ? 0 : Math.round(e.getNbPresents() * 100f / e.getNbInscrits());
        m.put("tauxPresence", taux);
        return m;
    }

    private Map<String, Long> enMap(List<Object[]> lignes) {
        Map<String, Long> map = new LinkedHashMap<>();
        for (Object[] ligne : lignes) {
            map.put((String) ligne[0], (Long) ligne[1]);
        }
        return map;
    }

    private Map<String, Long> tranchesDistance(List<Double> distances) {
        Map<String, Long> tranches = new LinkedHashMap<>();
        tranches.put("Moins de 10 km", distances.stream().filter(d -> d < 10).count());
        tranches.put("10 à 30 km", distances.stream().filter(d -> d >= 10 && d < 30).count());
        tranches.put("30 à 100 km", distances.stream().filter(d -> d >= 30 && d < 100).count());
        tranches.put("Plus de 100 km", distances.stream().filter(d -> d >= 100).count());
        return tranches;
    }
}
