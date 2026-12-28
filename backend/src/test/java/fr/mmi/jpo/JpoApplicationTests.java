package fr.mmi.jpo;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.forwardedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
class JpoApplicationTests {

    @Autowired
    private WebApplicationContext context;

    private MockMvc mvc;
    private int compteur = 0;

    @BeforeEach
    void setUp() {
        mvc = MockMvcBuilders.webAppContextSetup(context).apply(springSecurity()).build();
    }

    private MockHttpSession creerCompte() throws Exception {
        String username = "utilisateur" + System.nanoTime() + (compteur++);
        String json = """
                {"username":"%s","password":"motdepasse1","nom":"Dupont","prenom":"Lea","email":"%s@test.fr"}
                """.formatted(username, username);
        MvcResult r = mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isCreated())
                .andReturn();
        return (MockHttpSession) r.getRequest().getSession(false);
    }

    private MockHttpSession connecterAdmin() throws Exception {
        MvcResult r = mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"admin123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("ADMIN"))
                .andReturn();
        return (MockHttpSession) r.getRequest().getSession(false);
    }

    private long creerEvenement(MockHttpSession admin, Integer capacite) throws Exception {
        String json = """
                {"titre":"Atelier test","description":"test","dateDebut":"2030-02-06T10:00:00",
                 "dateFin":"2030-02-06T11:00:00","lieu":"Salle 1","capacite":%s}
                """.formatted(capacite);
        MvcResult r = mvc.perform(post("/api/admin/evenements").session(admin)
                        .contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isCreated())
                .andReturn();
        return ((Number) JsonPath.read(r.getResponse().getContentAsString(), "$.id")).longValue();
    }

    @Test
    void inscriptionPuisSessionActive() throws Exception {
        MockHttpSession session = creerCompte();
        mvc.perform(get("/api/auth/me").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("VISITEUR"))
                .andExpect(jsonPath("$.passwordHash").doesNotExist());
    }

    @Test
    void mauvaisMotDePasse() throws Exception {
        mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"faux\"}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void emailInvalideRefuse() throws Exception {
        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"toto\",\"password\":\"motdepasse1\",\"nom\":\"A\",\"prenom\":\"B\",\"email\":\"pas-un-mail\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.erreurs.email").exists());
    }

    @Test
    void accesAdminProtege() throws Exception {
        mvc.perform(get("/api/admin/stats")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/admin/stats").session(creerCompte())).andExpect(status().isForbidden());
        mvc.perform(get("/api/admin/stats").session(connecterAdmin())).andExpect(status().isOk());
    }

    @Test
    void formationsAvecLeurSite() throws Exception {
        mvc.perform(get("/api/formations"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].specialite").value("BUT Métiers du Multimédia et de l'Internet"))
                .andExpect(jsonPath("$[0].site").value("Meaux et Champs-sur-Marne"))
                .andExpect(jsonPath("$[?(@.site == null)]").isEmpty());

        String sansSite = """
                {"specialite":"BUT Test","intitule":"Parcours test","niveau":"Bac+3","dureeAnnees":3}
                """;
        mvc.perform(post("/api/admin/formations").session(connecterAdmin())
                        .contentType(MediaType.APPLICATION_JSON).content(sansSite))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.erreurs.site").exists());
    }

    @Test
    void datesEvenementIncoherentes() throws Exception {
        String json = """
                {"titre":"Test","dateDebut":"2030-02-06T12:00:00","dateFin":"2030-02-06T10:00:00","lieu":"Salle"}
                """;
        mvc.perform(post("/api/admin/evenements").session(connecterAdmin())
                        .contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.erreurs.datesValides").exists());
    }

    @Test
    void inscriptionEvenementEtCapacite() throws Exception {
        long id = creerEvenement(connecterAdmin(), 1);
        String json = "{\"evenementId\":" + id + ",\"typePublic\":\"Lycéen\",\"typeBac\":\"Général\",\"distanceKm\":12,\"transport\":\"RER\"}";

        MockHttpSession utilisateur = creerCompte();
        mvc.perform(post("/api/inscriptions").session(utilisateur).contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.statut").value("EN_ATTENTE"));

        mvc.perform(post("/api/inscriptions").session(utilisateur).contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isConflict());

        mvc.perform(post("/api/inscriptions").session(creerCompte()).contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message").value("Cet événement est complet"));

        mvc.perform(get("/api/evenements/" + id))
                .andExpect(jsonPath("$.nbInscrits").value(1))
                .andExpect(jsonPath("$.complet").value(true));
    }

    @Test
    void questionnaireComplet() throws Exception {
        MockHttpSession utilisateur = creerCompte();
        MvcResult quiz = mvc.perform(get("/api/quiz")).andExpect(status().isOk()).andReturn();
        String body = quiz.getResponse().getContentAsString();
        Number quizId = JsonPath.read(body, "$[0].id");
        List<Number> premieresReponses = JsonPath.read(body, "$[0].questions[*].reponses[0].id");

        MvcResult p = mvc.perform(post("/api/quiz/" + quizId + "/participer").session(utilisateur))
                .andExpect(status().isOk()).andReturn();
        Number participationId = JsonPath.read(p.getResponse().getContentAsString(), "$.id");

        mvc.perform(post("/api/participations/" + participationId + "/soumettre").session(utilisateur)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"reponses\":[" + premieresReponses.get(0) + "]}"))
                .andExpect(status().isBadRequest());

        String toutes = premieresReponses.stream().map(String::valueOf).reduce((a, b) -> a + "," + b).orElse("");
        mvc.perform(post("/api/participations/" + participationId + "/soumettre").session(utilisateur)
                        .contentType(MediaType.APPLICATION_JSON).content("{\"reponses\":[" + toutes + "]}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.soumise").value(true));

        mvc.perform(post("/api/participations/" + participationId + "/soumettre").session(utilisateur)
                        .contentType(MediaType.APPLICATION_JSON).content("{\"reponses\":[" + toutes + "]}"))
                .andExpect(status().isConflict());
    }

    @Test
    void sondageEnDirect() throws Exception {
        MockHttpSession admin = connecterAdmin();
        MvcResult cree = mvc.perform(post("/api/admin/sondages").session(admin).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"question\":\"Quel atelier préférez-vous ?\",\"choix\":[\"Web\",\"Vidéo\"]}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.ouvert").value(false))
                .andReturn();
        String body = cree.getResponse().getContentAsString();
        Number id = JsonPath.read(body, "$.id");
        Number choixId = JsonPath.read(body, "$.choix[0].id");
        String vote = "{\"choixId\":" + choixId + "}";
        MockHttpSession visiteur = new MockHttpSession();

        // pas encore lancé
        mvc.perform(post("/api/sondages/" + id + "/voter").session(visiteur)
                        .contentType(MediaType.APPLICATION_JSON).content(vote))
                .andExpect(status().isConflict());

        // une page ouverte reçoit le lancement puis le vote
        MvcResult direct = mvc.perform(get("/api/sondages/direct")).andExpect(status().isOk()).andReturn();
        mvc.perform(post("/api/admin/sondages/" + id + "/lancer").session(admin)).andExpect(status().isOk());

        mvc.perform(post("/api/sondages/" + id + "/voter").session(visiteur)
                        .contentType(MediaType.APPLICATION_JSON).content(vote))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalVotes").value(1))
                .andExpect(jsonPath("$.choix[0].nbVotes").value(1));
        String recu = direct.getResponse().getContentAsString();
        assertTrue(recu.contains("\"totalVotes\":0") && recu.contains("\"totalVotes\":1"));

        // une seule réponse par personne
        mvc.perform(post("/api/sondages/" + id + "/voter").session(visiteur)
                        .contentType(MediaType.APPLICATION_JSON).content(vote))
                .andExpect(status().isConflict());
        mvc.perform(get("/api/sondages/en-cours").session(visiteur)).andExpect(jsonPath("$.dejaVote").value(true));

        mvc.perform(post("/api/admin/sondages/" + id + "/terminer").session(admin)).andExpect(status().isOk());
        mvc.perform(get("/api/sondages/en-cours")).andExpect(jsonPath("$.sondage").isEmpty());
    }

    @Test
    void sondageReserveAdmin() throws Exception {
        String json = "{\"question\":\"Test ?\",\"choix\":[\"Oui\",\"Non\"]}";
        mvc.perform(post("/api/admin/sondages").session(creerCompte())
                        .contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isForbidden());

        mvc.perform(post("/api/admin/sondages").session(connecterAdmin())
                        .contentType(MediaType.APPLICATION_JSON).content("{\"question\":\"Test ?\",\"choix\":[\"Oui\"]}"))
                .andExpect(status().isBadRequest());
    }

    // une adresse ouverte directement (lien, QR Code) doit renvoyer la page React
    @Test
    void pagesOuvertesDirectement() throws Exception {
        for (String page : List.of("/programme", "/programme/1", "/formations", "/autour", "/direct",
                "/connexion", "/mon-espace", "/quiz/1", "/admin", "/admin/sondages")) {
            mvc.perform(get(page)).andExpect(status().isOk()).andExpect(forwardedUrl("/index.html"));
        }
    }
}
