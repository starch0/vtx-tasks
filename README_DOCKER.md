# Docker (VaultX PoC)

This repo contains:

- **web**: Vite + React frontend (port **5173**)
- **api**: Elixir Plug.Cowboy backend (port **4001**)

## Quick Start

```bash
docker compose up --build
```

Then open:

- Frontend: `http://localhost:5173`
- Gallery (drawer + status panel): `http://localhost:5173/gallery`
- Backend status: `http://localhost:4001/api/status`

## Notes

- The frontend reads the backend base URL from `VITE_POC_API_BASE_URL` (defaults to `http://localhost:4001`).
- CORS for the backend defaults to `http://localhost:5173` and can be overridden via `CORS_ALLOWED_ORIGINS`.
- You can override exposed ports via compose env vars:
  - `WEB_PORT` (default `5173`)
  - `API_PORT` (default `4001`)

Example (if port 5173 is already in use):

```bash
WEB_PORT=5174 docker compose up --build
```

## Useful Commands

- Rebuild images: `docker compose build --no-cache`
- Stop: `docker compose down`
- Remove volumes (clean deps/build caches): `docker compose down -v`
