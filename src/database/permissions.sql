CREATE USER IF NOT EXISTS 'store_manager'@'localhost'
IDENTIFIED BY 'Store@123';

GRANT SELECT, INSERT, UPDATE
ON store_db.*
TO 'store_manager'@'localhost';

REVOKE UPDATE
ON store_db.*
FROM 'store_manager'@'localhost';

GRANT DELETE
ON store_db.Sales
TO 'store_manager'@'localhost';

FLUSH PRIVILEGES;