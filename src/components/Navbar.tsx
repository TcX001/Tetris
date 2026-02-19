import { AppBar, Toolbar, Typography, Box, Container, Chip, Button } from '@mui/material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getStoredUsername, clearStoredUsername } from '../hooks/useUsername';
import { useState, useEffect } from 'react';

const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Scores', path: '/scores' },
];

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [username, setUsername] = useState(getStoredUsername());

    // Re-check localStorage when route changes (e.g. after login or logout)
    useEffect(() => {
        setUsername(getStoredUsername());
    }, [location.pathname]);

    const handleLogout = () => {
        clearStoredUsername();
        setUsername('');
        navigate('/');
    };

    return (
        <AppBar position="sticky" elevation={0}>
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{ height: 60, gap: 1 }}>
                    {/* Logo */}
                    <Typography
                        component={Link}
                        to="/"
                        sx={{
                            fontFamily: '"Space Grotesk", sans-serif',
                            fontWeight: 700,
                            fontSize: '1.1rem',
                            color: 'text.primary',
                            textDecoration: 'none',
                            letterSpacing: '0.05em',
                            flexGrow: 1,
                            '&:hover': { color: 'primary.main' },
                        }}
                    >
                        TETRIS
                    </Typography>

                    {/* Nav Links */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        {navItems.map((item) => {
                            const active = location.pathname === item.path;
                            return (
                                <Chip
                                    key={item.name}
                                    label={item.name}
                                    component={Link}
                                    to={item.path}
                                    clickable
                                    variant={active ? 'filled' : 'outlined'}
                                    color={active ? 'primary' : 'default'}
                                    sx={{
                                        fontWeight: 600,
                                        fontSize: '0.8rem',
                                        borderColor: active ? 'primary.main' : 'rgba(255,255,255,0.1)',
                                        color: active ? '#fff' : 'text.secondary',
                                        '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
                                        textDecoration: 'none',
                                    }}
                                />
                            );
                        })}

                        {/* User info + Logout */}
                        {username && (
                            <>
                                <Button
                                    size="small"
                                    variant="outlined"
                                    color="error"
                                    onClick={handleLogout}
                                    sx={{
                                        fontSize: '0.75rem',
                                        px: 1.5,
                                        py: 0.4,
                                        minWidth: 'unset',
                                        borderColor: 'rgba(255,80,80,0.3)',
                                        color: 'error.main',
                                        '&:hover': { borderColor: 'error.main', background: 'rgba(255,80,80,0.08)' },
                                    }}
                                >
                                    Logout
                                </Button>
                            </>
                        )}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}

export default Navbar;
