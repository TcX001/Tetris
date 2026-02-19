import { useState, useRef, useCallback } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { Box, Typography, Button, Container } from '@mui/material';
import { useGameOver } from './hooks/useGameOver';
import Tetris from './Tetris';
import Menu from './Menu';
import { getStoredUsername } from '../../hooks/useUsername';
import '../style/styles.css';

export default function BoardPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Prefer route state; fall back to localStorage
  const name = location.state?.name || getStoredUsername();

  // Proper redirect with <Navigate> — not navigate() in render
  if (!name) {
    return <Navigate to="/" replace />;
  }

  const [, setGameOver, resetGameOver] = useGameOver();
  const [startGame, setStartGame] = useState(true);
  const [paused, setPaused] = useState(false);
  const [points, setPoints] = useState(0);

  const controllerRef = useRef<HTMLInputElement | null>(null);

  const start = () => {
    resetGameOver();
    setStartGame(true);
    setPaused(false);
  };

  const endGame = (pts: number) => {
    setStartGame(false);
    setGameOver(true);
    setPoints(pts);
  };

  const togglePause = useCallback(() => {
    setPaused((prev) => {
      setTimeout(() => controllerRef.current?.focus(), 0);
      return !prev;
    });
  }, []);

  return (
    <Container maxWidth="sm" disableGutters sx={{ py: { xs: 1, sm: 3 }, px: { xs: 1, sm: 2 }, display: 'flex', flexDirection: 'column', alignItems: 'center', overflowX: 'hidden' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', mb: 3, alignItems: 'center' }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Tetris
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Playing as <strong style={{ color: '#7C83FD' }}>{name}</strong>
          </Typography>
        </Box>
        {startGame && (
          <Button
            variant="outlined"
            color={paused ? 'primary' : 'secondary'}
            size="small"
            onClick={togglePause}
            sx={{ borderColor: paused ? 'primary.main' : 'rgba(255,255,255,0.12)', color: paused ? 'primary.main' : 'text.secondary' }}
          >
            {paused ? 'ดำเนินต่อ' : 'หยุด'}
          </Button>
        )}
      </Box>

      {/* Game Area */}
      <Box
        sx={{
          background: '#1A1B1F',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 2,
          p: 2,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Box className="App">
          {startGame ? (
            <Tetris
              rows={20}
              columns={10}
              setGameOver={endGame}
              sendPoints={endGame}
              paused={paused}
              controllerRef={controllerRef}
            />
          ) : (
            <Menu onClick={start} points={points} name={name} />
          )}
        </Box>
      </Box>
    </Container>
  );
}
