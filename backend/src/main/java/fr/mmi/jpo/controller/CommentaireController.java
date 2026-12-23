package fr.mmi.jpo.controller;

import fr.mmi.jpo.dto.CommentaireRequest;
import fr.mmi.jpo.model.Commentaire;
import fr.mmi.jpo.model.Evenement;
import fr.mmi.jpo.model.Utilisateur;
import fr.mmi.jpo.repository.CommentaireRepository;
import fr.mmi.jpo.repository.EvenementRepository;
import fr.mmi.jpo.security.UtilisateurConnecte;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.List;

@RestController
public class CommentaireController {

    private final CommentaireRepository commentaireRepository;
    private final EvenementRepository evenementRepository;
    private final UtilisateurConnecte utilisateurConnecte;

    public CommentaireController(CommentaireRepository commentaireRepository, EvenementRepository evenementRepository,
                                 UtilisateurConnecte utilisateurConnecte) {
        this.commentaireRepository = commentaireRepository;
        this.evenementRepository = evenementRepository;
        this.utilisateurConnecte = utilisateurConnecte;
    }

    @PostMapping("/api/evenements/{id}/commentaires")
    @ResponseStatus(HttpStatus.CREATED)
    public Commentaire ajouter(@PathVariable Long id, @Valid @RequestBody CommentaireRequest req, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        Evenement evenement = evenementRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Événement introuvable"));
        return commentaireRepository.save(new Commentaire(req.contenu().trim(), utilisateur, evenement));
    }

    @PutMapping("/api/commentaires/{id}")
    public Commentaire modifier(@PathVariable Long id, @Valid @RequestBody CommentaireRequest req, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        Commentaire c = trouver(id);
        if (!c.getUtilisateur().getId().equals(utilisateur.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Vous ne pouvez modifier que vos commentaires");
        }
        c.modifier(req.contenu().trim());
        return commentaireRepository.save(c);
    }

    @DeleteMapping("/api/commentaires/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        Commentaire c = trouver(id);
        if (!utilisateur.estAdministrateur() && !c.getUtilisateur().getId().equals(utilisateur.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Vous ne pouvez supprimer que vos commentaires");
        }
        commentaireRepository.delete(c);
    }

    @GetMapping("/api/admin/commentaires")
    public List<Commentaire> tous() {
        return commentaireRepository.findAllByOrderByDateCreationDesc();
    }

    private Commentaire trouver(Long id) {
        return commentaireRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Commentaire introuvable"));
    }
}
