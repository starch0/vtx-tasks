import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import CloseRounded from '@mui/icons-material/CloseRounded';

import AssetMetricGrid from './AssetMetricGrid';
import AssetRiskSummary from './AssetRiskSummary';
import AssetActionPanel from './AssetActionPanel';

export default function AssetDetailDrawer({ open, onClose, asset }) {
  const title = asset?.name || 'Asset details';

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      variant="temporary"
      ModalProps={{ keepMounted: true }}
      sx={{
        zIndex: 11000,
        '& .MuiDrawer-paper': {
          width: { xs: '100%', sm: 440, md: 500 },
          background: 'linear-gradient(180deg, rgba(8,19,17,.98), rgba(10,24,21,.98))',
          borderLeft: '1px solid rgba(215,181,109,.14)',
          boxShadow: '-18px 0 80px rgba(0,0,0,.7)',
        },
      }}
      BackdropProps={{ style: { backgroundColor: 'rgba(4,10,9,.76)', backdropFilter: 'none' } }}
    >
      <Box sx={{ position: 'relative', height: 220, overflow: 'hidden' }}>
        {asset?.img && (
          <Box component="img" src={asset.img} alt={title} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,19,17,.80), rgba(8,19,17,.12) 60%, rgba(8,19,17,.14))' }} />
        <Box sx={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle,rgba(215,181,109,.10) 0%,transparent 70%)', pointerEvents: 'none' }} />

        <Stack direction="row" spacing={1} sx={{ position: 'absolute', top: 16, left: 16, right: 16, alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Stack spacing={1} direction="row" useFlexGap flexWrap="wrap">
            {asset?.type && (
              <Chip label={asset.type} sx={{ height: 28, color: 'var(--gold-2)', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)' }} />
            )}
            {asset?.status && (
              <Chip label={asset.status} sx={{ height: 28, color: '#0a1411', background: 'linear-gradient(135deg, var(--gold-2), var(--gold))' }} />
            )}
          </Stack>

          <IconButton
            onClick={onClose}
            aria-label="Close asset details"
            sx={{
              width: 38,
              height: 38,
              color: 'var(--muted)',
              background: 'rgba(255,255,255,.05)',
              border: '1px solid rgba(255,255,255,.08)',
              '&:hover': { background: 'rgba(255,255,255,.08)', borderColor: 'rgba(215,181,109,.26)' },
            }}
          >
            <CloseRounded fontSize="small" />
          </IconButton>
        </Stack>

        <Box sx={{ position: 'absolute', left: 18, bottom: 18, right: 18 }}>
          <Typography sx={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px', color: 'var(--gold-2)', letterSpacing: '0.16em', textTransform: 'uppercase', mb: 1 }}>
            {asset?.id || 'VaultX Asset'}
          </Typography>
          <Typography sx={{ fontFamily: 'Manrope, sans-serif', fontSize: 28, fontWeight: 900, color: 'var(--text)', lineHeight: 1.05, letterSpacing: '-.04em' }}>
            {title}
          </Typography>
          {asset?.location && (
            <Typography sx={{ fontSize: 14, color: 'var(--muted)', mt: 1 }}>
              {asset.location}
            </Typography>
          )}
        </Box>
      </Box>

      <Box sx={{ p: { xs: 2.6, sm: 3 }, pb: 3.4 }}>
        <Typography sx={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold-2)', fontWeight: 800, mb: 1.6 }}>
          Asset metrics
        </Typography>
        <AssetMetricGrid asset={asset} />

        <Divider sx={{ my: 2.8, borderColor: 'rgba(255,255,255,.08)' }} />

        <AssetRiskSummary asset={asset} />

        <Divider sx={{ my: 2.8, borderColor: 'rgba(255,255,255,.08)' }} />

        <AssetActionPanel asset={asset} />
      </Box>
    </Drawer>
  );
}
