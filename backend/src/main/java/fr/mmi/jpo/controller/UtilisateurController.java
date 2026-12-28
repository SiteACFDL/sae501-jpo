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
import org.springframework.security.crypto.password.PasswordEncoder;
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
    private final PasswordEncoder passwordEncoder;

    public UtilisateurController(UtilisateurRepository utilisateurRepository, InscriptionRepository inscriptionRepository,
                              UtilisateurConnecte utilisateurConnecte, PasswordEncoder passwordEncoder) {
        this.utilisateurRepository = utilisateurRepository;
        this.inscriptionRepository = inscriptionRepository;
        this.utilisateurConnecte = utilisateurConnecte;
        this.passwordEncoder = passwordEncoder;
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

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Utilisateur creer(@Valid @RequestBody UtilisateurRequest req) {
        if (req.password() == null || req.password().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Le mot de passe est obligatoire");
        }
        Utilisateur v = new Utilisateur();
        remplir(v, req);
        v.setPasswordHash(passwordEncoder.encode(req.password()));
        return utilisateurRepository.save(v);
    }

    @PutMapping("/{id}")
    public Utilisateur modifier(@PathVariable Long id, @Valid @RequestBody UtilisateurRequest req, Principal principal) {
        Utilisateur v = trouver(id);
        Utilisateur admin = utilisateurConnecte.get(principal);

        if (v.getId().equals(admin.getId()) && req.role() != v.getRole()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Vous ne pouvez pas changer votre propre rôle");
        }
        remplir(v, req);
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

    private void remplir(Utilisateur v, UtilisateurRequest req) {
        if (!req.username().equals(v.getUsername()) && utilisateurRepository.existsByUsername(req.username())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet identifiant est déjà utilisé");
        }
        String email = req.email().toLowerCase().trim();
        if (!email.equals(v.getEmail()) && utilisateurRepository.existsByEmail(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet email est déjà utilisé");
        }

        v.setUsername(req.username());
        v.setNom(req.nom().trim());
        v.setPrenom(req.prenom().trim());
        v.setEmail(email);
        v.setRole(req.role());
        v.setTypePublic(vide(req.typePublic()));
        v.setTypeBac(vide(req.typeBac()));
        v.setDistanceKm(req.distanceKm());
        v.setTransport(vide(req.transport()));
    }

    private String vide(String valeur) {
        return valeur == null || valeur.isBlank() ? null : valeur.trim();
    }

    private Utilisateur trouver(Long id) {
        return utilisateurRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Participant introuvable"));
    }
}
