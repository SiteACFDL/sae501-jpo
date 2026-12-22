package fr.mmi.jpo.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
public class Utilisateur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @JsonIgnore
    @Column(nullable = false)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role = Role.VISITEUR;

    @Column(nullable = false, length = 80)
    private String nom;

    @Column(nullable = false, length = 80)
    private String prenom;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @Column(length = 50)
    private String typePublic;

    @Column(length = 50)
    private String typeBac;

    private Double distanceKm;

    @Column(length = 50)
    private String transport;

    @JsonIgnore
    @OneToMany(mappedBy = "utilisateur", cascade = CascadeType.REMOVE)
    private List<Inscription> inscriptions = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "utilisateur", cascade = CascadeType.REMOVE)
    private List<Candidature> candidatures = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "utilisateur", cascade = CascadeType.REMOVE)
    private List<Commentaire> commentaires = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "utilisateur", cascade = CascadeType.REMOVE)
    private List<ParticipationQuiz> participations = new ArrayList<>();

    public Utilisateur() {
    }

    public Utilisateur(String username, String passwordHash, Role role, String nom, String prenom, String email) {
        this.username = username;
        this.passwordHash = passwordHash;
        this.role = role;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
    }

    public int getNbInscriptions() {
        return (int) inscriptions.stream().filter(i -> i.getStatut() != StatutInscription.ANNULEE).count();
    }

    public int getNbCandidatures() {
        return (int) candidatures.stream().filter(c -> c.getStatut() == StatutCandidature.ENVOYEE).count();
    }

    public boolean estAdministrateur() {
        return role == Role.ADMIN;
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getPrenom() {
        return prenom;
    }

    public void setPrenom(String prenom) {
        this.prenom = prenom;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getTypePublic() {
        return typePublic;
    }

    public void setTypePublic(String typePublic) {
        this.typePublic = typePublic;
    }

    public String getTypeBac() {
        return typeBac;
    }

    public void setTypeBac(String typeBac) {
        this.typeBac = typeBac;
    }

    public Double getDistanceKm() {
        return distanceKm;
    }

    public void setDistanceKm(Double distanceKm) {
        this.distanceKm = distanceKm;
    }

    public String getTransport() {
        return transport;
    }

    public void setTransport(String transport) {
        this.transport = transport;
    }

    public List<Inscription> getInscriptions() {
        return inscriptions;
    }

    public List<Candidature> getCandidatures() {
        return candidatures;
    }

    public List<Commentaire> getCommentaires() {
        return commentaires;
    }

    public List<ParticipationQuiz> getParticipations() {
        return participations;
    }
}
