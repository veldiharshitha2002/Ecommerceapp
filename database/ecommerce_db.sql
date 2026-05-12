-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: ecommerce123
-- ------------------------------------------------------
-- Server version	8.0.45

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
-- Table structure for table `cart`
--

DROP TABLE IF EXISTS `cart`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `product_id` bigint DEFAULT NULL,
  `quantity` int NOT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKpu4bcbluhsxagirmbdn7dilm5` (`product_id`),
  KEY `FKg5uhi8vpsuy0lgloxk2h4w5o6` (`user_id`),
  CONSTRAINT `FKg5uhi8vpsuy0lgloxk2h4w5o6` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKpu4bcbluhsxagirmbdn7dilm5` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=63 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart`
--

LOCK TABLES `cart` WRITE;
/*!40000 ALTER TABLE `cart` DISABLE KEYS */;
INSERT INTO `cart` VALUES (1,1,1,2),(2,1,1,1),(3,3,1,1),(4,4,1,1),(5,1,1,1),(6,NULL,1,NULL),(7,NULL,1,NULL),(8,NULL,1,NULL),(15,1,1,4),(16,4,1,4),(20,1,1,NULL),(21,3,1,NULL),(22,4,1,NULL),(23,5,1,NULL),(24,1,1,NULL),(25,1,1,NULL),(39,3,1,19),(40,1,1,19),(41,3,1,19),(44,4,1,16),(45,4,1,16),(46,1,1,20),(47,3,1,20),(48,3,2,21),(49,3,1,21),(50,1,1,16),(51,3,1,16),(57,3,1,24),(58,5,1,24),(59,4,2,24),(60,1,1,24),(61,1,1,25),(62,3,1,25);
/*!40000 ALTER TABLE `cart` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `status` varchar(255) DEFAULT NULL,
  `total_amount` double DEFAULT NULL,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK32ql8ubntj5uh44ph9659tiih` (`user_id`),
  CONSTRAINT `FK32ql8ubntj5uh44ph9659tiih` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,'ORDERED',50000,2),(2,'ORDERED',300,1),(3,'ORDERED',300,1),(4,'ORDERED',400,1),(9,'ORDERED',420200,16),(10,'ORDERED',420200,16),(11,'ACCEPTED',420200,16),(12,'REJECTED',150250,16),(13,'ACCEPTED',180000,16),(14,'ACCEPTED',210350,19),(15,'ACCEPTED',210350,19),(16,'ACCEPTED',210350,19),(17,'REJECTED',210350,19),(18,'ACCEPTED',210350,19),(19,'ACCEPTED',60000,19),(20,'ACCEPTED',60000,19),(21,'REJECTED',60900,19),(22,'ACCEPTED',150000,16),(23,'REJECTED',150000,16),(24,'REJECTED',150000,16),(25,'ACCEPTED',150000,16),(26,'ACCEPTED',300000,16),(27,'ACCEPTED',300200,16),(28,'ACCEPTED',210000,20),(29,'ACCEPTED',450000,21),(30,'ACCEPTED',210200,16),(31,'REJECTED',210000,24),(32,'ACCEPTED',210350,24),(33,'ACCEPTED',210000,25),(34,'ACCEPTED',210000,25);
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `category` varchar(255) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `price` double NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=49 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,'Electronics','Good product','1775384375103_laptop.jpg','Laptop',60000),(3,'electronics','iphone17','1775384390682_iphone.jpg','ihone',150000),(4,'toys','white teddy','1775119345065_teddy.jpg','teddy',100),(5,'electronics','realme charger','1775148031004_charger.jpg','charger',150),(6,'  home needs','good','1775639878191_laptopbag.jpg','laptop bag',500),(45,'xmsj','bnxvha','1775803590518_phonecase.jpg','iuhjhj',159),(48,'mnbnh','mhj','/uploads/1777897592387_bottle.jpeg','bottle',40);
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL,
  `otp` varchar(255) DEFAULT NULL,
  `otp_expiry` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'harshi@gmail.com','Harshitha','1234','ADMIN',NULL,NULL),(2,'user@gmail.com','User1','1234','USER',NULL,NULL),(3,'sweety@gmail.com','sweety','123','USER',NULL,NULL),(4,'ab','ab','a','USER',NULL,NULL),(5,'sweety123@gmail.com','sweety123','123','USER',NULL,NULL),(6,'sweety1234@gmail.com','sweety1234','123','USER',NULL,NULL),(9,'yashu@gmail.com','yashu','1234','USER',NULL,NULL),(10,'harshitha1@gmail.com','harshitha1','1234','USER',NULL,NULL),(11,'abc12356@gmail.com','abc1','$2a$10$orEva7rMfMrrJvd6Xe7KG.jXoQrIfFegPfaxkaT7miaUJH5wf.yaq','USER',NULL,NULL),(13,'harshithaveldi@gmail.com','harshithaveldi','$2a$10$WRMNNsn89xRTJk3lrbPPMOuUVMVDVKFdKpcZ1ctLmHeyMIwdUCnGK','ADMIN',NULL,NULL),(14,'xyz@gmail.com','xyz','$2a$10$P5PamniklNMeaZTxF4.8ce/XnYxGz/aBGO6rjbxOz30ybcnMbOUzm','ADMIN',NULL,NULL),(15,'pqr@gmail.com','pqr','$2a$10$2B8jRXpbxSY2WnyMqvq/k.sPUsRDmimADv9Tpomf.kr5ACXNPJhq.','ADMIN',NULL,NULL),(16,'abcde@gmail.com','abcde','$2a$10$23oy7oyYispEMw7ZjJoFmuGMN.eewUotgj0BGJF/T07SnldoubkZ.','USER','175767','2026-04-08 11:43:19.602307'),(17,'ab@gmail.com','ab','$2a$10$wttmzOuELVZRLU5R95QNNO1bvrtmT.CfIWkT3JJfyas14GH28KSB.','ADMIN',NULL,NULL),(18,'vysh@gmail.com','vysh','$2a$10$ReqxKz419F.451NucZJblecobhoQMKLcsA0a4.9mWY8woH0Ym4d6m','ADMIN',NULL,NULL),(19,'veldiharshitha309@gmail.com','harshithaveldi','$2a$10$Sk6rledimtnnELAaxgfb1e2.ZCQVXEAd7D1lkIe8r.Kjn/OOzIfuS','USER',NULL,NULL),(20,'manikanth.pusalwar@incresol.net','manikanta','$2a$10$Yg3V6UAcJtMVGJuKypLa4OBI5xPciGXUGmKke1/JTkj63K4qu9j0q','USER',NULL,NULL),(21,'mulevyshureddy@gmail.com','Mule Vyshnavi','$2a$10$V0PWf9XC2uk2Gz/VOsoz7.VELveeNvU4ez6UYG1Sm672.S16l3kV6','USER',NULL,NULL),(24,'mukkaralababu@gmail.com','mahesh','$2a$10$1YKLXrGDhpO4COxtP0xcR.LrJw/laxT2UlX8gD/6j3XZzgodRy7WS','USER',NULL,NULL),(25,'bd@gmail.com','bd','$2a$10$owVoS3YFx4C6xiadPknqJOl6wC5mMiiqwS6HN0SW20TOD6jYpN/C2','USER',NULL,NULL);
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

-- Dump completed on 2026-05-12 14:50:26
