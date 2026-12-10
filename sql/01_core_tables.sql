-- Run once after importing lemon_core/sql/lemon_core.sql, before the first server start:
--   mysql -u root -p lemon < 01_core_tables.sql
--
-- These tables belong to third-party core resources that read them the moment
-- they start (before any lemon_ migration could create them).

-- qbx_vehicles ownership table. ox_inventory stores trunks and gloveboxes in the
-- last two columns; including them here avoids a "first boot" where trunks fail.
CREATE TABLE IF NOT EXISTS `player_vehicles` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `license` VARCHAR(50) DEFAULT NULL,
  `citizenid` VARCHAR(50) DEFAULT NULL,
  `vehicle` VARCHAR(50) DEFAULT NULL,
  `hash` VARCHAR(50) DEFAULT NULL,
  `mods` LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL,
  `plate` VARCHAR(15) NOT NULL,
  `fakeplate` VARCHAR(50) DEFAULT NULL,
  `garage` VARCHAR(50) DEFAULT NULL,
  `fuel` INT(11) DEFAULT 100,
  `engine` FLOAT DEFAULT 1000,
  `body` FLOAT DEFAULT 1000,
  `state` INT(11) DEFAULT 1,
  `depotprice` INT(11) NOT NULL DEFAULT 0,
  `drivingdistance` INT(50) DEFAULT NULL,
  `status` TEXT DEFAULT NULL,
  `glovebox` LONGTEXT DEFAULT NULL,
  `trunk` LONGTEXT DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `plate` (`plate`),
  KEY `citizenid` (`citizenid`),
  FOREIGN KEY (`citizenid`) REFERENCES `players` (`citizenid`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
