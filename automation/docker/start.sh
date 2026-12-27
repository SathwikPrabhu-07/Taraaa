#!/bin/sh
# Entry point of the TARA n8n image: configure from the host's env, provision
# the email workflows, then hand over to n8n.
set -e

# Render (and most PaaS hosts) tell the app which port to listen on.
export N8N_PORT="${PORT:-${N8N_PORT:-5678}}"
if [ -n "$RENDER_EXTERNAL_URL" ] && [ -z "$N8N_WEBHOOK_URL" ]; then
  export N8N_WEBHOOK_URL="$RENDER_EXTERNAL_URL/"
fi

node /opt/tara/docker/provision.mjs

exec n8n start
