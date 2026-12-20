import { Box, Typography } from '@mui/material'
import sunsetLogo from './assets/sunset-outlined.svg'

function App() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100svh',
        display: 'grid',
        placeItems: 'center',
        px: '1rem',
        py: '2rem',
        boxSizing: 'border-box',
        textAlign: 'center',
        color: '#fff7fa',
        background: 'radial-gradient(ellipse at bottom, #52263b, #211725 38%, #101019 72%)',
      }}
    >
      <Box>
        <Box
          component="img"
          src={sunsetLogo}
          alt="Sunset Academy"
          width={1049}
          height={810}
          sx={{ display: 'block', width: 'min(23rem, 76vw, 68svh)', height: 'auto', mx: 'auto' }}
        />
        <Typography component="h1" sx={{ mt: 4, fontSize: 'clamp(1.25rem, 4vw, 1.875rem)', fontWeight: 500, lineHeight: 1.5 }}>
          Coming shortly...
        </Typography>
      </Box>
    </Box>
  )
}

export default App
