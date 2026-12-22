package fr.mmi.jpo.repository;

import fr.mmi.jpo.model.Formation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FormationRepository extends JpaRepository<Formation, Long> {
}
