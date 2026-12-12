#!/usr/bin/env bash
set -euo pipefail

cp /home/serverku/Documents/Projek-web/web_osis/deploy/web-osis-reload.path /etc/systemd/system/web-osis-reload.path
cp /home/serverku/Documents/Projek-web/web_osis/deploy/web-osis-reload.service /etc/systemd/system/web-osis-reload.service
systemctl daemon-reload
systemctl enable --now web-osis-reload.path
systemctl restart web-osis.service

echo "Auto-restart aktif! Status web-osis:"
systemctl is-active web-osis.service
systemctl is-active web-osis-reload.path

