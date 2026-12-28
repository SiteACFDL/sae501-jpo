package fr.mmi.jpo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record SondageRequest(
        @NotBlank(message = "La question est obligatoire") @Size(max = 300) String question,
        @NotNull(message = "Le sondage doit proposer entre 2 et 6 réponses")
        @Size(min = 2, max = 6, message = "Le sondage doit proposer entre 2 et 6 réponses")
        List<@NotBlank(message = "Une réponse est vide") @Size(max = 100) String> choix) {
}
