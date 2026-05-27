defmodule VaultxPocApi.Status do
  @moduledoc """
  Public status payload for the VaultX PoC API.

  The payload shape matches the frontend contract required by BE-12.
  """

  @service "vaultx-poc-api"
  @public_vault_address "0xBb569C738f56348B21a84D520f679fe41Fd01cc5"
  @version "1.0.0"

  @doc "Returns the `data` object for `/api/status`."
  @spec data() :: map()
  def data do
    %{
      service: @service,
      environment: environment(),
      publicVaultAddress: @public_vault_address,
      frontendReady: true,
      contractDeploymentReady: false,
      assetRegistryReady: false,
      lastUpdated: DateTime.utc_now() |> DateTime.to_iso8601(),
      uptimeSeconds: uptime_seconds(),
      version: @version
    }
  end

  @spec environment() :: String.t()
  def environment do
    # Prefer an explicit runtime env var (works in releases).
    case System.get_env("VAULTX_ENV") || System.get_env("MIX_ENV") do
      nil -> default_environment()
      "" -> default_environment()
      value -> normalize_environment(value)
    end
  end

  defp default_environment do
    # Mix may not be available in releases; fall back to development.
    if Code.ensure_loaded?(Mix) && function_exported?(Mix, :env, 0) do
      Mix.env() |> environment_name()
    else
      "development"
    end
  end

  defp normalize_environment(value) do
    value
    |> String.trim()
    |> String.downcase()
    |> case do
      "dev" -> "development"
      "development" -> "development"
      "prod" -> "production"
      "production" -> "production"
      "test" -> "test"
      other -> other
    end
  end

  @spec uptime_seconds() :: non_neg_integer()
  def uptime_seconds do
    start_native = :persistent_term.get({VaultxPocApi.Application, :boot_monotonic}, nil)

    if is_integer(start_native) do
      diff = System.monotonic_time() - start_native
      System.convert_time_unit(diff, :native, :second)
    else
      0
    end
  end

  @spec environment_name(atom()) :: String.t()
  def environment_name(:dev), do: "development"
  def environment_name(:prod), do: "production"
  def environment_name(:test), do: "test"
  def environment_name(other) when is_atom(other), do: Atom.to_string(other)
end
