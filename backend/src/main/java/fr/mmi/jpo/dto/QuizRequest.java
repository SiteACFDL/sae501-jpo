package fr.mmi.jpo.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record QuizRequest(
        @NotBlank(message = "Le titre est obligatoire") @Size(max = 150) String titre,
        @Size(max = 1000) String description,
        @NotNull(message = "L'événement est obligatoire") Long evenementId,
        @NotEmpty(message = "Le quiz doit contenir au moins une question") List<@Valid QuestionRequest> questions) {

    public record QuestionRequest(
            @NotBlank(message = "Chaque question doit avoir un libellé") @Size(max = 500) String libelle,
            @NotNull(message = "Chaque question doit proposer au moins 2 réponses")
            @Size(min = 2, message = "Chaque question doit proposer au moins 2 réponses")
            List<@NotBlank(message = "Une réponse est vide") @Size(max = 300) String> reponses) {
    }
}
