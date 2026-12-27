# n8n with TARA's email workflows baked in — used for hosted deployments
# (Render). Configure it entirely through environment variables; see README.md.
FROM docker.n8n.io/n8nio/n8n:2.50.20

COPY --chown=node:node lib /opt/tara/lib
COPY --chown=node:node workflows /opt/tara/workflows
COPY --chown=node:node docker /opt/tara/docker

ENV N8N_DIAGNOSTICS_ENABLED=false \
    N8N_PERSONALIZATION_ENABLED=false \
    N8N_PROXY_HOPS=1 \
    GENERIC_TIMEZONE=Asia/Kolkata \
    TZ=Asia/Kolkata

EXPOSE 5678
ENTRYPOINT ["tini", "--", "sh", "/opt/tara/docker/start.sh"]
