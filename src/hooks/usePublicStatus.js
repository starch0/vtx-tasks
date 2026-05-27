/**
 * usePublicStatus
 * Fetches the BE-12 Public Status API payload from the local Elixir server.
 */

import { useCallback, useEffect, useState } from 'react';

function joinUrl(base, path) {
  if (!base) return path;
  return `${String(base).replace(/\/$/, '')}${path}`;
}

export default function usePublicStatus({ auto = true } = {}) {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(Boolean(auto));
  const [error, setError] = useState(null);

  const fetchStatus = useCallback(async () => {
    const base = import.meta.env.VITE_POC_API_BASE_URL || 'http://localhost:4001';
    const url = joinUrl(base, '/api/status');

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(url, { headers: { accept: 'application/json' } });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.error || `HTTP ${res.status}`);
      if (!json?.success) throw new Error(json?.error || 'Status API returned success=false');
      setStatus(json.data);
      return json.data;
    } catch (e) {
      setStatus(null);
      setError(e?.message || 'Unable to reach status API');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!auto) return;
    fetchStatus();
  }, [auto, fetchStatus]);

  return { status, loading, error, fetchStatus };
}
