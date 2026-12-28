package fr.mmi.jpo.repository;

import fr.mmi.jpo.model.Sondage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SondageRepository extends JpaRepository<Sondage, Long> {

    List<Sondage> findAllByOrderByIdDesc();

    List<Sondage> findByOuvertTrue();
}
