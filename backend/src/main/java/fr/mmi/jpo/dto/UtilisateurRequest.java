package fr.mmi.jpo.dto;

import fr.mmi.jpo.model.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record UtilisateurRequest(
        @NotBlank(message = "L'identifiant est obligatoire")
        @Size(min = 3, max = 50, message = "L'identifiant doit faire entre 3 et 50 caractères")
        @Pattern(regexp = "^[a-zA-Z0-9._-]+$", message = "L'identifiant ne doit contenir que des lettres, chiffres, . _ ou -")
        String username,
        @NotBlank(message = "Le nom est obligatoire") @Size(max = 80) String nom,
        @NotBlank(message = "Le prénom est obligatoire") @Size(max = 80) String prenom,
        @NotBlank(message = "L'email est obligatoire") @Email(message = "L'email n'est pas valide")
        @Size(max = 150, message = "L'email est trop long (150 caractères maximum)") String email,
        @NotNull(message = "Le rôle est obligatoire") Role role,
        @Size(max = 50) String typePublic,
        @Size(max = 50) String typeBac,
        @PositiveOrZero(message = "La distance doit être positive") @Max(value = 2000, message = "Distance trop grande") Double distanceKm,
        @Size(max = 50) String transport,
        // seulement à la création du compte
        @Size(min = 8, max = 100, message = "Le mot de passe doit faire entre 8 et 100 caractères") String password) {
}
