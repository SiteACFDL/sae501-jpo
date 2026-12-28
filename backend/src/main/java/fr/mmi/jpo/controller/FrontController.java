package fr.mmi.jpo.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

// renvoie les pages React quand le site est en ligne (le front est dans static)
@Controller
public class FrontController {

    @GetMapping({"/programme/**", "/formations", "/autour", "/direct", "/connexion", "/installation-ar", "/donnees-personnelles", "/mon-espace", "/quiz/**", "/admin/**"})
    public String index() {
        return "forward:/index.html";
    }
}
