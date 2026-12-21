package fr.mmi.jpo.dto;

import fr.mmi.jpo.model.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UtilisateurRequest(
        @NotBlank(message = "L'identifiant est obligatoire") @Size(min = 3, max = 50) String username,
        @NotBlank(message = "Le nom est obligatoire") @Size(max = 80) String nom,
        @NotBlank(message = "Le prénom est obligatoire") @Size(max = 80) String prenom,
        @NotBlank(message = "L'email est obligatoire") @Email(message = "L'email n'est pas valide") String email,
        @NotNull(message = "Le rôle est obligatoire") Role role) {
}
