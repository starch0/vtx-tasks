defmodule VaultxPocApi.Application do
  # See https://hexdocs.pm/elixir/Application.html
  # for more information on OTP Applications
  @moduledoc false

  use Application

  @default_port 4001

  defp runtime_env do
    cond do
      Code.ensure_loaded?(Mix) && function_exported?(Mix, :env, 0) -> Mix.env()
      true -> :prod
    end
  end

  defp port do
    System.get_env("PORT")
    |> case do
      nil -> @default_port
      "" -> @default_port
      value ->
        case Integer.parse(value) do
          {port, _} -> port
          :error -> @default_port
        end
    end
  end

  @impl true
  def start(_type, _args) do
    # Use monotonic time for uptime calculations (not affected by clock drift).
    :persistent_term.put({__MODULE__, :boot_monotonic}, System.monotonic_time())

    # Avoid binding a real TCP port during `mix test`.
    # Note: if you run tests with `MIX_ENV=dev`/`prod`, the server will start.
    # Run `MIX_ENV=test mix test` (recommended) to keep tests port-free.
    children =
      if runtime_env() == :test do
        []
      else
        [
          {Plug.Cowboy,
           scheme: :http,
           plug: VaultxPocApi.Router,
           options: [ip: {0, 0, 0, 0}, port: port()]}
        ]
      end

    # See https://hexdocs.pm/elixir/Supervisor.html
    # for other strategies and supported options
    opts = [strategy: :one_for_one, name: VaultxPocApi.Supervisor]
    Supervisor.start_link(children, opts)
  end
end
