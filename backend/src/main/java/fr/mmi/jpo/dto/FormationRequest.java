package fr.mmi.jpo.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record FormationRequest(
        @NotBlank(message = "La spécialité est obligatoire") @Size(max = 100) String specialite,
        @NotBlank(message = "Le parcours est obligatoire") @Size(max = 150) String intitule,
        String description,
        @NotBlank(message = "Le site est obligatoire") @Size(max = 50) String site,
        @NotBlank(message = "Le niveau est obligatoire") @Size(max = 50) String niveau,
        @Min(value = 1, message = "Durée minimum : 1 an") @Max(value = 8, message = "Durée maximum : 8 ans") int dureeAnnees) {
}
