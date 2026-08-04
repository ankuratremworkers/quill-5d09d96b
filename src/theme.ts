import { createTheme, alpha } from '@mui/material/styles';

// Quill — clean, calm light theme. Off-white paper, soft indigo accent,
// generous spacing, Inter font. Notebook-ish, nothing flashy.
const PRIMARY = '#4F46E5'; // soft indigo
const PAPER = '#FFFFFF';
const BACKGROUND = '#FAFAF7'; // very warm off-white

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: PRIMARY,
      contrastText: '#ffffff'
    },
    background: {
      default: BACKGROUND,
      paper: PAPER
    },
    divider: 'rgba(15,23,42,0.08)',
    text: {
      primary: '#1F2733',
      secondary: '#64707D'
    },
    grey: {
      50: '#FAFAF7',
      100: '#F4F3EE',
      200: '#E9E7DF',
      300: '#D9D6CC',
      400: '#B7B3A6',
      500: '#8B8778',
      600: '#5F5C52',
      700: '#3A382F'
    }
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.02em' },
    h3: { fontWeight: 700, letterSpacing: '-0.01em' },
    h4: { fontSize: '1.375rem', fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontSize: '1.05rem', fontWeight: 600 },
    h6: { fontSize: '0.95rem', fontWeight: 600 },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
    button: { fontWeight: 600, textTransform: 'none' },
    body2: { fontSize: '0.875rem', lineHeight: 1.55 },
    caption: { letterSpacing: '0.01em' }
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: BACKGROUND }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' }
      }
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 10, paddingInline: 16 },
        containedPrimary: {
          boxShadow: `0 2px 8px ${alpha(PRIMARY, 0.25)}`,
          '&:hover': { boxShadow: `0 4px 12px ${alpha(PRIMARY, 0.35)}` }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: PRIMARY,
            borderWidth: 1.5
          }
        }
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          marginInline: 8,
          '&.Mui-selected': {
            backgroundColor: alpha(PRIMARY, 0.10),
            '&:hover': { backgroundColor: alpha(PRIMARY, 0.16) }
          }
        }
      }
    }
  }
});
