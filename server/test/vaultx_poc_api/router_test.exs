defmodule VaultxPocApi.RouterTest do
  use ExUnit.Case, async: true
  import Plug.Test
  import Plug.Conn

  @opts VaultxPocApi.Router.init([])

  test "GET /api/status returns the public status contract" do
    conn =
      conn(:get, "/api/status")
      |> VaultxPocApi.Router.call(@opts)

    assert conn.status == 200

    [content_type | _] = get_resp_header(conn, "content-type")
    assert content_type =~ "application/json"

    body = Jason.decode!(conn.resp_body)
    assert body["success"] == true

    data = body["data"]

    assert Enum.sort(Map.keys(data)) ==
             Enum.sort([
               "service",
               "environment",
               "publicVaultAddress",
               "frontendReady",
               "contractDeploymentReady",
               "assetRegistryReady",
               "lastUpdated",
               "uptimeSeconds",
               "version"
             ])

    assert data["service"] == "vaultx-poc-api"
    assert data["environment"] in ["development", "test", "production"]
    assert data["publicVaultAddress"] == "0xBb569C738f56348B21a84D520f679fe41Fd01cc5"

    assert data["frontendReady"] == true
    assert data["contractDeploymentReady"] == false
    assert data["assetRegistryReady"] == false

    assert is_binary(data["lastUpdated"])
    assert {:ok, _dt, _offset} = DateTime.from_iso8601(data["lastUpdated"])

    assert is_integer(data["uptimeSeconds"])
    assert data["uptimeSeconds"] >= 0
    assert data["version"] == "1.0.0" 
      end

  test "OPTIONS /api/status returns CORS headers for the Vite dev origin" do
    conn =
      conn(:options, "/api/status")
      |> put_req_header("origin", "http://localhost:5173")
      |> VaultxPocApi.Router.call(@opts)

    assert conn.status == 204
    assert get_resp_header(conn, "access-control-allow-origin") == ["http://localhost:5173"]
    assert get_resp_header(conn, "vary") == ["origin"]
    assert get_resp_header(conn, "access-control-allow-methods") == ["GET,OPTIONS"]
  end

  test "CORS_ALLOWED_ORIGINS overrides the allowed origin list" do
    prev = System.get_env("CORS_ALLOWED_ORIGINS")

    on_exit(fn ->
      case prev do
        nil -> System.delete_env("CORS_ALLOWED_ORIGINS")
        value -> System.put_env("CORS_ALLOWED_ORIGINS", value)
      end
    end)

    System.put_env("CORS_ALLOWED_ORIGINS", "http://localhost:5174")

    conn =
      conn(:options, "/api/status")
      |> put_req_header("origin", "http://localhost:5174")
      |> VaultxPocApi.Router.call(@opts)

    assert conn.status == 204
    assert get_resp_header(conn, "access-control-allow-origin") == ["http://localhost:5174"]
  end
end
