package fr.mmi.jpo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(uniqueConstraints = @UniqueConstraint(columnNames = {"utilisateur_id", "quiz_id"}))
public class ParticipationQuiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDateTime dateDebut;

    private LocalDateTime dateSoumission;

    @JsonIgnore
    @ManyToOne(optional = false)
    private Utilisateur utilisateur;

    @ManyToOne(optional = false)
    private Quiz quiz;

    @JsonIgnore
    @ManyToMany
    @JoinTable(name = "participation_reponse",
            joinColumns = @JoinColumn(name = "participation_id"),
            inverseJoinColumns = @JoinColumn(name = "reponse_id"))
    private List<Reponse> reponses = new ArrayList<>();

    public ParticipationQuiz() {
    }

    public ParticipationQuiz(Utilisateur utilisateur, Quiz quiz) {
        this.utilisateur = utilisateur;
        this.quiz = quiz;
        this.dateDebut = LocalDateTime.now();
    }

    public int getNbReponses() {
        return reponses.size();
    }

    public void choisir(Reponse reponse) {
        reponses.removeIf(r -> r.getQuestion().getId().equals(reponse.getQuestion().getId()));
        reponses.add(reponse);
    }

    public void soumettre() {
        dateSoumission = LocalDateTime.now();
    }

    public boolean isSoumise() {
        return dateSoumission != null;
    }

    public List<Long> getReponsesChoisies() {
        return reponses.stream().map(Reponse::getId).toList();
    }

    public Long getId() {
        return id;
    }

    public LocalDateTime getDateDebut() {
        return dateDebut;
    }

    public LocalDateTime getDateSoumission() {
        return dateSoumission;
    }

    public Utilisateur getUtilisateur() {
        return utilisateur;
    }

    public Quiz getQuiz() {
        return quiz;
    }

    public List<Reponse> getReponses() {
        return reponses;
    }
}
