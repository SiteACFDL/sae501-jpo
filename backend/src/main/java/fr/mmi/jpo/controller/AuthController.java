package fr.mmi.jpo.controller;

import fr.mmi.jpo.dto.LoginRequest;
import fr.mmi.jpo.dto.RegisterRequest;
import fr.mmi.jpo.model.Role;
import fr.mmi.jpo.model.Utilisateur;
import fr.mmi.jpo.repository.UtilisateurRepository;
import fr.mmi.jpo.security.UtilisateurConnecte;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final SecurityContextRepository securityContextRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;
    private final UtilisateurConnecte utilisateurConnecte;

    public AuthController(AuthenticationManager authenticationManager, SecurityContextRepository securityContextRepository,
                          UtilisateurRepository utilisateurRepository, PasswordEncoder passwordEncoder, UtilisateurConnecte utilisateurConnecte) {
        this.authenticationManager = authenticationManager;
        this.securityContextRepository = securityContextRepository;
        this.utilisateurRepository = utilisateurRepository;
        this.passwordEncoder = passwordEncoder;
        this.utilisateurConnecte = utilisateurConnecte;
    }

    @PostMapping("/login")
    public Utilisateur login(@Valid @RequestBody LoginRequest req, HttpServletRequest request, HttpServletResponse response) {
        connecter(req.username(), req.password(), request, response);
        return utilisateurRepository.findByUsername(req.username()).orElseThrow();
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Utilisateur register(@Valid @RequestBody RegisterRequest req, HttpServletRequest request, HttpServletResponse response) {
        if (utilisateurRepository.existsByUsername(req.username())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Cet identifiant est déjà utilisé");
        }
        if (utilisateurRepository.existsByEmail(req.email().toLowerCase())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Un compte existe déjà avec cet email");
        }

        Utilisateur utilisateur = new Utilisateur(req.username(), passwordEncoder.encode(req.password()), Role.VISITEUR,
                req.nom().trim(), req.prenom().trim(), req.email().toLowerCase().trim());
        utilisateurRepository.save(utilisateur);

        connecter(req.username(), req.password(), request, response);
        return utilisateur;
    }

    @GetMapping("/me")
    public Utilisateur me(Principal principal) {
        return utilisateurConnecte.get(principal);
    }

    private void connecter(String username, String password, HttpServletRequest request, HttpServletResponse response) {
        Authentication auth = authenticationManager.authenticate(
                UsernamePasswordAuthenticationToken.unauthenticated(username, password));

        request.getSession(true);
        request.changeSessionId();

        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(auth);
        SecurityContextHolder.setContext(context);
        securityContextRepository.saveContext(context, request, response);
    }
}
