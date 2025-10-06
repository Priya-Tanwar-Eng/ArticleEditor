// theme.js
import { createTheme } from '@mui/material/styles';

const theme = (darkMode = false) =>
  createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      background: {
        default: darkMode ? '#121212' : '#fafafa',
        paper: darkMode ? '#1e1e2e' : '#fff',
      },
      text: {
        primary: darkMode ? '#eee' : '#111',
        secondary: darkMode ? '#ccc' : '#555',
      },
      primary: {
        main: '#6366F1',
      },
    },
    typography: {
      fontFamily: 'Roboto, Arial, sans-serif',
      h5: {
        fontWeight: 600,
      },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            transition: 'all 0.3s ease-in-out',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
          },
        },
      },
    },
  });

export default theme;
