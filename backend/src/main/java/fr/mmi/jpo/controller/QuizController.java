package fr.mmi.jpo.controller;

import fr.mmi.jpo.dto.QuizRequest;
import fr.mmi.jpo.dto.SoumissionRequest;
import fr.mmi.jpo.model.*;
import fr.mmi.jpo.repository.EvenementRepository;
import fr.mmi.jpo.repository.ParticipationQuizRepository;
import fr.mmi.jpo.repository.QuizRepository;
import fr.mmi.jpo.security.UtilisateurConnecte;
import jakarta.validation.Valid;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@RestController
public class QuizController {

    private final QuizRepository quizRepository;
    private final ParticipationQuizRepository participationRepository;
    private final EvenementRepository evenementRepository;
    private final UtilisateurConnecte utilisateurConnecte;

    public QuizController(QuizRepository quizRepository, ParticipationQuizRepository participationRepository,
                          EvenementRepository evenementRepository, UtilisateurConnecte utilisateurConnecte) {
        this.quizRepository = quizRepository;
        this.participationRepository = participationRepository;
        this.evenementRepository = evenementRepository;
        this.utilisateurConnecte = utilisateurConnecte;
    }

    @GetMapping("/api/quiz")
    public List<Quiz> liste() {
        return quizRepository.findAll();
    }

    @GetMapping("/api/quiz/{id}")
    public Quiz detail(@PathVariable Long id) {
        return trouver(id);
    }

    @PostMapping("/api/quiz/{id}/participer")
    public ParticipationQuiz participer(@PathVariable Long id, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        Quiz quiz = trouver(id);
        return participationRepository.findByUtilisateurIdAndQuizId(utilisateur.getId(), quiz.getId())
                .orElseGet(() -> {
                    try {
                        return participationRepository.saveAndFlush(new ParticipationQuiz(utilisateur, quiz));
                    } catch (DataIntegrityViolationException e) {
                        return participationRepository.findByUtilisateurIdAndQuizId(utilisateur.getId(), quiz.getId()).orElseThrow();
                    }
                });
    }

    @GetMapping("/api/participations")
    public List<ParticipationQuiz> mesParticipations(Principal principal) {
        return participationRepository.findByUtilisateurId(utilisateurConnecte.get(principal).getId());
    }

    @PostMapping("/api/participations/{id}/soumettre")
    @Transactional
    public ParticipationQuiz soumettre(@PathVariable Long id, @Valid @RequestBody SoumissionRequest req, Principal principal) {
        Utilisateur utilisateur = utilisateurConnecte.get(principal);
        ParticipationQuiz participation = participationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Participation introuvable"));

        if (!participation.getUtilisateur().getId().equals(utilisateur.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Cette participation ne vous appartient pas");
        }
        if (participation.isSoumise()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Vous avez déjà répondu à ce questionnaire");
        }

        Quiz quiz = participation.getQuiz();
        Map<Long, Reponse> reponsesDuQuiz = quiz.getQuestions().stream()
                .flatMap(q -> q.getReponses().stream())
                .collect(Collectors.toMap(Reponse::getId, Function.identity()));

        Set<Long> questionsRepondues = new HashSet<>();
        for (Long reponseId : req.reponses()) {
            Reponse reponse = reponsesDuQuiz.get(reponseId);
            if (reponse == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Une réponse ne correspond pas à ce questionnaire");
            }
            if (!questionsRepondues.add(reponse.getQuestion().getId())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Une seule réponse par question");
            }
            participation.choisir(reponse);
        }
        if (questionsRepondues.size() != quiz.getQuestions().size()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Vous devez répondre à toutes les questions");
        }

        participation.soumettre();
        return participationRepository.save(participation);
    }

    @PostMapping("/api/admin/quiz")
    @ResponseStatus(HttpStatus.CREATED)
    public Quiz creer(@Valid @RequestBody QuizRequest req) {
        Quiz quiz = new Quiz();
        remplir(quiz, req);
        return quizRepository.save(quiz);
    }

    @PutMapping("/api/admin/quiz/{id}")
    @Transactional
    public Quiz modifier(@PathVariable Long id, @Valid @RequestBody QuizRequest req) {
        Quiz quiz = trouver(id);
        if (!quiz.getParticipations().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Ce questionnaire a déjà des participations, il ne peut plus être modifié");
        }
        quiz.getQuestions().clear();
        quizRepository.flush();
        remplir(quiz, req);
        return quizRepository.save(quiz);
    }

    @DeleteMapping("/api/admin/quiz/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimer(@PathVariable Long id) {
        quizRepository.delete(trouver(id));
    }

    private void remplir(Quiz quiz, QuizRequest req) {
        quiz.setTitre(req.titre().trim());
        quiz.setDescription(req.description());
        quiz.setEvenement(evenementRepository.findById(req.evenementId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Événement introuvable")));

        int ordreQuestion = 1;
        for (QuizRequest.QuestionRequest q : req.questions()) {
            Question question = new Question(q.libelle().trim(), ordreQuestion++);
            int ordreReponse = 1;
            for (String libelle : q.reponses()) {
                question.ajouterReponse(new Reponse(libelle.trim(), ordreReponse++));
            }
            quiz.ajouterQuestion(question);
        }
    }

    private Quiz trouver(Long id) {
        return quizRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Questionnaire introuvable"));
    }
}
