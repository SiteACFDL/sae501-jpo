package fr.mmi.jpo.controller;

import fr.mmi.jpo.dto.RessourceRequest;
import fr.mmi.jpo.model.Ressource;
import fr.mmi.jpo.repository.EvenementRepository;
import fr.mmi.jpo.repository.RessourceRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
public class RessourceController {

    private final RessourceRepository ressourceRepository;
    private final EvenementRepository evenementRepository;

    public RessourceController(RessourceRepository ressourceRepository, EvenementRepository evenementRepository) {
        this.ressourceRepository = ressourceRepository;
        this.evenementRepository = evenementRepository;
    }

    @GetMapping("/api/ressources")
    public List<Ressource> liste(@RequestParam(defaultValue = "false") boolean generales) {
        return generales ? ressourceRepository.findByEvenementIsNull() : ressourceRepository.findAll();
    }

    @PostMapping("/api/admin/ressources")
    @ResponseStatus(HttpStatus.CREATED)
    public Ressource creer(@Valid @RequestBody RessourceRequest req) {
        Ressource r = new Ressource();
        remplir(r, req);
        return ressourceRepository.save(r);
    }

    @PutMapping("/api/admin/ressources/{id}")
    public Ressource modifier(@PathVariable Long id, @Valid @RequestBody RessourceRequest req) {
        Ressource r = trouver(id);
        remplir(r, req);
        return ressourceRepository.save(r);
    }

    @DeleteMapping("/api/admin/ressources/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        ressourceRepository.delete(trouver(id));
    }

    private void remplir(Ressource r, RessourceRequest req) {
        r.setTitre(req.titre().trim());
        r.setType(req.type());
        r.setUrl(req.url().trim());
        if (req.evenementId() == null) {
            r.setEvenement(null);
        } else {
            r.setEvenement(evenementRepository.findById(req.evenementId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Événement introuvable")));
        }
    }

    private Ressource trouver(Long id) {
        return ressourceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Ressource introuvable"));
    }
}
