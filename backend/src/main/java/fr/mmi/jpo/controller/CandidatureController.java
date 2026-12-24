package fr.mmi.jpo.controller;

import fr.mmi.jpo.model.Candidature;
import fr.mmi.jpo.model.Formation;
import fr.mmi.jpo.model.StatutCandidature;
import fr.mmi.jpo.model.Utilisateur;
import fr.mmi.jpo.repository.CandidatureRepository;
import fr.mmi.jpo.repository.FormationRepository;
import fr.mmi.jpo.security.UtilisateurConnecte;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;

@RestController
public class CandidatureController {

    public record CandidatureRequest(@NotNull Long formationId) {
    }

    private final CandidatureRepository candidatureRepository;
    private final FormationRepository formationRepository;
    private final UtilisateurConnecte utilisateurConnecte;

    public CandidatureController(CandidatureRepository candidatureRepository, FormationRepository formationRepository,
                                 UtilisateurConnecte utilisateurConnecte) {
        this.candidatureRepository = candidatureRepository;
        this.formationRepository = formationRepository;
        this.utilisateurConnecte = utilisateurConnecte;
    }

    @GetMapping("/api/candidatures")
    public List<Candidature> mesCandidatures(Principal principal) {
        return candidatureRepository.findByUtilisateurId(utilisateurConnecte.get(principal).getId());
    }

    @PostMapping("/api/candidatures")
    @ResponseStatus(HttpStatus.CREATED)
    public Candidature creer(@RequestBody CandidatureRequest req, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        if (req.formationId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La formation est obligatoire");
        }
        Formation formation = formationRepository.findById(req.formationId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Formation introuvable"));

        Candidature existante = candidatureRepository.findByUtilisateurIdAndFormationId(utilisateur.getId(), formation.getId())
                .orElse(null);
        if (existante != null) {
            if (existante.getStatut() != StatutCandidature.ANNULEE) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "Vous avez déjà une candidature pour cette formation");
            }
            existante.setStatut(StatutCandidature.BROUILLON);
            return candidatureRepository.save(existante);
        }
        return candidatureRepository.save(new Candidature(utilisateur, formation));
    }

    @PostMapping("/api/candidatures/{id}/soumettre")
    public Candidature soumettre(@PathVariable Long id, Principal principal) {
        Candidature c = mienne(id, principal);
        if (c.getStatut() != StatutCandidature.BROUILLON) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Seul un brouillon peut être envoyé");
        }
        c.soumettre();
        return candidatureRepository.save(c);
    }

    @PostMapping("/api/candidatures/{id}/annuler")
    public Candidature annuler(@PathVariable Long id, Principal principal) {
        Candidature c = mienne(id, principal);
        c.annuler();
        return candidatureRepository.save(c);
    }

    @GetMapping("/api/admin/candidatures")
    public List<Candidature> toutes() {
        return candidatureRepository.findByStatutNotOrderByDateDepotDesc(StatutCandidature.BROUILLON);
    }

    private Candidature mienne(Long id, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        Candidature c = candidatureRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Candidature introuvable"));
        if (!c.getUtilisateur().getId().equals(utilisateur.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cette candidature ne vous appartient pas");
        }
        return c;
    }
}
