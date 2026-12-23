package fr.mmi.jpo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RessourceRequest(
        @NotBlank(message = "Le titre est obligatoire") @Size(max = 150) String titre,
        @NotBlank(message = "Le type est obligatoire") @Size(max = 30) String type,
        @NotBlank(message = "L'URL est obligatoire")
        @Size(max = 500)
        @Pattern(regexp = "^(https?://|/).+", message = "L'URL doit commencer par http://, https:// ou /")
        String url,
        Long evenementId) {
}
