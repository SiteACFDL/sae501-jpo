package fr.mmi.jpo.controller;

import fr.mmi.jpo.dto.InscriptionRequest;
import fr.mmi.jpo.model.Evenement;
import fr.mmi.jpo.model.Inscription;
import fr.mmi.jpo.model.StatutInscription;
import fr.mmi.jpo.model.Utilisateur;
import fr.mmi.jpo.repository.EvenementRepository;
import fr.mmi.jpo.repository.InscriptionRepository;
import fr.mmi.jpo.repository.UtilisateurRepository;
import fr.mmi.jpo.security.UtilisateurConnecte;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

@RestController
public class InscriptionController {

    private final InscriptionRepository inscriptionRepository;
    private final EvenementRepository evenementRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final UtilisateurConnecte utilisateurConnecte;

    public InscriptionController(InscriptionRepository inscriptionRepository, EvenementRepository evenementRepository,
                                 UtilisateurRepository utilisateurRepository, UtilisateurConnecte utilisateurConnecte) {
        this.inscriptionRepository = inscriptionRepository;
        this.evenementRepository = evenementRepository;
        this.utilisateurRepository = utilisateurRepository;
        this.utilisateurConnecte = utilisateurConnecte;
    }

    @GetMapping("/api/inscriptions")
    public List<Inscription> mesInscriptions(Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        return inscriptionRepository.findByUtilisateurIdOrderByOrdreVisiteAscEvenementDateDebutAsc(utilisateur.getId());
    }

    @PostMapping("/api/inscriptions")
    @ResponseStatus(HttpStatus.CREATED)
    public Inscription inscrire(@Valid @RequestBody InscriptionRequest req, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        Evenement evenement = evenementRepository.findById(req.evenementId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Événement introuvable"));

        if (evenement.getDateFin().isBefore(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet événement est terminé");
        }

        Inscription inscription = inscriptionRepository.findByUtilisateurIdAndEvenementId(utilisateur.getId(), evenement.getId())
                .orElse(null);
        if (inscription != null && inscription.getStatut() != StatutInscription.ANNULEE) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Vous êtes déjà inscrit à cet événement");
        }
        if (evenement.estComplet()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet événement est complet");
        }

        if (inscription == null) {
            inscription = new Inscription();
            inscription.setUtilisateur(utilisateur);
            inscription.setEvenement(evenement);
        }
        utilisateur.setTypePublic(req.typePublic());
        utilisateur.setTypeBac(vide(req.typeBac()));
        utilisateur.setDistanceKm(req.distanceKm());
        utilisateur.setTransport(vide(req.transport()));
        utilisateurRepository.save(utilisateur);

        inscription.setStatut(StatutInscription.EN_ATTENTE);
        inscription.setDateInscription(LocalDateTime.now());
        inscription.setOrdreVisite(prochainOrdre(utilisateur.getId()));
        return inscriptionRepository.save(inscription);
    }

    @PutMapping("/api/inscriptions/itineraire")
    @Transactional
    public List<Inscription> itineraire(@RequestBody List<Long> ordre, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        List<Inscription> inscriptions = inscriptionRepository.findByUtilisateurIdOrderByOrdreVisiteAscEvenementDateDebutAsc(utilisateur.getId());

        for (Inscription i : inscriptions) {
            int position = ordre.indexOf(i.getId());
            i.setOrdreVisite(position >= 0 ? position + 1 : null);
        }
        inscriptionRepository.saveAll(inscriptions);
        return inscriptionRepository.findByUtilisateurIdOrderByOrdreVisiteAscEvenementDateDebutAsc(utilisateur.getId());
    }

    @PostMapping("/api/inscriptions/{id}/annuler")
    public Inscription annulerMonInscription(@PathVariable Long id, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        Inscription i = trouver(id);
        if (!i.getUtilisateur().getId().equals(utilisateur.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cette inscription ne vous appartient pas");
        }
        i.annuler();
        i.setOrdreVisite(null);
        return inscriptionRepository.save(i);
    }

    @GetMapping("/api/admin/inscriptions")
    public List<Inscription> toutes(@RequestParam(required = false) Long evenementId,
                                    @RequestParam(required = false) Boolean present) {
        List<Inscription> liste = evenementId != null
                ? inscriptionRepository.findByEvenementIdOrderByDateInscriptionDesc(evenementId)
                : inscriptionRepository.findAllByOrderByDateInscriptionDesc();
        if (present != null) {
            liste = liste.stream().filter(i -> i.isPresent() == present).toList();
        }
        return liste;
    }

    @PostMapping("/api/admin/inscriptions/{id}/confirmer")
    public Inscription confirmer(@PathVariable Long id) {
        Inscription i = trouver(id);
        i.confirmer();
        return inscriptionRepository.save(i);
    }

    @PostMapping("/api/admin/inscriptions/{id}/annuler")
    public Inscription annuler(@PathVariable Long id) {
        Inscription i = trouver(id);
        i.annuler();
        return inscriptionRepository.save(i);
    }

    @PostMapping("/api/admin/inscriptions/{id}/present")
    public Inscription marquerPresent(@PathVariable Long id) {
        Inscription i = trouver(id);
        if (i.getStatut() == StatutInscription.ANNULEE) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Impossible : l'inscription est annulée");
        }
        i.confirmer();
        i.marquerPresent();
        return inscriptionRepository.save(i);
    }

    private int prochainOrdre(Long utilisateurId) {
        return inscriptionRepository.findByUtilisateurIdOrderByOrdreVisiteAscEvenementDateDebutAsc(utilisateurId).stream()
                .map(Inscription::getOrdreVisite)
                .filter(Objects::nonNull)
                .max(Integer::compare)
                .orElse(0) + 1;
    }

    private String vide(String valeur) {
        return valeur == null || valeur.isBlank() ? null : valeur.trim();
    }

    private Inscription trouver(Long id) {
        return inscriptionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Inscription introuvable"));
    }
}
