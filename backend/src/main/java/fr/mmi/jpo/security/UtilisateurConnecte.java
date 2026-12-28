package fr.mmi.jpo.security;

import fr.mmi.jpo.model.Utilisateur;
import fr.mmi.jpo.repository.UtilisateurRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;

@Component
public class UtilisateurConnecte {

    private final UtilisateurRepository utilisateurRepository;

    public UtilisateurConnecte(UtilisateurRepository utilisateurRepository) {
        this.utilisateurRepository = utilisateurRepository;
    }

    public Utilisateur get(Principal principal) {
        if (principal == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Vous devez être connecté");
        }
        return utilisateurRepository.findById(Long.valueOf(principal.getName()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Session invalide"));
    }

    // le rôle est relu dans la base : un admin rétrogradé perd l'accès tout de suite
    public boolean estAdmin(Authentication auth) {
        if (auth == null || auth instanceof AnonymousAuthenticationToken) {
            return false;
        }
        return utilisateurRepository.findById(Long.valueOf(auth.getName()))
                .map(Utilisateur::estAdministrateur)
                .orElse(false);
    }
}
