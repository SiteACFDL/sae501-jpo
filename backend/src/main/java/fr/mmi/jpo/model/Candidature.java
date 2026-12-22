package fr.mmi.jpo.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(uniqueConstraints = @UniqueConstraint(columnNames = {"utilisateur_id", "formation_id"}))
public class Candidature {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime dateDepot;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private StatutCandidature statut = StatutCandidature.BROUILLON;

    @ManyToOne(optional = false)
    private Utilisateur utilisateur;

    @ManyToOne(optional = false)
    private Formation formation;

    public Candidature() {
    }

    public Candidature(Utilisateur utilisateur, Formation formation) {
        this.utilisateur = utilisateur;
        this.formation = formation;
    }

    public void soumettre() {
        statut = StatutCandidature.ENVOYEE;
        dateDepot = LocalDateTime.now();
    }

    public void annuler() {
        statut = StatutCandidature.ANNULEE;
    }

    public Long getId() {
        return id;
    }

    public LocalDateTime getDateDepot() {
        return dateDepot;
    }

    public StatutCandidature getStatut() {
        return statut;
    }

    public void setStatut(StatutCandidature statut) {
        this.statut = statut;
    }

    public Utilisateur getUtilisateur() {
        return utilisateur;
    }

    public Formation getFormation() {
        return formation;
    }
}
