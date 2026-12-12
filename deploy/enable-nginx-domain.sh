#!/usr/bin/env bash
set -euo pipefail

CONF_NAME="osis.smp1sampang.sch.id"
SRC="/home/serverku/Documents/Projek-web/web_osis/deploy/${CONF_NAME}.nginx.conf"

cp "$SRC" "/etc/nginx/sites-available/${CONF_NAME}"
ln -sf "/etc/nginx/sites-available/${CONF_NAME}" "/etc/nginx/sites-enabled/${CONF_NAME}"
nginx -t
systemctl reload nginx

echo "Nginx aktif untuk domain http://${CONF_NAME} -> 127.0.0.1:3015"

