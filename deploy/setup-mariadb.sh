#!/usr/bin/env bash
set -euo pipefail

mariadb < /home/serverku/Documents/Projek-web/web_osis/deploy/schema.sql
mariadb -e "CREATE USER IF NOT EXISTS 'osis_app'@'127.0.0.1' IDENTIFIED BY 'SpensaOsisDB#2026'; CREATE USER IF NOT EXISTS 'osis_app'@'localhost' IDENTIFIED BY 'SpensaOsisDB#2026'; GRANT ALL PRIVILEGES ON web_osis.* TO 'osis_app'@'127.0.0.1'; GRANT ALL PRIVILEGES ON web_osis.* TO 'osis_app'@'localhost'; FLUSH PRIVILEGES;"
systemctl restart web-osis.service

echo "Database MariaDB web_osis siap dan web-osis sudah di-restart!"
mariadb -e "SHOW TABLES IN web_osis;"

