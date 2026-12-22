package fr.mmi.jpo.repository;

import fr.mmi.jpo.model.Commentaire;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentaireRepository extends JpaRepository<Commentaire, Long> {

    List<Commentaire> findByEvenementIdOrderByDateCreationDesc(Long evenementId);

    List<Commentaire> findAllByOrderByDateCreationDesc();
}
