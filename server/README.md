# VaultX PoC API (BE-12)

Lightweight Elixir backend for the VaultX RWA PoC.

## Run

1. `cd server`
1. `mix deps.get`
1. `mix run --no-halt`

The HTTP server defaults to port `4001`.

To override the port: `PORT=4010 mix run --no-halt`

## Endpoints

`GET /api/status`

Returns a public JSON status payload for the frontend PoC. CORS is enabled for
`http://localhost:5173`.
