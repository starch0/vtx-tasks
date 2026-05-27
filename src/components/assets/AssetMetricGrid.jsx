import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

const MetricCard = ({ label, value, extra }) => (
  <Box
    sx={{
      p: 2,
      borderRadius: '18px',
      background: 'rgba(255,255,255,.045)',
      border: '1px solid rgba(255,255,255,.08)',
    }}
  >
    <Typography sx={{ fontSize: 18, fontWeight: 900, color: 'var(--text)', letterSpacing: '-.02em', lineHeight: 1.15 }}>
      {value}
    </Typography>
    <Typography sx={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 9, color: 'var(--dim)', letterSpacing: '0.14em', textTransform: 'uppercase', mt: 0.6 }}>
      {label}
    </Typography>
    {extra}
  </Box>
);

export default function AssetMetricGrid({ asset }) {
  const funded = typeof asset?.funded === 'number' ? asset.funded : null;

  const metrics = [
    ['Asset ID', asset?.id || 'N/A'],
    ['Type', asset?.type || 'N/A'],
    ['Location', asset?.location || 'N/A'],
    ['Target APY', asset?.apy || 'N/A'],
    ['Occupancy', asset?.occupancy || 'N/A'],
    ['Minimum Participation', asset?.min || 'N/A'],
  ];

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
      {metrics.map(([label, value]) => (
        <MetricCard key={label} label={label} value={value} />
      ))}

      <MetricCard
        label="Funding Progress"
        value={funded == null ? 'N/A' : `${funded}%`}
        extra={
          funded == null ? null : (
            <Box sx={{ mt: 1.2 }}>
              <LinearProgress variant="determinate" value={Math.max(0, Math.min(100, funded))} />
              <Typography sx={{ mt: 0.8, fontSize: 12, color: 'var(--muted)' }}>
                {funded}% of allocation completed
              </Typography>
            </Box>
          )
        }
      />
    </Box>
  );
}
