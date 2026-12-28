package fr.mmi.jpo.dto;

import jakarta.validation.constraints.NotNull;

public record VoteRequest(
        @NotNull(message = "Choisissez une réponse") Long choixId) {
}
