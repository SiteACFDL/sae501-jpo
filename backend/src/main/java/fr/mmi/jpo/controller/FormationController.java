package fr.mmi.jpo.controller;

import fr.mmi.jpo.dto.FormationRequest;
import fr.mmi.jpo.model.Formation;
import fr.mmi.jpo.repository.FormationRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
public class FormationController {

    private final FormationRepository formationRepository;

    public FormationController(FormationRepository formationRepository) {
        this.formationRepository = formationRepository;
    }

    @GetMapping("/api/formations")
    public List<Formation> liste() {
        return formationRepository.findAll();
    }

    @GetMapping("/api/formations/{id}")
    public Formation detail(@PathVariable Long id) {
        return trouver(id);
    }

    @PostMapping("/api/admin/formations")
    @ResponseStatus(HttpStatus.CREATED)
    public Formation creer(@Valid @RequestBody FormationRequest req) {
        Formation f = new Formation();
        remplir(f, req);
        return formationRepository.save(f);
    }

    @PutMapping("/api/admin/formations/{id}")
    public Formation modifier(@PathVariable Long id, @Valid @RequestBody FormationRequest req) {
        Formation f = trouver(id);
        remplir(f, req);
        return formationRepository.save(f);
    }

    @DeleteMapping("/api/admin/formations/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        formationRepository.delete(trouver(id));
    }

    private void remplir(Formation f, FormationRequest req) {
        f.setSpecialite(req.specialite().trim());
        f.setIntitule(req.intitule().trim());
        f.setDescription(req.description());
        f.setSite(req.site().trim());
        f.setNiveau(req.niveau().trim());
        f.setDureeAnnees(req.dureeAnnees());
    }

    private Formation trouver(Long id) {
        return formationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Formation introuvable"));
    }
}
