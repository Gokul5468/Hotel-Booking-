import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#3b82f6', // matches our --primary-color
    },
    secondary: {
      main: '#10b981', // matches our --success-color
    },
    background: {
      default: '#f8fafc', // matches our --bg-color
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
        containedPrimary: {
          boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.39)',
          '&:hover': {
            boxShadow: '0 6px 20px rgba(59, 130, 246, 0.23)',
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
          borderRadius: 16,
        }
      }
    }
  }
});

export default theme;
