package fr.mmi.jpo.dto;

import fr.mmi.jpo.model.Sondage;

public record SondageEnCours(Sondage sondage, boolean dejaVote) {
}
