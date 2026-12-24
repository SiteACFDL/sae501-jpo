package fr.mmi.jpo.config;

import fr.mmi.jpo.model.*;
import fr.mmi.jpo.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class DonneesInitiales implements CommandLineRunner {

    private final UtilisateurRepository utilisateurRepository;
    private final EvenementRepository evenementRepository;
    private final FormationRepository formationRepository;
    private final RessourceRepository ressourceRepository;
    private final QuizRepository quizRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.username}")
    private String adminUsername;

    @Value("${app.admin.password}")
    private String adminPassword;

    public DonneesInitiales(UtilisateurRepository utilisateurRepository, EvenementRepository evenementRepository,
                            FormationRepository formationRepository, RessourceRepository ressourceRepository,
                            QuizRepository quizRepository, PasswordEncoder passwordEncoder) {
        this.utilisateurRepository = utilisateurRepository;
        this.evenementRepository = evenementRepository;
        this.formationRepository = formationRepository;
        this.ressourceRepository = ressourceRepository;
        this.quizRepository = quizRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (!utilisateurRepository.existsByUsername(adminUsername)) {
            utilisateurRepository.save(new Utilisateur(adminUsername, passwordEncoder.encode(adminPassword), Role.ADMIN,
                    "MMI", "Responsable JPO", "jpo-mmi@exemple.fr"));
        }

        if (evenementRepository.count() > 0) {
            return;
        }

        LocalDateTime jpo = LocalDateTime.of(2027, 2, 6, 0, 0);

        Evenement accueil = new Evenement("Accueil et présentation du BUT MMI",
                "Présentation du département, des trois années du BUT et des débouchés par l'équipe pédagogique.",
                jpo.withHour(9).withMinute(30), jpo.withHour(10).withMinute(30), "Amphithéâtre", 150);
        Evenement visite = new Evenement("Visite des locaux",
                "Visite guidée par les étudiants : salles informatiques, studio audiovisuel, salle de créa et fablab.",
                jpo.withHour(10).withMinute(30), jpo.withHour(11).withMinute(30), "Hall d'accueil", 40);
        Evenement web = new Evenement("Atelier développement web",
                "Créez votre première page web en HTML/CSS avec les étudiants de 2e année.",
                jpo.withHour(11), jpo.withHour(12), "Salle informatique 112", 20);
        Evenement audiovisuel = new Evenement("Atelier audiovisuel",
                "Découverte du studio : prise de vue, fond vert et montage vidéo.",
                jpo.withHour(14), jpo.withHour(15), "Studio audiovisuel", 15);
        Evenement design = new Evenement("Atelier design graphique et 3D",
                "Initiation à la création graphique et à la modélisation 3D.",
                jpo.withHour(14), jpo.withHour(15).withMinute(30), "Salle de créa", 20);
        Evenement etudiants = new Evenement("Rencontre avec les étudiants et l'alternance",
                "Échanges avec les étudiants sur la vie au département, les stages et l'alternance en 3e année.",
                jpo.withHour(15).withMinute(30), jpo.withHour(16).withMinute(30), "Cafétéria", null);
        Evenement parcoursup = new Evenement("Comment candidater ?",
                "Le calendrier Parcoursup, le dossier de candidature et les attendus de la formation.",
                jpo.withHour(16), jpo.withHour(17), "Amphithéâtre", 150);
        evenementRepository.saveAll(List.of(accueil, visite, web, audiovisuel, design, etudiants, parcoursup));

        formationRepository.saveAll(List.of(
                new Formation("BUT MMI - Développement web et dispositifs interactifs",
                        "Conception et développement de sites, d'applications web et de dispositifs interactifs.",
                        "Bac+3", 3),
                new Formation("BUT MMI - Création numérique",
                        "Design graphique, audiovisuel, motion design et production de contenus multimédias.",
                        "Bac+3", 3),
                new Formation("BUT MMI - Stratégie de communication numérique et design d'expérience",
                        "Communication digitale, UX design, gestion de projet et stratégie de marque.",
                        "Bac+3", 3)));

        ressourceRepository.saveAll(List.of(
                new Ressource("Site de l'IUT Gustave Eiffel", "lien", "https://iut.univ-gustave-eiffel.fr/", null),
                new Ressource("Plateforme Parcoursup", "lien", "https://www.parcoursup.gouv.fr/", null),
                new Ressource("Calendrier Parcoursup", "lien", "https://www.parcoursup.gouv.fr/calendrier", parcoursup)));

        Quiz quiz = new Quiz("Questionnaire de retour sur la JPO",
                "Aidez-nous à améliorer la prochaine journée portes ouvertes.", etudiants);
        quiz.ajouterQuestion(question(1, "Comment avez-vous connu la JPO ?",
                "Réseaux sociaux", "Site de l'IUT", "Lycée ou salon", "Bouche à oreille"));
        quiz.ajouterQuestion(question(2, "Êtes-vous satisfait de l'accueil ?",
                "Très satisfait", "Satisfait", "Peu satisfait", "Pas satisfait"));
        quiz.ajouterQuestion(question(3, "Les ateliers vous ont-ils aidé à mieux connaître la formation ?",
                "Oui, beaucoup", "Un peu", "Pas vraiment"));
        quiz.ajouterQuestion(question(4, "Envisagez-vous de candidater au BUT MMI ?",
                "Oui", "Peut-être", "Non"));
        quizRepository.save(quiz);
    }

    private Question question(int ordre, String libelle, String... reponses) {
        Question q = new Question(libelle, ordre);
        for (int i = 0; i < reponses.length; i++) {
            q.ajouterReponse(new Reponse(reponses[i], i + 1));
        }
        return q;
    }
}
