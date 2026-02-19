import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button, TextField, Box, Typography } from "@mui/material";
import { setStoredUsername, getStoredUsername } from "../../hooks/useUsername";

function IndexForm() {
    const navigate = useNavigate();
    const location = useLocation();
    const [name, setName] = useState(getStoredUsername());

    // Re-sync from localStorage every time we land on this page (e.g. after logout)
    useEffect(() => {
        setName(getStoredUsername());
    }, [location.key]);

    const isNameEmpty = name.trim() === '';
    const isLoggedIn = !!getStoredUsername();

    const gotoBoard = () => {
        const trimmed = name.trim();
        setStoredUsername(trimmed);
        navigate('/board', { state: { name: trimmed } });
    };
    const goToScore = () => navigate('/scores');

    return (
        <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Enter your name
            </Typography>
            <TextField
                fullWidth
                placeholder="Player name"
                variant="outlined"
                value={name}
                onChange={(e) => !isLoggedIn && setName(e.target.value)}
                disabled={isLoggedIn}
                sx={{ mb: 2.5 }}
                onKeyDown={(e) => { if (e.key === 'Enter' && !isNameEmpty && !isLoggedIn) gotoBoard(); }}
            />
            <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    disabled={isNameEmpty}
                    onClick={gotoBoard}
                >
                    Play Game
                </Button>
                <Button
                    variant="outlined"
                    color="secondary"
                    fullWidth
                    onClick={goToScore}
                >
                    Leaderboard
                </Button>
            </Box>
        </Box>
    );
}

export default IndexForm;
