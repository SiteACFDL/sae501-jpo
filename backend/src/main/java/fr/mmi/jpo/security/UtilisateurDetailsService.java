package fr.mmi.jpo.security;

import fr.mmi.jpo.model.Utilisateur;
import fr.mmi.jpo.repository.UtilisateurRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UtilisateurDetailsService implements UserDetailsService {

    private final UtilisateurRepository utilisateurRepository;

    public UtilisateurDetailsService(UtilisateurRepository utilisateurRepository) {
        this.utilisateurRepository = utilisateurRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Utilisateur utilisateur = utilisateurRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("Utilisateur introuvable"));

        // la session garde l'id du compte, car un admin peut changer l'identifiant
        return User.withUsername(String.valueOf(utilisateur.getId()))
                .password(utilisateur.getPasswordHash())
                .roles(utilisateur.getRole().name())
                .build();
    }
}
