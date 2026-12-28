package fr.mmi.jpo.controller;

import fr.mmi.jpo.dto.SondageEnCours;
import fr.mmi.jpo.dto.SondageRequest;
import fr.mmi.jpo.dto.VoteRequest;
import fr.mmi.jpo.model.ChoixSondage;
import fr.mmi.jpo.model.Sondage;
import fr.mmi.jpo.repository.ChoixSondageRepository;
import fr.mmi.jpo.repository.SondageRepository;
import fr.mmi.jpo.service.DiffusionSondage;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.List;

@RestController
public class SondageController {

    private final SondageRepository sondageRepository;
    private final ChoixSondageRepository choixRepository;
    private final DiffusionSondage diffusion;

    public SondageController(SondageRepository sondageRepository, ChoixSondageRepository choixRepository,
                             DiffusionSondage diffusion) {
        this.sondageRepository = sondageRepository;
        this.choixRepository = choixRepository;
        this.diffusion = diffusion;
    }

    @GetMapping("/api/sondages/en-cours")
    public SondageEnCours enCours(HttpSession session) {
        Sondage sondage = sondageRepository.findByOuvertTrue().stream().findFirst().orElse(null);
        boolean dejaVote = sondage != null && session.getAttribute(cleVote(sondage.getId())) != null;
        return new SondageEnCours(sondage, dejaVote);
    }

    @GetMapping(value = "/api/sondages/direct", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter direct() {
        return diffusion.connecter();
    }

    // pas besoin de compte pour voter, on retient seulement dans la session que la personne a déjà répondu
    @PostMapping("/api/sondages/{id}/voter")
    public Sondage voter(@PathVariable Long id, @Valid @RequestBody VoteRequest req, HttpSession session) {
        if (!trouver(id).isOuvert()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ce sondage est terminé");
        }
        if (session.getAttribute(cleVote(id)) != null) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Vous avez déjà répondu à ce sondage");
        }
        if (choixRepository.ajouterVote(req.choixId(), id) == 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cette réponse ne fait pas partie du sondage");
        }
        session.setAttribute(cleVote(id), true);
        diffusion.diffuser(id);
        return trouver(id);
    }

    @GetMapping("/api/admin/sondages")
    public List<Sondage> liste() {
        return sondageRepository.findAllByOrderByIdDesc();
    }

    @PostMapping("/api/admin/sondages")
    @ResponseStatus(HttpStatus.CREATED)
    public Sondage creer(@Valid @RequestBody SondageRequest req) {
        Sondage sondage = new Sondage(req.question().trim());
        int ordre = 1;
        for (String libelle : req.choix()) {
            sondage.ajouterChoix(new ChoixSondage(libelle.trim(), ordre++));
        }
        return sondageRepository.save(sondage);
    }

    // un seul sondage ouvert à la fois
    @PostMapping("/api/admin/sondages/{id}/lancer")
    public Sondage lancer(@PathVariable Long id) {
        Sondage sondage = trouver(id);
        for (Sondage autre : sondageRepository.findByOuvertTrue()) {
            autre.terminer();
            sondageRepository.save(autre);
        }
        sondage.lancer();
        sondageRepository.save(sondage);
        diffusion.diffuser(id);
        return sondage;
    }

    @PostMapping("/api/admin/sondages/{id}/terminer")
    public Sondage terminer(@PathVariable Long id) {
        Sondage sondage = trouver(id);
        sondage.terminer();
        sondageRepository.save(sondage);
        diffusion.diffuser(id);
        return sondage;
    }

    @DeleteMapping("/api/admin/sondages/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        Sondage sondage = trouver(id);
        if (sondage.isOuvert()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Terminez le sondage avant de le supprimer");
        }
        sondageRepository.delete(sondage);
    }

    private String cleVote(Long sondageId) {
        return "sondage-" + sondageId;
    }

    private Sondage trouver(Long id) {
        return sondageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sondage introuvable"));
    }
}
