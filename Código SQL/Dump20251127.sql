CREATE DATABASE  IF NOT EXISTS `db_saber_e_cia_a` /*!40100 DEFAULT CHARACTER SET latin1 COLLATE latin1_swedish_ci */;
USE `db_saber_e_cia_a`;
-- MySQL dump 10.13  Distrib 8.0.40, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: db_saber_e_cia_a
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `tbl_autor`
--

DROP TABLE IF EXISTS `tbl_autor`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_autor` (
  `id_autor` int(11) NOT NULL AUTO_INCREMENT,
  `nome_autor` varchar(200) NOT NULL,
  `nacionalidade` varchar(200) NOT NULL,
  PRIMARY KEY (`id_autor`)
) ENGINE=InnoDB AUTO_INCREMENT=330 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_autor`
--

LOCK TABLES `tbl_autor` WRITE;
/*!40000 ALTER TABLE `tbl_autor` DISABLE KEYS */;
INSERT INTO `tbl_autor` VALUES (123,'Celso','Brasileiro'),(321,'Marlon','Americano'),(322,'Clarice Lispector','Brasileira'),(323,'George Orwell','Britânico'),(324,'Isaac Asimov','Russo-Americano'),(325,'Frank Herbert','Americano'),(326,'Clarice Lispector','Brasileira'),(327,'George Orwell','Britânico'),(328,'Isaac Asimov','Russo-Americano'),(329,'Frank Herbert','Americano');
/*!40000 ALTER TABLE `tbl_autor` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_autor_livro`
--

DROP TABLE IF EXISTS `tbl_autor_livro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_autor_livro` (
  `isbn` varchar(20) NOT NULL,
  `id_autor` int(11) NOT NULL,
  KEY `fk_isbn_tbl_autor_livro` (`isbn`),
  KEY `fk_id_autor_tbl_autor_livro` (`id_autor`),
  CONSTRAINT `fk_id_autor_tbl_autor_livro` FOREIGN KEY (`id_autor`) REFERENCES `tbl_autor` (`id_autor`),
  CONSTRAINT `fk_isbn_tbl_autor_livro` FOREIGN KEY (`isbn`) REFERENCES `tbl_livro` (`isbn`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_autor_livro`
--

LOCK TABLES `tbl_autor_livro` WRITE;
/*!40000 ALTER TABLE `tbl_autor_livro` DISABLE KEYS */;
INSERT INTO `tbl_autor_livro` VALUES ('123789',123);
/*!40000 ALTER TABLE `tbl_autor_livro` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tbl_livro`
--

DROP TABLE IF EXISTS `tbl_livro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbl_livro` (
  `isbn` varchar(20) NOT NULL,
  `titulo_livro` varchar(200) NOT NULL,
  `ano_publicacao` year(4) NOT NULL,
  `editora` varchar(200) NOT NULL,
  PRIMARY KEY (`isbn`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbl_livro`
--

LOCK TABLES `tbl_livro` WRITE;
/*!40000 ALTER TABLE `tbl_livro` DISABLE KEYS */;
INSERT INTO `tbl_livro` VALUES ('123782','Java - Como programar 2.',2010,'Marsh'),('123789','Java - Como programar.',2000,'Marsh'),('978-0-00-711711-0','1984',1949,'Penguin Books'),('978-85-325-1997-9','Eu, Robô',1950,'Aleph'),('978-85-325-2306-8','A Revolução dos Bichos',1945,'Companhia das Letras'),('978-85-325-3078-0','Harry Potter e a Pedra Filosofal',1997,'Rocco'),('978-85-7126-061-3','Dom Casmurro',2019,'Editora Clássica'),('999-12345-999','Um caso perdido',2020,'Rocco');
/*!40000 ALTER TABLE `tbl_livro` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-27  7:18:56
