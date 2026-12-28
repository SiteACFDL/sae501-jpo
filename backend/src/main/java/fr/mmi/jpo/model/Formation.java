package fr.mmi.jpo.model;

import jakarta.persistence.*;

@Entity
public class Formation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 100)
    private String specialite;

    @Column(nullable = false, length = 150)
    private String intitule;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 50)
    private String site;

    @Column(nullable = false, length = 50)
    private String niveau;

    private int dureeAnnees;

    public Formation() {
    }

    public Formation(String specialite, String intitule, String description, String site, String niveau, int dureeAnnees) {
        this.specialite = specialite;
        this.intitule = intitule;
        this.description = description;
        this.site = site;
        this.niveau = niveau;
        this.dureeAnnees = dureeAnnees;
    }

    public Long getId() {
        return id;
    }

    public String getSpecialite() {
        return specialite;
    }

    public void setSpecialite(String specialite) {
        this.specialite = specialite;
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

    public String getSite() {
        return site;
    }

    public void setSite(String site) {
        this.site = site;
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
}
