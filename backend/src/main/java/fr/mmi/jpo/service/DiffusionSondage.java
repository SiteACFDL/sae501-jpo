package fr.mmi.jpo.service;

import fr.mmi.jpo.model.Sondage;
import fr.mmi.jpo.repository.SondageRepository;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

// Garde la liste des pages ouvertes et leur envoie le sondage dès qu'il change (Server-Sent Events)
@Component
public class DiffusionSondage {

    private static final long DUREE_CONNEXION = 10 * 60 * 1000L;

    private final SondageRepository sondageRepository;
    private final List<SseEmitter> pages = new CopyOnWriteArrayList<>();

    public DiffusionSondage(SondageRepository sondageRepository) {
        this.sondageRepository = sondageRepository;
    }

    // au bout de 10 minutes la connexion se ferme et le navigateur se reconnecte tout seul
    public SseEmitter connecter() {
        SseEmitter page = new SseEmitter(DUREE_CONNEXION);
        page.onCompletion(() -> pages.remove(page));
        page.onTimeout(page::complete);
        page.onError(e -> pages.remove(page));
        pages.add(page);
        envoyer(page, SseEmitter.event().comment("connecte"));
        return page;
    }

    // un seul envoi à la fois : le dernier résultat envoyé est toujours le plus récent
    public synchronized void diffuser(Long sondageId) {
        Sondage sondage = sondageRepository.findById(sondageId).orElseThrow();
        for (SseEmitter page : pages) {
            envoyer(page, SseEmitter.event().data(sondage, MediaType.APPLICATION_JSON));
        }
    }

    private void envoyer(SseEmitter page, SseEmitter.SseEventBuilder message) {
        try {
            page.send(message);
        } catch (IOException | IllegalStateException e) {
            pages.remove(page);
        }
    }
}
