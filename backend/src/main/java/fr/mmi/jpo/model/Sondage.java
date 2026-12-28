package fr.mmi.jpo.model;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Sondage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 300)
    private String question;

    private boolean ouvert = false;

    @OneToMany(mappedBy = "sondage", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("ordre ASC")
    private List<ChoixSondage> choix = new ArrayList<>();

    public Sondage() {
    }

    public Sondage(String question) {
        this.question = question;
    }

    public void ajouterChoix(ChoixSondage c) {
        c.setSondage(this);
        choix.add(c);
    }

    public void lancer() {
        ouvert = true;
    }

    public void terminer() {
        ouvert = false;
    }

    public int getTotalVotes() {
        return choix.stream().mapToInt(ChoixSondage::getNbVotes).sum();
    }

    public Long getId() {
        return id;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public boolean isOuvert() {
        return ouvert;
    }

    public List<ChoixSondage> getChoix() {
        return choix;
    }
}
