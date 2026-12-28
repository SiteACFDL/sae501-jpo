package fr.mmi.jpo.config;

import fr.mmi.jpo.model.*;
import fr.mmi.jpo.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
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
    private final JdbcTemplate jdbcTemplate;

    private static final String MEAUX = "Meaux";
    private static final String CHAMPS = "Champs-sur-Marne";
    private static final String LES_DEUX = "Meaux et Champs-sur-Marne";

    @Value("${app.admin.username}")
    private String adminUsername;

    @Value("${app.admin.password}")
    private String adminPassword;

    public DonneesInitiales(UtilisateurRepository utilisateurRepository, EvenementRepository evenementRepository,
                            FormationRepository formationRepository, RessourceRepository ressourceRepository,
                            QuizRepository quizRepository, PasswordEncoder passwordEncoder,
                            JdbcTemplate jdbcTemplate) {
        this.utilisateurRepository = utilisateurRepository;
        this.evenementRepository = evenementRepository;
        this.formationRepository = formationRepository;
        this.ressourceRepository = ressourceRepository;
        this.quizRepository = quizRepository;
        this.passwordEncoder = passwordEncoder;
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void run(String... args) {
        // on cherche un admin et pas son identifiant, car il a pu le changer
        if (!utilisateurRepository.existsByRole(Role.ADMIN)) {
            utilisateurRepository.save(new Utilisateur(adminUsername, passwordEncoder.encode(adminPassword), Role.ADMIN,
                    "MMI", "Responsable JPO", "jpo-mmi@exemple.fr"));
        }

        mettreAJourFormations();

        if (evenementRepository.count() > 0) {
            return;
        }

        LocalDateTime jpo = LocalDateTime.of(2027, 1, 30, 0, 0);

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

    // les anciennes formations n'avaient pas de site : on les remplace par la liste de la brochure 2026 de l'IUT
    private void mettreAJourFormations() {
        // la candidature n'existe plus, sa table bloquerait la suppression d'un compte
        jdbcTemplate.execute("DROP TABLE IF EXISTS candidature");
        formationRepository.deleteAll(formationRepository.findBySiteIsNull());
        if (formationRepository.count() > 0) {
            return;
        }

        String mmi = "BUT Métiers du Multimédia et de l'Internet";
        String tc = "BUT Techniques de Commercialisation";
        String gea = "BUT Gestion des Entreprises et des Administrations";
        String info = "BUT Informatique";
        String gccd = "BUT Génie Civil - Construction Durable";
        String mt2e = "BUT Métiers de la Transition et de l'Efficacité Énergétiques";

        formationRepository.saveAll(List.of(
                but(mmi, "Développement web et dispositifs interactifs", LES_DEUX,
                        "Créer des sites, des applications web et des dispositifs interactifs (réalité virtuelle, 3D, jeux)."),
                but(mmi, "Création numérique", CHAMPS,
                        "Design graphique, audiovisuel, motion design et production de contenus multimédias."),

                but(tc, "Stratégie de marque et événementiel", MEAUX,
                        "Faire connaître une marque et organiser des événements."),
                but(tc, "Business développement et management de la relation client", LES_DEUX,
                        "Trouver des clients, négocier et les fidéliser. En initial à Meaux, en alternance à Champs-sur-Marne."),
                but(tc, "Marketing digital, e-business et entrepreneuriat", CHAMPS,
                        "Vendre en ligne et créer son activité. En alternance."),
                but(tc, "Marketing et management du point de vente", CHAMPS,
                        "Gérer un magasin, son équipe et ses ventes. En alternance."),

                but(gea, "Gestion comptable, fiscale et financière", MEAUX,
                        "Tenir les comptes d'une entreprise, gérer ses impôts et ses finances."),
                but(gea, "Contrôle de gestion et pilotage de la performance", MEAUX,
                        "Suivre les coûts et les résultats pour aider à prendre les décisions."),
                but(gea, "Gestion, entrepreneuriat et management d'activités", MEAUX,
                        "Créer, reprendre ou diriger une entreprise."),
                but(gea, "Gestion et pilotage des ressources humaines", MEAUX,
                        "Recruter, former et accompagner les salariés."),

                but(info, "Réalisation d'applications : conception, développement, validation", CHAMPS,
                        "Concevoir, programmer et tester des applications."),

                but(gccd, "Travaux bâtiment", CHAMPS,
                        "Préparer et suivre les chantiers de construction de bâtiments."),
                but(gccd, "Travaux publics", CHAMPS,
                        "Préparer et suivre les chantiers de routes, de ponts et de réseaux."),
                but(gccd, "Bureaux d'études conception", CHAMPS,
                        "Dessiner et calculer les ouvrages avant leur construction."),

                but(mt2e, "Optimisation énergétique pour le bâtiment et l'industrie", CHAMPS,
                        "Faire des audits et trouver comment consommer moins d'énergie."),
                but(mt2e, "Management de l'énergie pour le bâtiment et l'industrie", CHAMPS,
                        "Suivre et piloter les consommations d'énergie d'un site."),
                but(mt2e, "Exploitation des installations énergétiques pour le bâtiment et l'industrie", CHAMPS,
                        "Faire fonctionner et entretenir les installations de chauffage, de froid et d'électricité.")));
    }

    private Formation but(String specialite, String parcours, String site, String description) {
        return new Formation(specialite, parcours, description, site, "Bac+3", 3);
    }

    private Question question(int ordre, String libelle, String... reponses) {
        Question q = new Question(libelle, ordre);
        for (int i = 0; i < reponses.length; i++) {
            q.ajouterReponse(new Reponse(reponses[i], i + 1));
        }
        return q;
    }
}
