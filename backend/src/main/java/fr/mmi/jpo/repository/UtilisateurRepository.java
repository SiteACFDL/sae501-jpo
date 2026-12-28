package fr.mmi.jpo.repository;

import fr.mmi.jpo.model.Role;
import fr.mmi.jpo.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UtilisateurRepository extends JpaRepository<Utilisateur, Long> {

    Optional<Utilisateur> findByUsername(String username);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    boolean existsByRole(Role role);

    @Query("select v from Utilisateur v where lower(v.nom) like lower(concat('%', :q, '%')) " +
            "or lower(v.prenom) like lower(concat('%', :q, '%')) " +
            "or lower(v.email) like lower(concat('%', :q, '%')) " +
            "or lower(v.username) like lower(concat('%', :q, '%')) order by v.nom")
    List<Utilisateur> rechercher(@Param("q") String q);

    @Query("select u.typeBac, count(u) from Utilisateur u where u.typeBac is not null and exists (select i from Inscription i where i.utilisateur = u and i.statut <> fr.mmi.jpo.model.StatutInscription.ANNULEE and (:presents = false or i.present = true)) group by u.typeBac")
    List<Object[]> compterParTypeBac(@Param("presents") boolean presents);

    @Query("select u.transport, count(u) from Utilisateur u where u.transport is not null and exists (select i from Inscription i where i.utilisateur = u and i.statut <> fr.mmi.jpo.model.StatutInscription.ANNULEE and (:presents = false or i.present = true)) group by u.transport")
    List<Object[]> compterParTransport(@Param("presents") boolean presents);

    @Query("select u.typePublic, count(u) from Utilisateur u where u.typePublic is not null and exists (select i from Inscription i where i.utilisateur = u and i.statut <> fr.mmi.jpo.model.StatutInscription.ANNULEE and (:presents = false or i.present = true)) group by u.typePublic")
    List<Object[]> compterParTypePublic(@Param("presents") boolean presents);

    @Query("select avg(u.distanceKm) from Utilisateur u where u.distanceKm is not null and exists (select i from Inscription i where i.utilisateur = u and i.statut <> fr.mmi.jpo.model.StatutInscription.ANNULEE and (:presents = false or i.present = true))")
    Double distanceMoyenne(@Param("presents") boolean presents);

    @Query("select u.distanceKm from Utilisateur u where u.distanceKm is not null and exists (select i from Inscription i where i.utilisateur = u and i.statut <> fr.mmi.jpo.model.StatutInscription.ANNULEE and (:presents = false or i.present = true))")
    List<Double> distances(@Param("presents") boolean presents);
}
