package fr.mmi.jpo.repository;

import fr.mmi.jpo.model.Ressource;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RessourceRepository extends JpaRepository<Ressource, Long> {

    List<Ressource> findByEvenementId(Long evenementId);

    List<Ressource> findByEvenementIsNull();
}
