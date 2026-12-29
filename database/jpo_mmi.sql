
/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `jpo_mmi` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;

USE `jpo_mmi`;
DROP TABLE IF EXISTS `choix_sondage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `choix_sondage` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `libelle` varchar(100) NOT NULL,
  `nb_votes` int(11) NOT NULL,
  `ordre` int(11) NOT NULL,
  `sondage_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK881bb51aqk578dex4vx0kkq3g` (`sondage_id`),
  CONSTRAINT `FK881bb51aqk578dex4vx0kkq3g` FOREIGN KEY (`sondage_id`) REFERENCES `sondage` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `choix_sondage` WRITE;
/*!40000 ALTER TABLE `choix_sondage` DISABLE KEYS */;
/*!40000 ALTER TABLE `choix_sondage` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `commentaire`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `commentaire` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `contenu` varchar(1000) NOT NULL,
  `date_creation` datetime(6) NOT NULL,
  `evenement_id` bigint(20) NOT NULL,
  `utilisateur_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKhmwurd0yd52bn0r3hlwblpswj` (`evenement_id`),
  KEY `FK3hhcfscvlk38osmcakls3udge` (`utilisateur_id`),
  CONSTRAINT `FK3hhcfscvlk38osmcakls3udge` FOREIGN KEY (`utilisateur_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKhmwurd0yd52bn0r3hlwblpswj` FOREIGN KEY (`evenement_id`) REFERENCES `evenement` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `commentaire` WRITE;
/*!40000 ALTER TABLE `commentaire` DISABLE KEYS */;
/*!40000 ALTER TABLE `commentaire` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `evenement`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `evenement` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `capacite` int(11) DEFAULT NULL,
  `date_debut` datetime(6) NOT NULL,
  `date_fin` datetime(6) NOT NULL,
  `description` text DEFAULT NULL,
  `lieu` varchar(100) NOT NULL,
  `titre` varchar(150) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `evenement` WRITE;
/*!40000 ALTER TABLE `evenement` DISABLE KEYS */;
INSERT INTO `evenement` VALUES (1,150,'2027-01-30 09:30:00.000000','2027-01-30 10:30:00.000000','Présentation du département, des trois années du BUT et des débouchés par l\'équipe pédagogique.','Amphithéâtre','Accueil et présentation du BUT MMI'),(2,40,'2027-01-30 10:30:00.000000','2027-01-30 11:30:00.000000','Visite guidée par les étudiants : salles informatiques, studio audiovisuel, salle de créa et fablab.','Hall d\'accueil','Visite des locaux'),(3,20,'2027-01-30 11:00:00.000000','2027-01-30 12:00:00.000000','Créez votre première page web en HTML/CSS avec les étudiants de 2e année.','Salle informatique 112','Atelier développement web'),(4,15,'2027-01-30 14:00:00.000000','2027-01-30 15:00:00.000000','Découverte du studio : prise de vue, fond vert et montage vidéo.','Studio audiovisuel','Atelier audiovisuel'),(5,20,'2027-01-30 14:00:00.000000','2027-01-30 15:30:00.000000','Initiation à la création graphique et à la modélisation 3D.','Salle de créa','Atelier design graphique et 3D'),(6,NULL,'2027-01-30 15:30:00.000000','2027-01-30 16:30:00.000000','Échanges avec les étudiants sur la vie au département, les stages et l\'alternance en 3e année.','Cafétéria','Rencontre avec les étudiants et l\'alternance'),(7,150,'2027-01-30 16:00:00.000000','2027-01-30 17:00:00.000000','Le calendrier Parcoursup, le dossier de candidature et les attendus de la formation.','Amphithéâtre','Comment candidater ?');
/*!40000 ALTER TABLE `evenement` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `formation`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `formation` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `description` text DEFAULT NULL,
  `duree_annees` int(11) NOT NULL,
  `intitule` varchar(150) NOT NULL,
  `niveau` varchar(50) NOT NULL,
  `site` varchar(50) DEFAULT NULL,
  `specialite` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `formation` WRITE;
/*!40000 ALTER TABLE `formation` DISABLE KEYS */;
INSERT INTO `formation` VALUES (1,'Créer des sites, des applications web et des dispositifs interactifs (réalité virtuelle, 3D, jeux).',3,'Développement web et dispositifs interactifs','Bac+3','Meaux et Champs-sur-Marne','BUT Métiers du Multimédia et de l\'Internet'),(2,'Design graphique, audiovisuel, motion design et production de contenus multimédias.',3,'Création numérique','Bac+3','Champs-sur-Marne','BUT Métiers du Multimédia et de l\'Internet'),(3,'Faire connaître une marque et organiser des événements.',3,'Stratégie de marque et événementiel','Bac+3','Meaux','BUT Techniques de Commercialisation'),(4,'Trouver des clients, négocier et les fidéliser. En initial à Meaux, en alternance à Champs-sur-Marne.',3,'Business développement et management de la relation client','Bac+3','Meaux et Champs-sur-Marne','BUT Techniques de Commercialisation'),(5,'Vendre en ligne et créer son activité. En alternance.',3,'Marketing digital, e-business et entrepreneuriat','Bac+3','Champs-sur-Marne','BUT Techniques de Commercialisation'),(6,'Gérer un magasin, son équipe et ses ventes. En alternance.',3,'Marketing et management du point de vente','Bac+3','Champs-sur-Marne','BUT Techniques de Commercialisation'),(7,'Tenir les comptes d\'une entreprise, gérer ses impôts et ses finances.',3,'Gestion comptable, fiscale et financière','Bac+3','Meaux','BUT Gestion des Entreprises et des Administrations'),(8,'Suivre les coûts et les résultats pour aider à prendre les décisions.',3,'Contrôle de gestion et pilotage de la performance','Bac+3','Meaux','BUT Gestion des Entreprises et des Administrations'),(9,'Créer, reprendre ou diriger une entreprise.',3,'Gestion, entrepreneuriat et management d\'activités','Bac+3','Meaux','BUT Gestion des Entreprises et des Administrations'),(10,'Recruter, former et accompagner les salariés.',3,'Gestion et pilotage des ressources humaines','Bac+3','Meaux','BUT Gestion des Entreprises et des Administrations'),(11,'Concevoir, programmer et tester des applications.',3,'Réalisation d\'applications : conception, développement, validation','Bac+3','Champs-sur-Marne','BUT Informatique'),(12,'Préparer et suivre les chantiers de construction de bâtiments.',3,'Travaux bâtiment','Bac+3','Champs-sur-Marne','BUT Génie Civil - Construction Durable'),(13,'Préparer et suivre les chantiers de routes, de ponts et de réseaux.',3,'Travaux publics','Bac+3','Champs-sur-Marne','BUT Génie Civil - Construction Durable'),(14,'Dessiner et calculer les ouvrages avant leur construction.',3,'Bureaux d\'études conception','Bac+3','Champs-sur-Marne','BUT Génie Civil - Construction Durable'),(15,'Faire des audits et trouver comment consommer moins d\'énergie.',3,'Optimisation énergétique pour le bâtiment et l\'industrie','Bac+3','Champs-sur-Marne','BUT Métiers de la Transition et de l\'Efficacité Énergétiques'),(16,'Suivre et piloter les consommations d\'énergie d\'un site.',3,'Management de l\'énergie pour le bâtiment et l\'industrie','Bac+3','Champs-sur-Marne','BUT Métiers de la Transition et de l\'Efficacité Énergétiques'),(17,'Faire fonctionner et entretenir les installations de chauffage, de froid et d\'électricité.',3,'Exploitation des installations énergétiques pour le bâtiment et l\'industrie','Bac+3','Champs-sur-Marne','BUT Métiers de la Transition et de l\'Efficacité Énergétiques');
/*!40000 ALTER TABLE `formation` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `inscription`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `inscription` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `date_inscription` datetime(6) NOT NULL,
  `ordre_visite` int(11) DEFAULT NULL,
  `present` bit(1) NOT NULL,
  `statut` enum('ANNULEE','CONFIRMEE','EN_ATTENTE') NOT NULL,
  `evenement_id` bigint(20) NOT NULL,
  `utilisateur_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK48h0j2cg0o504m8dn95l1iw1h` (`utilisateur_id`,`evenement_id`),
  KEY `FK1a3dd8pqia7dftu5br3abkgcw` (`evenement_id`),
  CONSTRAINT `FK1a3dd8pqia7dftu5br3abkgcw` FOREIGN KEY (`evenement_id`) REFERENCES `evenement` (`id`),
  CONSTRAINT `FK3waf1rws92iuwtlwrykuclgrk` FOREIGN KEY (`utilisateur_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `inscription` WRITE;
/*!40000 ALTER TABLE `inscription` DISABLE KEYS */;
/*!40000 ALTER TABLE `inscription` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `participation_quiz`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `participation_quiz` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `date_debut` datetime(6) NOT NULL,
  `date_soumission` datetime(6) DEFAULT NULL,
  `quiz_id` bigint(20) NOT NULL,
  `utilisateur_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK3ctdnidimpq13q69588ylkf01` (`utilisateur_id`,`quiz_id`),
  KEY `FKeaasmmllsc5oj8u2gwr68tahf` (`quiz_id`),
  CONSTRAINT `FKeaasmmllsc5oj8u2gwr68tahf` FOREIGN KEY (`quiz_id`) REFERENCES `quiz` (`id`),
  CONSTRAINT `FKko9rbid9wvdtm1xfbpp9tnk9d` FOREIGN KEY (`utilisateur_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `participation_quiz` WRITE;
/*!40000 ALTER TABLE `participation_quiz` DISABLE KEYS */;
/*!40000 ALTER TABLE `participation_quiz` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `participation_reponse`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `participation_reponse` (
  `participation_id` bigint(20) NOT NULL,
  `reponse_id` bigint(20) NOT NULL,
  KEY `FKbfv87oisrfm4rphqvvbqhf3w2` (`reponse_id`),
  KEY `FKmba4bj27jaet52r4h13fvk4ru` (`participation_id`),
  CONSTRAINT `FKbfv87oisrfm4rphqvvbqhf3w2` FOREIGN KEY (`reponse_id`) REFERENCES `reponse` (`id`),
  CONSTRAINT `FKmba4bj27jaet52r4h13fvk4ru` FOREIGN KEY (`participation_id`) REFERENCES `participation_quiz` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `participation_reponse` WRITE;
/*!40000 ALTER TABLE `participation_reponse` DISABLE KEYS */;
/*!40000 ALTER TABLE `participation_reponse` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `question`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `question` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `libelle` varchar(500) NOT NULL,
  `ordre` int(11) NOT NULL,
  `quiz_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKb0yh0c1qaxfwlcnwo9dms2txf` (`quiz_id`),
  CONSTRAINT `FKb0yh0c1qaxfwlcnwo9dms2txf` FOREIGN KEY (`quiz_id`) REFERENCES `quiz` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `question` WRITE;
/*!40000 ALTER TABLE `question` DISABLE KEYS */;
INSERT INTO `question` VALUES (1,'Comment avez-vous connu la JPO ?',1,1),(2,'Êtes-vous satisfait de l\'accueil ?',2,1),(3,'Les ateliers vous ont-ils aidé à mieux connaître la formation ?',3,1),(4,'Envisagez-vous de candidater au BUT MMI ?',4,1);
/*!40000 ALTER TABLE `question` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `quiz`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `quiz` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `description` varchar(1000) DEFAULT NULL,
  `titre` varchar(150) NOT NULL,
  `evenement_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKl1xqjoms0hlchpkrsmc8pce3y` (`evenement_id`),
  CONSTRAINT `FKl1xqjoms0hlchpkrsmc8pce3y` FOREIGN KEY (`evenement_id`) REFERENCES `evenement` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `quiz` WRITE;
/*!40000 ALTER TABLE `quiz` DISABLE KEYS */;
INSERT INTO `quiz` VALUES (1,'Aidez-nous à améliorer la prochaine journée portes ouvertes.','Questionnaire de retour sur la JPO',6);
/*!40000 ALTER TABLE `quiz` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `reponse`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `reponse` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `libelle` varchar(300) NOT NULL,
  `ordre` int(11) NOT NULL,
  `question_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKp0yq2hox7fyw8rpbhx9t514rt` (`question_id`),
  CONSTRAINT `FKp0yq2hox7fyw8rpbhx9t514rt` FOREIGN KEY (`question_id`) REFERENCES `question` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `reponse` WRITE;
/*!40000 ALTER TABLE `reponse` DISABLE KEYS */;
INSERT INTO `reponse` VALUES (1,'Réseaux sociaux',1,1),(2,'Site de l\'IUT',2,1),(3,'Lycée ou salon',3,1),(4,'Bouche à oreille',4,1),(5,'Très satisfait',1,2),(6,'Satisfait',2,2),(7,'Peu satisfait',3,2),(8,'Pas satisfait',4,2),(9,'Oui, beaucoup',1,3),(10,'Un peu',2,3),(11,'Pas vraiment',3,3),(12,'Oui',1,4),(13,'Peut-être',2,4),(14,'Non',3,4);
/*!40000 ALTER TABLE `reponse` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `ressource`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `ressource` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `titre` varchar(150) NOT NULL,
  `type` varchar(30) NOT NULL,
  `url` varchar(500) NOT NULL,
  `evenement_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKbdrhvjgt7rdntgcaqx792mc1l` (`evenement_id`),
  CONSTRAINT `FKbdrhvjgt7rdntgcaqx792mc1l` FOREIGN KEY (`evenement_id`) REFERENCES `evenement` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `ressource` WRITE;
/*!40000 ALTER TABLE `ressource` DISABLE KEYS */;
INSERT INTO `ressource` VALUES (1,'Site de l\'IUT Gustave Eiffel','lien','https://iut.univ-gustave-eiffel.fr/',NULL),(2,'Plateforme Parcoursup','lien','https://www.parcoursup.gouv.fr/',NULL),(3,'Calendrier Parcoursup','lien','https://www.parcoursup.gouv.fr/calendrier',7);
/*!40000 ALTER TABLE `ressource` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `sondage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `sondage` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `ouvert` bit(1) NOT NULL,
  `question` varchar(300) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `sondage` WRITE;
/*!40000 ALTER TABLE `sondage` DISABLE KEYS */;
/*!40000 ALTER TABLE `sondage` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `distance_km` double DEFAULT NULL,
  `email` varchar(150) NOT NULL,
  `nom` varchar(80) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `prenom` varchar(80) NOT NULL,
  `role` enum('ADMIN','VISITEUR') NOT NULL,
  `transport` varchar(50) DEFAULT NULL,
  `type_bac` varchar(50) DEFAULT NULL,
  `type_public` varchar(50) DEFAULT NULL,
  `username` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`),
  UNIQUE KEY `UKr43af9ap4edm43mmtq01oddj6` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,NULL,'jpo-mmi@exemple.fr','MMI','$2a$10$mP6.qD2TP5jegN38eQA46O3wx1MUic2CyoKyomgrd/L34coIISpnu','Responsable JPO','ADMIN',NULL,NULL,NULL,'admin');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

