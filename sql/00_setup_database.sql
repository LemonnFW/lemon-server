-- Run once as root:  mysql -u root -p < 00_setup_database.sql
-- Then import lemon_core's schema (the players tables, from the Qbox fork):
--   mysql -u root -p lemon < "../resources/[core]/lemon_core/sql/lemon_core.sql"
--
-- lemon_ resources create their own tables automatically (lemon_migration in fxmanifest).
-- ox_inventory creates its own tables on first start.

CREATE DATABASE IF NOT EXISTS `lemon` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- A dedicated user is safer than root. Change the password, then put it in secrets.cfg.
CREATE USER IF NOT EXISTS 'lemon'@'localhost' IDENTIFIED BY 'CHANGE_ME';
GRANT ALL PRIVILEGES ON `lemon`.* TO 'lemon'@'localhost';
FLUSH PRIVILEGES;
