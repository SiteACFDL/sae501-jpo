package fr.mmi.jpo.controller;

import fr.mmi.jpo.dto.EvenementRequest;
import fr.mmi.jpo.model.Commentaire;
import fr.mmi.jpo.model.Evenement;
import fr.mmi.jpo.model.Quiz;
import fr.mmi.jpo.model.Ressource;
import fr.mmi.jpo.repository.CommentaireRepository;
import fr.mmi.jpo.repository.EvenementRepository;
import fr.mmi.jpo.repository.QuizRepository;
import fr.mmi.jpo.repository.RessourceRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
public class EvenementController {

    private final EvenementRepository evenementRepository;
    private final RessourceRepository ressourceRepository;
    private final CommentaireRepository commentaireRepository;
    private final QuizRepository quizRepository;

    public EvenementController(EvenementRepository evenementRepository, RessourceRepository ressourceRepository,
                               CommentaireRepository commentaireRepository, QuizRepository quizRepository) {
        this.evenementRepository = evenementRepository;
        this.ressourceRepository = ressourceRepository;
        this.commentaireRepository = commentaireRepository;
        this.quizRepository = quizRepository;
    }

    @GetMapping("/api/evenements")
    public List<Evenement> liste() {
        return evenementRepository.findAllByOrderByDateDebutAsc();
    }

    @GetMapping("/api/evenements/{id}")
    public Evenement detail(@PathVariable Long id) {
        return trouver(id);
    }

    @GetMapping("/api/evenements/{id}/ressources")
    public List<Ressource> ressources(@PathVariable Long id) {
        return ressourceRepository.findByEvenementId(id);
    }

    @GetMapping("/api/evenements/{id}/commentaires")
    public List<Commentaire> commentaires(@PathVariable Long id) {
        return commentaireRepository.findByEvenementIdOrderByDateCreationDesc(id);
    }

    @GetMapping("/api/evenements/{id}/quiz")
    public List<Quiz> quiz(@PathVariable Long id) {
        return quizRepository.findByEvenementId(id);
    }

    @PostMapping("/api/admin/evenements")
    @ResponseStatus(HttpStatus.CREATED)
    public Evenement creer(@Valid @RequestBody EvenementRequest req) {
        Evenement e = new Evenement();
        remplir(e, req);
        return evenementRepository.save(e);
    }

    @PutMapping("/api/admin/evenements/{id}")
    public Evenement modifier(@PathVariable Long id, @Valid @RequestBody EvenementRequest req) {
        Evenement e = trouver(id);
        if (req.capacite() != null && req.capacite() < e.getNbInscrits()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "La capacité ne peut pas être inférieure au nombre d'inscrits (" + e.getNbInscrits() + ")");
        }
        remplir(e, req);
        return evenementRepository.save(e);
    }

    @DeleteMapping("/api/admin/evenements/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Transactional
    public void supprimer(@PathVariable Long id) {
        Evenement e = trouver(id);
        for (Ressource r : e.getRessources()) {
            r.setEvenement(null);
        }
        evenementRepository.delete(e);
    }

    private void remplir(Evenement e, EvenementRequest req) {
        e.setTitre(req.titre().trim());
        e.setDescription(req.description());
        e.setDateDebut(req.dateDebut());
        e.setDateFin(req.dateFin());
        e.setLieu(req.lieu().trim());
        e.setCapacite(req.capacite());
    }

    private Evenement trouver(Long id) {
        return evenementRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Événement introuvable"));
    }
}
