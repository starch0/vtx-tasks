import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';

import usePublicStatus from 'hooks/usePublicStatus';

function formatUptime(seconds) {
  const s = Number(seconds || 0);
  if (!Number.isFinite(s) || s < 0) return '0s';
  if (s < 60) return `${Math.floor(s)}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  return `${h}h`;
}

export default function PublicStatusPanel({ sx }) {
  const { status, loading, error, fetchStatus } = usePublicStatus({ auto: true });

  const online = Boolean(status && !error);
  const title = online ? 'PoC API online' : error ? 'PoC API unreachable' : 'PoC API status';

  return (
    <Box className="vx-card" sx={{ p: 2.2, boxShadow: 'none', ...sx }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.6} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }}>
        <Box>
          <Typography sx={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--dim)', mb: 0.8 }}>
            Backend status (BE-12)
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <Typography sx={{ fontSize: 14, color: 'var(--text)', fontWeight: 800 }}>
              {title}
            </Typography>
            <Chip
              size="small"
              label={loading ? 'Checking...' : online ? '200 OK' : 'Offline'}
              sx={{
                height: 26,
                color: loading ? 'var(--muted)' : online ? 'var(--green-2)' : 'var(--red)',
                background: loading ? 'rgba(255,255,255,.06)' : online ? 'rgba(112,181,139,.10)' : 'rgba(225,124,124,.10)',
                border: `1px solid ${loading ? 'rgba(255,255,255,.10)' : online ? 'rgba(112,181,139,.22)' : 'rgba(225,124,124,.22)'}`,
                '& .MuiChip-label': { px: 1.1, fontFamily: 'IBM Plex Mono, monospace', fontSize: 9, letterSpacing: '0.1em' },
              }}
            />
          </Stack>

          {error && (
            <Typography sx={{ mt: 1, fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
              {error} (expected if the Elixir server is not running on `VITE_POC_API_BASE_URL`)
            </Typography>
          )}

          {status && (
            <Typography sx={{ mt: 1, fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>
              Service: <span className="mono">{status.service}</span> · Env: <span className="mono">{status.environment}</span> · Version: <span className="mono">{status.version}</span> · Uptime: <span className="mono">{formatUptime(status.uptimeSeconds)}</span>
            </Typography>
          )}
        </Box>

        <Stack direction="row" spacing={1.2}>
          <Button
            variant="outlined"
            onClick={fetchStatus}
            sx={{
              borderRadius: '999px',
              borderColor: 'rgba(228,211,169,.16)',
              color: 'var(--text)',
              textTransform: 'none',
              '&:hover': { borderColor: 'rgba(215,181,109,.34)', background: 'rgba(255,255,255,.03)' },
            }}
          >
            Refresh
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
