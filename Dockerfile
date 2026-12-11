FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY services ./services
RUN useradd --uid 10001 --create-home portaluser
USER 10001:10001
ENV PORT=8080 PORTAL_ENV=production STORAGE_MODE=google PORTAL_PRIVATE_DIR=/tmp/hcl-portal
CMD ["sh", "-c", "uvicorn services.gateway.main:app --host 0.0.0.0 --port ${PORT}"]
