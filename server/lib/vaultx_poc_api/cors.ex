defmodule VaultxPocApi.CORS do
  @moduledoc """
  Minimal CORS support for the VaultX React dev server.

  This PoC intentionally only allows the local Vite origin so the API can be
  called from `http://localhost:5173` during development.

  You can override allowed origins via the `CORS_ALLOWED_ORIGINS` environment
  variable (comma-separated). Example:

  `CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174`
  """

  import Plug.Conn

  @default_allowed_origins ["http://localhost:5173"]

  @allow_methods "GET,OPTIONS"
  @allow_headers "content-type,authorization"
  @max_age "86400"

  @behaviour Plug

  @impl Plug
  def init(opts), do: opts

  @impl Plug
  def call(conn, opts) do
    origin = conn |> get_req_header("origin") |> List.first()
    allowed_origins =
      Keyword.get(opts, :allowed_origins, nil) ||
        (allowed_origins_from_env() |> MapSet.new())

    conn =
      if origin && MapSet.member?(allowed_origins, origin) do
        conn
        |> put_resp_header("access-control-allow-origin", origin)
        |> put_resp_header("vary", "origin")
        |> put_resp_header("access-control-allow-credentials", "true")
        |> put_resp_header("access-control-allow-methods", @allow_methods)
        |> put_resp_header("access-control-allow-headers", @allow_headers)
        |> put_resp_header("access-control-max-age", @max_age)
      else
        conn
      end

    if conn.method == "OPTIONS" do
      conn
      |> send_resp(204, "")
      |> halt()
    else
      conn
    end
  end

  defp allowed_origins_from_env do
    System.get_env("CORS_ALLOWED_ORIGINS")
    |> case do
      nil -> @default_allowed_origins
      "" -> @default_allowed_origins
      value ->
        value
        |> String.split(",", trim: true)
        |> Enum.map(&String.trim/1)
        |> Enum.filter(&(&1 != ""))
        |> case do
          [] -> @default_allowed_origins
          origins -> origins
        end
    end
  end
end
