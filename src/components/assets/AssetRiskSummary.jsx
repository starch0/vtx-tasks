import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

function riskTone(level) {
  const v = String(level || '').toLowerCase();
  if (v.includes('low')) return { fg: 'var(--green-2)', bg: 'rgba(112,181,139,.10)', border: 'rgba(112,181,139,.24)' };
  if (v.includes('high')) return { fg: 'var(--red)', bg: 'rgba(225,124,124,.10)', border: 'rgba(225,124,124,.22)' };
  return { fg: 'var(--gold-2)', bg: 'rgba(215,181,109,.10)', border: 'rgba(215,181,109,.22)' };
}

export default function AssetRiskSummary({ asset }) {
  const riskLevel = asset?.riskLevel || 'Moderate';
  const memo =
    asset?.memo ||
    'This offering is presented as a PoC asset profile for investor UX validation. Terms, performance metrics, and allocations are illustrative until backed by an on-chain registry and underwriting artifacts.';

  const tone = riskTone(riskLevel);

  return (
    <Box sx={{ p: 2.4, borderRadius: '22px', background: '#10211d', border: '1px solid rgba(228,211,169,.14)' }}>
      <Typography sx={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold-2)', fontWeight: 800, mb: 1.4 }}>
        Risk Summary
      </Typography>

      <Chip
        label={`Risk level: ${riskLevel}`}
        size="small"
        sx={{
          height: 28,
          color: tone.fg,
          background: tone.bg,
          border: `1px solid ${tone.border}`,
          mb: 1.8,
          '& .MuiChip-label': { px: 1.2, fontFamily: 'IBM Plex Mono, monospace', fontSize: 10, letterSpacing: '0.08em' },
        }}
      />

      <Typography sx={{ color: 'var(--muted)', fontSize: 13.5, lineHeight: 1.75, mb: 2 }}>
        {memo}
      </Typography>

      <Box sx={{ p: 1.8, borderRadius: '16px', background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.06)' }}>
        <Typography sx={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--dim)', mb: 1 }}>
          RWA disclosures
        </Typography>
        <Typography sx={{ color: 'var(--muted)', fontSize: 12.5, lineHeight: 1.8 }}>
          Tokenized real-world assets may be illiquid and subject to regulatory, counterparty, market, and operational risks. Past performance is not indicative of future results. Participation may require KYC/AML and jurisdiction eligibility checks.
        </Typography>
      </Box>
    </Box>
  );
}
