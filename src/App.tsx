import { Box, Typography } from '@mui/material'

function App() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100svh',
        display: 'grid',
        placeItems: 'center',
        px: 2,
        py: 4,
        boxSizing: 'border-box',
        textAlign: 'center',
        color: '#fff7fa',
        background: 'radial-gradient(ellipse at bottom, #52263b, #211725 38%, #101019 72%)',
      }}
    >
      <Box>
        <Typography
          component="p"
          sx={{
            fontSize: 'clamp(2.75rem, 11vw, 7.25rem)',
            fontWeight: 900,
            letterSpacing: '-0.065em',
            lineHeight: 0.92,
            textTransform: 'uppercase',
          }}
        >
          <Box
            component="span"
            sx={{
              display: 'block',
              color: '#ff7d87',
              '@supports (background-clip: text)': {
                backgroundImage: 'linear-gradient(100deg, #f44ab9, #ff706c 58%, #ff9c60)',
                backgroundClip: 'text',
                color: 'transparent',
              },
              '@media (forced-colors: active)': { color: 'CanvasText' },
            }}
          >
            Sunset
          </Box>{' '}
          <Box
            component="span"
            sx={{
              display: 'block',
              mt: '0.9em',
              pl: '0.55em',
              fontSize: '0.23em',
              fontWeight: 600,
              letterSpacing: '0.55em',
            }}
          >
            Academy
          </Box>
        </Typography>
        <Typography component="h1" sx={{ mt: 4, fontSize: 'clamp(1.25rem, 4vw, 1.875rem)', fontWeight: 500 }}>
          Coming soon...
        </Typography>
      </Box>
    </Box>
  )
}

export default App
