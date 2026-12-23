package fr.mmi.jpo.dto;

import jakarta.validation.constraints.*;

public record InscriptionRequest(
        @NotNull(message = "L'événement est obligatoire") Long evenementId,
        @NotBlank(message = "Le type de public est obligatoire") @Size(max = 50) String typePublic,
        @Size(max = 50) String typeBac,
        @PositiveOrZero(message = "La distance doit être positive") @Max(value = 2000, message = "Distance trop grande") Double distanceKm,
        @Size(max = 50) String transport) {
}
