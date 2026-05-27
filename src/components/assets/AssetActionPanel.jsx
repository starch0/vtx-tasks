import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';
import { useWeb3React } from '@web3-react/core';

export default function AssetActionPanel({ asset, onRequestAccess }) {
  const navigate = useNavigate();
  const { account, library } = useWeb3React();
  const connected = Boolean(account && library);

  const handleRequestAccess = () => {
    if (typeof onRequestAccess === 'function') {
      onRequestAccess(asset);
      return;
    }
    navigate('/contact');
  };

  return (
    <Box sx={{ p: 2.4, borderRadius: '22px', background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.07)' }}>
      <Typography sx={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold-2)', fontWeight: 800, mb: 1.5 }}>
        Investment Actions
      </Typography>

      {!connected && (
        <Box sx={{ mb: 2, p: 1.6, borderRadius: '16px', background: 'rgba(225,124,124,.08)', border: '1px solid rgba(225,124,124,.18)' }}>
          <Typography sx={{ fontSize: 13, color: 'var(--text)', fontWeight: 700 }}>
            Wallet connection required to participate.
          </Typography>
          <Typography sx={{ mt: 0.6, fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.65 }}>
            Connect your wallet to request access or enter the presale flow.
          </Typography>
        </Box>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.4}>
        <Button
          variant="outlined"
          fullWidth
          disabled={!connected}
          onClick={handleRequestAccess}
          sx={{
            borderRadius: '999px',
            borderColor: 'rgba(228,211,169,.18)',
            color: 'var(--text)',
            '&:hover': { borderColor: 'rgba(215,181,109,.34)', background: 'rgba(255,255,255,.03)' },
          }}
        >
          Request Access
        </Button>
        <Button variant="contained" fullWidth disabled={!connected} onClick={() => navigate('/presale')}>
          Go to Presale
        </Button>
      </Stack>
    </Box>
  );
}
