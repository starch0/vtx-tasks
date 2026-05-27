# syntax=docker/dockerfile:1

# VaultX frontend (Vite + React) - dev image
FROM node:20-bookworm-slim AS dev

WORKDIR /app

# Install deps first (better layer caching)
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the app
COPY . ./

EXPOSE 5173

# Vite dev server
CMD ["npm", "run", "dev"]
