package fr.mmi.jpo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Reponse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 300)
    private String libelle;

    private int ordre;

    @JsonIgnore
    @ManyToOne(optional = false)
    private Question question;

    @JsonIgnore
    @ManyToMany(mappedBy = "reponses")
    private List<ParticipationQuiz> participations = new ArrayList<>();

    public Reponse() {
    }

    public Reponse(String libelle, int ordre) {
        this.libelle = libelle;
        this.ordre = ordre;
    }

    public int getNbSelections() {
        return (int) participations.stream().filter(p -> p.getDateSoumission() != null).count();
    }

    public Long getId() {
        return id;
    }

    public String getLibelle() {
        return libelle;
    }

    public void setLibelle(String libelle) {
        this.libelle = libelle;
    }

    public int getOrdre() {
        return ordre;
    }

    public void setOrdre(int ordre) {
        this.ordre = ordre;
    }

    public Question getQuestion() {
        return question;
    }

    public void setQuestion(Question question) {
        this.question = question;
    }

    public List<ParticipationQuiz> getParticipations() {
        return participations;
    }
}
