package fr.mmi.jpo.dto;

import jakarta.validation.constraints.*;

import java.time.LocalDateTime;

public record EvenementRequest(
        @NotBlank(message = "Le titre est obligatoire") @Size(max = 150) String titre,
        String description,
        @NotNull(message = "La date de début est obligatoire") LocalDateTime dateDebut,
        @NotNull(message = "La date de fin est obligatoire") LocalDateTime dateFin,
        @NotBlank(message = "Le lieu est obligatoire") @Size(max = 100) String lieu,
        @Positive(message = "La capacité doit être supérieure à 0") Integer capacite) {

    @AssertTrue(message = "La date de fin doit être après la date de début")
    public boolean isDatesValides() {
        return dateDebut == null || dateFin == null || dateFin.isAfter(dateDebut);
    }
}
