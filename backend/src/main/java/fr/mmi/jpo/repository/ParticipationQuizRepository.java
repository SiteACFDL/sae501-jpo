package fr.mmi.jpo.repository;

import fr.mmi.jpo.model.ParticipationQuiz;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ParticipationQuizRepository extends JpaRepository<ParticipationQuiz, Long> {

    List<ParticipationQuiz> findByUtilisateurId(Long utilisateurId);

    Optional<ParticipationQuiz> findByUtilisateurIdAndQuizId(Long utilisateurId, Long quizId);

    long countByDateSoumissionIsNotNull();
}
