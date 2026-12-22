package fr.mmi.jpo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 500)
    private String libelle;

    private int ordre;

    @JsonIgnore
    @ManyToOne(optional = false)
    private Quiz quiz;

    @OneToMany(mappedBy = "question", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("ordre ASC")
    private List<Reponse> reponses = new ArrayList<>();

    public Question() {
    }

    public Question(String libelle, int ordre) {
        this.libelle = libelle;
        this.ordre = ordre;
    }

    public void ajouterReponse(Reponse reponse) {
        reponse.setQuestion(this);
        reponses.add(reponse);
    }

    public int getNbReponses() {
        return reponses.size();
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

    public Quiz getQuiz() {
        return quiz;
    }

    public void setQuiz(Quiz quiz) {
        this.quiz = quiz;
    }

    public List<Reponse> getReponses() {
        return reponses;
    }
}
