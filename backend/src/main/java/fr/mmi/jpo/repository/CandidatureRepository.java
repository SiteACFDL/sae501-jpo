package fr.mmi.jpo.repository;

import fr.mmi.jpo.model.Candidature;
import fr.mmi.jpo.model.StatutCandidature;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CandidatureRepository extends JpaRepository<Candidature, Long> {

    List<Candidature> findByUtilisateurId(Long utilisateurId);

    Optional<Candidature> findByUtilisateurIdAndFormationId(Long utilisateurId, Long formationId);

    List<Candidature> findByStatutNotOrderByDateDepotDesc(StatutCandidature statut);

    long countByStatut(StatutCandidature statut);
}
