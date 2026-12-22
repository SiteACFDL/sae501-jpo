package fr.mmi.jpo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Evenement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String titre;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private LocalDateTime dateDebut;

    @Column(nullable = false)
    private LocalDateTime dateFin;

    @Column(nullable = false, length = 100)
    private String lieu;

    private Integer capacite;

    @JsonIgnore
    @OneToMany(mappedBy = "evenement", cascade = CascadeType.REMOVE)
    private List<Inscription> inscriptions = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "evenement")
    private List<Ressource> ressources = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "evenement", cascade = CascadeType.REMOVE)
    @OrderBy("dateCreation DESC")
    private List<Commentaire> commentaires = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "evenement", cascade = CascadeType.REMOVE)
    private List<Quiz> quiz = new ArrayList<>();

    public Evenement() {
    }

    public Evenement(String titre, String description, LocalDateTime dateDebut, LocalDateTime dateFin, String lieu, Integer capacite) {
        this.titre = titre;
        this.description = description;
        this.dateDebut = dateDebut;
        this.dateFin = dateFin;
        this.lieu = lieu;
        this.capacite = capacite;
    }

    public int getNbInscrits() {
        return (int) inscriptions.stream().filter(i -> i.getStatut() != StatutInscription.ANNULEE).count();
    }

    public int getNbPresents() {
        return (int) inscriptions.stream().filter(Inscription::isPresent).count();
    }

    public boolean estComplet() {
        return capacite != null && getNbInscrits() >= capacite;
    }

    public boolean isComplet() {
        return estComplet();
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

    public LocalDateTime getDateDebut() {
        return dateDebut;
    }

    public void setDateDebut(LocalDateTime dateDebut) {
        this.dateDebut = dateDebut;
    }

    public LocalDateTime getDateFin() {
        return dateFin;
    }

    public void setDateFin(LocalDateTime dateFin) {
        this.dateFin = dateFin;
    }

    public String getLieu() {
        return lieu;
    }

    public void setLieu(String lieu) {
        this.lieu = lieu;
    }

    public Integer getCapacite() {
        return capacite;
    }

    public void setCapacite(Integer capacite) {
        this.capacite = capacite;
    }

    public List<Inscription> getInscriptions() {
        return inscriptions;
    }

    public List<Ressource> getRessources() {
        return ressources;
    }

    public List<Commentaire> getCommentaires() {
        return commentaires;
    }

    public List<Quiz> getQuiz() {
        return quiz;
    }
}
