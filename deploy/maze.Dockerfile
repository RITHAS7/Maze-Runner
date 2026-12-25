FROM node:24-bookworm-slim AS ui
WORKDIR /ui
COPY frontend/package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi
COPY frontend/ ./
RUN VITE_API_URL=/api npm run build

FROM python:3.12-slim
WORKDIR /project
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
# Use the repository requirements if present, otherwise the core dependencies.
RUN --mount=type=bind,source=.,target=/source \
    cd /source && \
    if [ -f requirements.txt ]; then pip install --no-cache-dir -r requirements.txt; \
    elif [ -f backend/requirements.txt ]; then pip install --no-cache-dir -r backend/requirements.txt; fi && \
    pip install --no-cache-dir fastapi uvicorn numpy
COPY backend/ ./backend/
COPY deploy/serve.py ./deploy/serve.py
COPY --from=ui /ui/dist/ ./frontend/dist/
USER 10001
CMD ["python", "deploy/serve.py"]
