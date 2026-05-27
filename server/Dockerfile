# syntax=docker/dockerfile:1

# VaultX PoC API (Plug.Cowboy + Jason)
FROM elixir:1.19.5-otp-28-slim AS dev

WORKDIR /app

# Default to prod for runtime, but allow overriding (e.g. `MIX_ENV=test mix test`).
ENV MIX_ENV=prod

# System deps for Hex/Rebar and building dependencies
RUN apt-get update \
  && apt-get install -y --no-install-recommends build-essential git ca-certificates \
  && rm -rf /var/lib/apt/lists/*

RUN mix local.hex --force && mix local.rebar --force

# Cache deps
COPY mix.exs mix.lock ./
RUN mix deps.get --only prod && mix deps.compile

# Copy application code
COPY lib ./lib
COPY .formatter.exs ./

RUN mix compile

EXPOSE 4001

# Default port is 4001 in app code; PORT env var can override.
CMD ["mix", "run", "--no-halt"]
