import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from '../theme'; // Import the custom theme
import InitRoute from './InitRoute';

function MatApp() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <InitRoute />
        </ThemeProvider>
    );
}

export default MatApp;
