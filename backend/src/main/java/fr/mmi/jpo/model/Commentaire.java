package fr.mmi.jpo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
public class Commentaire {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 1000)
    private String contenu;

    @Column(nullable = false)
    private LocalDateTime dateCreation;

    @JsonIgnore
    @ManyToOne(optional = false)
    private Utilisateur utilisateur;

    @ManyToOne(optional = false)
    private Evenement evenement;

    public Commentaire() {
    }

    public Commentaire(String contenu, Utilisateur utilisateur, Evenement evenement) {
        this.contenu = contenu;
        this.utilisateur = utilisateur;
        this.evenement = evenement;
        this.dateCreation = LocalDateTime.now();
    }

    public void modifier(String contenu) {
        this.contenu = contenu;
    }

    public String getAuteur() {
        return utilisateur.getPrenom() + " " + utilisateur.getNom().charAt(0) + ".";
    }

    public Long getAuteurId() {
        return utilisateur.getId();
    }

    public Long getId() {
        return id;
    }

    public String getContenu() {
        return contenu;
    }

    public LocalDateTime getDateCreation() {
        return dateCreation;
    }

    public Utilisateur getUtilisateur() {
        return utilisateur;
    }

    public Evenement getEvenement() {
        return evenement;
    }
}
