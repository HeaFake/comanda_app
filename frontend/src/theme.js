import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#ff3d8f', light: '#ff80b3', dark: '#c62874' },
        secondary: { main: '#ffbfdc', light: '#ffe4ef', dark: '#d884a4' },
        success: { main: '#4caf50' },
        error: { main: '#e91e63', light: '#ffdde6' },
        text: { primary: '#5d4157', secondary: '#8c627f' },
        background: { default: '#fff1f8', paper: '#ffffff' },
    },
    typography: {
        fontFamily: '"Inter", "Poppins", "Helvetica Neue", Helvetica, Arial, sans-serif',
        h1: { fontWeight: 800 },
        h2: { fontWeight: 700 },
        h3: { fontWeight: 700 },
        button: { textTransform: 'none', fontWeight: 700 },
    },
    shape: { borderRadius: 18 },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 700,
                    borderRadius: 999,
                    padding: '12px 26px',
                    boxShadow: '0 14px 28px rgba(255, 61, 143, 0.18)',
                },
                containedPrimary: {
                    background: 'linear-gradient(135deg, #ff3d8f 0%, #ff7bb5 100%)',
                    color: '#ffffff',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #d42f78 0%, #f04594 100%)',
                        boxShadow: '0 16px 34px rgba(255, 61, 143, 0.28)',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    boxShadow: '0 24px 60px rgba(255, 61, 143, 0.12)',
                    border: '1px solid rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(18px)',
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    background: 'linear-gradient(135deg, #ff3d8f 0%, #ff8fc2 100%)',
                    boxShadow: '0 14px 34px rgba(255, 61, 143, 0.18)',
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 20,
                        backgroundColor: '#fff4fb',
                        '& fieldset': {
                            borderColor: 'rgba(255, 61, 143, 0.18)',
                        },
                        '&:hover fieldset': {
                            borderColor: '#ff3d8f',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#ff3d8f',
                            boxShadow: '0 0 0 4px rgba(255, 61, 143, 0.1)',
                        },
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 28,
                    boxShadow: '0 28px 70px rgba(255, 61, 143, 0.14)',
                },
            },
        },
        MuiCheckbox: {
            styleOverrides: {
                root: {
                    color: '#ff3d8f',
                    '&.Mui-checked': {
                        color: '#ff3d8f',
                    },
                },
            },
        },
    },
});