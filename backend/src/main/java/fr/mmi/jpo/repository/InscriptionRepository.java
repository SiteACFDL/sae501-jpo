package fr.mmi.jpo.repository;

import fr.mmi.jpo.model.Inscription;
import fr.mmi.jpo.model.StatutInscription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface InscriptionRepository extends JpaRepository<Inscription, Long> {

    List<Inscription> findByUtilisateurIdOrderByOrdreVisiteAscEvenementDateDebutAsc(Long utilisateurId);

    Optional<Inscription> findByUtilisateurIdAndEvenementId(Long utilisateurId, Long evenementId);

    List<Inscription> findAllByOrderByDateInscriptionDesc();

    List<Inscription> findByEvenementIdOrderByDateInscriptionDesc(Long evenementId);

    long countByStatut(StatutInscription statut);

    long countByPresentTrue();
}
