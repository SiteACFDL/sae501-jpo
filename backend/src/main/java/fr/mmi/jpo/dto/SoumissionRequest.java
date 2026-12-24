package fr.mmi.jpo.dto;

import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record SoumissionRequest(
        @NotEmpty(message = "Aucune réponse sélectionnée") List<Long> reponses) {
}
