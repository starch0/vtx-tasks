defmodule VaultxPocApi.Router do
  @moduledoc "HTTP router for the VaultX PoC API."

  use Plug.Router

  plug Plug.Logger
  plug VaultxPocApi.CORS
  plug :match
  plug Plug.Parsers,
    parsers: [:json],
    json_decoder: Jason

  plug :dispatch

  get "/api/status" do
    payload = %{
      success: true,
      data: VaultxPocApi.Status.data()
    }

    conn
    |> put_resp_content_type("application/json")
    |> send_resp(200, Jason.encode!(payload))
  end

  match _ do
    conn
    |> put_resp_content_type("application/json")
    |> send_resp(404, Jason.encode!(%{success: false, error: "not_found"}))
  end
end
