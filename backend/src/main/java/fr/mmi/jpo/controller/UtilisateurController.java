package fr.mmi.jpo.controller;

import fr.mmi.jpo.dto.UtilisateurRequest;
import fr.mmi.jpo.model.Inscription;
import fr.mmi.jpo.model.Utilisateur;
import fr.mmi.jpo.repository.InscriptionRepository;
import fr.mmi.jpo.repository.UtilisateurRepository;
import fr.mmi.jpo.security.UtilisateurConnecte;
import jakarta.validation.Valid;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/admin/utilisateurs")
public class UtilisateurController {

    private final UtilisateurRepository utilisateurRepository;
    private final InscriptionRepository inscriptionRepository;
    private final UtilisateurConnecte utilisateurConnecte;

    public UtilisateurController(UtilisateurRepository utilisateurRepository, InscriptionRepository inscriptionRepository,
                              UtilisateurConnecte utilisateurConnecte) {
        this.utilisateurRepository = utilisateurRepository;
        this.inscriptionRepository = inscriptionRepository;
        this.utilisateurConnecte = utilisateurConnecte;
    }

    @GetMapping
    public List<Utilisateur> liste(@RequestParam(required = false) String q) {
        if (q == null || q.isBlank()) {
            return utilisateurRepository.findAll(Sort.by("nom"));
        }
        return utilisateurRepository.rechercher(q.trim());
    }

    @GetMapping("/{id}")
    public Utilisateur detail(@PathVariable Long id) {
        return trouver(id);
    }

    @GetMapping("/{id}/inscriptions")
    public List<Inscription> inscriptions(@PathVariable Long id) {
        return inscriptionRepository.findByUtilisateurIdOrderByOrdreVisiteAscEvenementDateDebutAsc(id);
    }

    @PutMapping("/{id}")
    public Utilisateur modifier(@PathVariable Long id, @Valid @RequestBody UtilisateurRequest req, Principal principal) {
        Utilisateur v = trouver(id);
        Utilisateur admin = utilisateurConnecte.get(principal);

        if (!v.getUsername().equals(req.username()) && utilisateurRepository.existsByUsername(req.username())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet identifiant est déjà utilisé");
        }
        String email = req.email().toLowerCase().trim();
        if (!v.getEmail().equals(email) && utilisateurRepository.existsByEmail(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet email est déjà utilisé");
        }
        if (v.getId().equals(admin.getId()) && req.role() != v.getRole()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Vous ne pouvez pas changer votre propre rôle");
        }

        v.setUsername(req.username().trim());
        v.setNom(req.nom().trim());
        v.setPrenom(req.prenom().trim());
        v.setEmail(email);
        v.setRole(req.role());
        return utilisateurRepository.save(v);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id, Principal principal) {
        Utilisateur v = trouver(id);
        if (v.getId().equals(utilisateurConnecte.get(principal).getId())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Vous ne pouvez pas supprimer votre propre compte");
        }
        utilisateurRepository.delete(v);
    }

    private Utilisateur trouver(Long id) {
        return utilisateurRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Participant introuvable"));
    }
}
