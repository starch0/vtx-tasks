import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import { galleryImages } from 'assets/remoteImages';
import AssetDetailDrawer from 'components/assets/AssetDetailDrawer';
import PublicStatusPanel from 'components/status/PublicStatusPanel';

const DATA = [
  { id:'VX-101', name:'Brickell Residence Fund', location:'Miami, Florida', type:'Residential', min:'$500', apy:'8.4%', occupancy:'94%', funded:76, img:galleryImages[0], status:'Open', riskLevel:'Moderate', memo:'Prime coastal residential exposure with diversified unit mix. Underwriting focuses on rent-roll stability, insurance coverage, and sponsor execution risk.' },
  { id:'VX-205', name:'Downtown Office Core', location:'Chicago, Illinois', type:'Commercial', min:'$1,000', apy:'9.1%', occupancy:'87%', funded:63, img:galleryImages[1], status:'Open', riskLevel:'High', memo:'Office assets carry higher leasing and macro sensitivity. Participation is gated behind KYC and suitability checks in the full platform.' },
  { id:'VX-317', name:'Golden Gate Apartments', location:'San Francisco, California', type:'Multifamily', min:'$750', apy:'7.8%', occupancy:'92%', funded:82, img:galleryImages[2], status:'Allocation', riskLevel:'Moderate', memo:'Stabilized multifamily with target income profile. Key risks include regulatory changes, cap-rate expansion, and local demand volatility.' },
  { id:'VX-412', name:'Austin Growth Portfolio', location:'Austin, Texas', type:'Mixed-use', min:'$500', apy:'8.7%', occupancy:'90%', funded:69, img:galleryImages[3], status:'Open', riskLevel:'Moderate', memo:'Mixed-use portfolio designed for balanced income and growth. Operational complexity is higher due to multi-tenant and multi-use components.' },
  { id:'VX-518', name:'Distribution Hub I', location:'Dallas, Texas', type:'Logistics', min:'$1,250', apy:'9.6%', occupancy:'96%', funded:58, img:galleryImages[4], status:'Open', riskLevel:'Low', memo:'Logistics exposure with strong tenant demand signals. Risks primarily relate to tenant concentration and market rent repricing.' },
  { id:'VX-624', name:'Manhattan Income Tower', location:'New York, New York', type:'Office', min:'$2,000', apy:'8.2%', occupancy:'84%', funded:88, img:galleryImages[5], status:'Priority', riskLevel:'High', memo:'Institutional-grade location with elevated refinancing and leasing considerations. This profile is illustrative until on-chain registry and legal docs are available.' },
];

const FILTERS = ['All', 'Residential', 'Commercial', 'Multifamily', 'Mixed-use', 'Logistics', 'Office'];

export default function GalleryItems() {
  const [filter, setFilter] = useState('All');
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const items = useMemo(() => filter === 'All' ? DATA : DATA.filter(item => item.type === filter), [filter]);

  const openDrawer = (asset) => {
    setSelectedAsset(asset);
    setIsDrawerOpen(true);
  };

  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <Box>
      <Stack direction={{ xs:'column', md:'row' }} spacing={2} sx={{ justifyContent:'space-between', alignItems:{ xs:'flex-start', md:'center' }, mb:4 }}>
        <Box>
          <Typography sx={{ fontFamily:'Manrope, sans-serif', fontSize:{ xs:'28px', md:'38px' }, fontWeight:800, color:'var(--text)', letterSpacing:'-.05em', lineHeight:1.02 }}>
            Featured tokenized property drops
          </Typography>
          <Typography sx={{ fontFamily:'Manrope, sans-serif', fontSize:'14px', color:'var(--muted)', mt:1.3, lineHeight:1.8, maxWidth:560 }}>
            The gallery now uses more credible real-estate imagery and a clearer information hierarchy instead of test-looking placeholders.
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.2} flexWrap="wrap" useFlexGap>
          {FILTERS.map((f) => (
            <Chip
              key={f}
              label={f}
              onClick={() => setFilter(f)}
              sx={{
                height: 36,
                color: filter === f ? '#081311' : 'var(--text)',
                background: filter === f ? 'linear-gradient(135deg, var(--gold-2), var(--gold))' : 'rgba(255,255,255,.05)',
                border: `1px solid ${filter === f ? 'rgba(215,181,109,.34)' : 'rgba(255,255,255,.08)'}`,
              }}
            />
          ))}
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <PublicStatusPanel />
        </Grid>
        {items.map((item) => (
          <Grid item xs={12} md={6} xl={4} key={item.id}>
            <Box
              className="vx-card-strong card-lift"
              role="button"
              tabIndex={0}
              onClick={() => openDrawer(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openDrawer(item);
                }
              }}
              sx={{
                overflow: 'hidden',
                height: '100%',
                cursor: 'pointer',
                outline: 'none',
                '&:focus-visible': { boxShadow: '0 0 0 3px rgba(215,181,109,.22)' },
              }}
            >
              <Box sx={{ position:'relative', height:260 }}>
                <Box component="img" src={item.img} alt={item.name} sx={{ width:'100%', height:'100%', objectFit:'cover' }} />
                <Box sx={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(8,19,17,.58), rgba(8,19,17,.06) 55%, rgba(8,19,17,.12))' }} />
                <Stack direction="row" spacing={1} sx={{ position:'absolute', top:16, left:16, right:16, justifyContent:'space-between' }}>
                  <Chip label={item.type} sx={{ height:28, color:'var(--gold-2)', background:'rgba(255,255,255,.08)', border:'1px solid rgba(255,255,255,.12)' }} />
                  <Chip label={item.status} sx={{ height:28, color:'#0a1411', background:'linear-gradient(135deg, var(--gold-2), var(--gold))' }} />
                </Stack>
                <Box sx={{ position:'absolute', left:18, bottom:18, right:18 }}>
                  <Typography sx={{ fontFamily:'IBM Plex Mono, monospace', fontSize:'10px', color:'var(--gold-2)', letterSpacing:'0.16em', textTransform:'uppercase', mb:1 }}>{item.id}</Typography>
                  <Typography sx={{ fontFamily:'Manrope, sans-serif', fontSize:'26px', fontWeight:800, color:'var(--text)', lineHeight:1.05, letterSpacing:'-.04em' }}>{item.name}</Typography>
                  <Typography sx={{ fontSize:'14px', color:'var(--muted)', mt:1 }}>{item.location}</Typography>
                </Box>
              </Box>

              <Box sx={{ p:3 }}>
                <Grid container spacing={1.2} sx={{ mb:2.2 }}>
                  {[
                    ['Minimum', item.min],
                    ['Target APY', item.apy],
                    ['Funding', `${item.funded}%`],
                  ].map(([k, v]) => (
                    <Grid item xs={4} key={k}>
                      <Box sx={{ p:1.6, borderRadius:'14px', background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.08)' }}>
                        <Typography sx={{ fontSize:'16px', fontWeight:800, color:'var(--text)' }}>{v}</Typography>
                        <Typography sx={{ fontFamily:'IBM Plex Mono, monospace', fontSize:'8px', color:'var(--dim)', letterSpacing:'0.12em', textTransform:'uppercase', mt:0.5 }}>{k}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Typography sx={{ fontFamily:'IBM Plex Mono, monospace', fontSize:'9px', color:'var(--dim)', letterSpacing:'0.12em', textTransform:'uppercase', mb:1 }}>Funding progress</Typography>
                <LinearProgress variant="determinate" value={item.funded} />
                <Typography sx={{ mt:1, fontSize:'13px', color:'var(--muted)' }}>{item.funded}% of allocation completed</Typography>

                <Stack direction="row" spacing={1.5} sx={{ mt:3 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={(e) => {
                      e.stopPropagation();
                      openDrawer(item);
                    }}
                  >
                    View Asset
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    onClick={(e) => e.stopPropagation()}
                    sx={{ borderRadius:'999px', borderColor:'rgba(228,211,169,.18)', color:'var(--text)', textTransform:'none', '&:hover':{ borderColor:'rgba(215,181,109,.34)', background:'rgba(255,255,255,.03)' } }}
                  >
                    Tokenize
                  </Button>
                </Stack>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>

      <AssetDetailDrawer open={isDrawerOpen} onClose={closeDrawer} asset={selectedAsset} />
    </Box>
  );
}
