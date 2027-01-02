
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'light',

        primary: {
            main: '#7651B5',
            light: '#F0EAF9',
            dark: '#59398F',
            contrastText: '#FFFFFF'
        },

        secondary: {
            main: '#A58ACF',
            light: '#EDE5FA',
            dark: '#8060B0'
        },

        background: {
            default: '#F7F5FC',
            paper: '#FFFFFF'
        },

        text: {
            primary: '#29213A',
            secondary: '#777080'
        },

        success: {
            main: '#2E9D72',
            light: '#E6F5EE'
        },

        warning: {
            main: '#E6A23C',
            light: '#FFF5E5'
        },

        error: {
            main: '#D95365',
            light: '#FCE8EB'
        },

        divider: '#EEEAF4'
    },

    typography: {
        fontFamily: '"Inter", "Segoe UI", Roboto, Arial, sans-serif',

        h1: {
            fontWeight: 800
        },

        h2: {
            fontWeight: 750
        },

        h3: {
            fontWeight: 750
        },

        h4: {
            fontWeight: 750
        },

        h5: {
            fontWeight: 700
        },

        h6: {
            fontWeight: 700
        },

        button: {
            textTransform: 'none',
            fontWeight: 600
        }
    },

    shape: {
        borderRadius: 12
    },

    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundColor: '#F7F5FC'
                }
            }
        },

        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none'
                }
            }
        },

        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    padding: '9px 18px',
                    boxShadow: 'none'
                },

                containedPrimary: {
                    '&:hover': {
                        backgroundColor: '#59398F',
                        boxShadow: 'none'
                    }
                }
            }
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: '0 4px 20px rgba(41, 33, 58, 0.04)'
                }
            }
        }
    }
});

export default theme;
