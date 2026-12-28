package fr.mmi.jpo.repository;

import fr.mmi.jpo.model.ChoixSondage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

public interface ChoixSondageRepository extends JpaRepository<ChoixSondage, Long> {

    // le +1 est fait par la base, comme ça aucun vote n'est perdu si plusieurs personnes votent en même temps
    @Transactional
    @Modifying(clearAutomatically = true)
    @Query("update ChoixSondage c set c.nbVotes = c.nbVotes + 1 where c.id = :choixId and c.sondage.id = :sondageId")
    int ajouterVote(@Param("choixId") Long choixId, @Param("sondageId") Long sondageId);
}
