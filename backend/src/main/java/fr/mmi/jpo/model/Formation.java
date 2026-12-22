package fr.mmi.jpo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
public class Formation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String intitule;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, length = 50)
    private String niveau;

    private int dureeAnnees;

    @JsonIgnore
    @OneToMany(mappedBy = "formation", cascade = CascadeType.REMOVE)
    private List<Candidature> candidatures = new ArrayList<>();

    public Formation() {
    }

    public Formation(String intitule, String description, String niveau, int dureeAnnees) {
        this.intitule = intitule;
        this.description = description;
        this.niveau = niveau;
        this.dureeAnnees = dureeAnnees;
    }

    public int getNbCandidatures() {
        return (int) candidatures.stream().filter(c -> c.getStatut() == StatutCandidature.ENVOYEE).count();
    }

    public Long getId() {
        return id;
    }

    public String getIntitule() {
        return intitule;
    }

    public void setIntitule(String intitule) {
        this.intitule = intitule;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getNiveau() {
        return niveau;
    }

    public void setNiveau(String niveau) {
        this.niveau = niveau;
    }

    public int getDureeAnnees() {
        return dureeAnnees;
    }

    public void setDureeAnnees(int dureeAnnees) {
        this.dureeAnnees = dureeAnnees;
    }

    public List<Candidature> getCandidatures() {
        return candidatures;
    }
}
