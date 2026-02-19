import { createTheme } from '@mui/material/styles';

// Minimal dark theme — clean, flat, muted
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#7C83FD',       // Soft indigo
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#96BAFF',       // Soft blue
      contrastText: '#ffffff',
    },
    background: {
      default: '#111215',    // Near-black
      paper: '#1A1B1F',      // Slightly lighter surface
    },
    text: {
      primary: '#E8E8E8',
      secondary: '#8A8A8A',
    },
    divider: 'rgba(255,255,255,0.08)',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-1px' },
    h2: { fontWeight: 700, letterSpacing: '-0.5px' },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 600, letterSpacing: '0.03em' },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        body {
          background: #111215;
        }
      `,
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.875rem',
          padding: '8px 20px',
          transition: 'all 0.2s ease',
          '&:hover': {
            opacity: 0.88,
            transform: 'translateY(-1px)',
          },
        },
        containedPrimary: {
          background: '#7C83FD',
          '&:hover': { background: '#6970E8' },
        },
        outlinedSecondary: {
          borderColor: 'rgba(150,186,255,0.35)',
          '&:hover': { borderColor: '#96BAFF', background: 'rgba(150,186,255,0.06)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: '#1A1B1F',
          borderRadius: 14,
          border: '1px solid rgba(255,255,255,0.07)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: '#1A1B1F',
          border: '1px solid rgba(255,255,255,0.07)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(17, 18, 21, 0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          boxShadow: 'none',
        },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '& fieldset': { borderColor: 'rgba(255,255,255,0.12)' },
            '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.25)' },
            '&.Mui-focused fieldset': { borderColor: '#7C83FD', borderWidth: 1.5 },
          },
          '& .MuiInputLabel-root': {
            color: '#8A8A8A',
            '&.Mui-focused': { color: '#7C83FD' },
          },
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            background: '#111215',
            color: '#8A8A8A',
            fontWeight: 600,
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          },
        },
      },
    },
    MuiTableBody: {
      styleOverrides: {
        root: {
          '& .MuiTableRow-root:hover': {
            background: 'rgba(124,131,253,0.05)',
          },
          '& .MuiTableCell-body': {
            borderBottom: '1px solid rgba(255,255,255,0.05)',
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: 'rgba(255,255,255,0.07)' },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: { fontWeight: 700 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 6 },
      },
    },
  },
});

export default theme;
