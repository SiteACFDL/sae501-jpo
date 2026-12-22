package fr.mmi.jpo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Quiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String titre;

    @Column(length = 1000)
    private String description;

    @ManyToOne(optional = false)
    private Evenement evenement;

    @OneToMany(mappedBy = "quiz", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("ordre ASC")
    private List<Question> questions = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "quiz", cascade = CascadeType.REMOVE)
    private List<ParticipationQuiz> participations = new ArrayList<>();

    public Quiz() {
    }

    public Quiz(String titre, String description, Evenement evenement) {
        this.titre = titre;
        this.description = description;
        this.evenement = evenement;
    }

    public void ajouterQuestion(Question question) {
        question.setQuiz(this);
        questions.add(question);
    }

    public int getNbQuestions() {
        return questions.size();
    }

    public int getNbParticipations() {
        return (int) participations.stream().filter(p -> p.getDateSoumission() != null).count();
    }

    public Long getId() {
        return id;
    }

    public String getTitre() {
        return titre;
    }

    public void setTitre(String titre) {
        this.titre = titre;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Evenement getEvenement() {
        return evenement;
    }

    public void setEvenement(Evenement evenement) {
        this.evenement = evenement;
    }

    public List<Question> getQuestions() {
        return questions;
    }

    public List<ParticipationQuiz> getParticipations() {
        return participations;
    }
}
