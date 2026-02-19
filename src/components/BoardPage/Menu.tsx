import { useEffect } from 'react';
import { Box, Typography, Button, Divider } from '@mui/material';
import { addAppScore } from '../../api/scoreApi';
import { ProjectName } from '../../constants';

interface MenuProps {
  onClick: () => void;
  points: number;
  name: string;
}

const Menu = ({ onClick, points, name }: MenuProps) => {
  useEffect(() => {
    addAppScore({ name, score: points, projectName: ProjectName }).catch((err) =>
      console.error('Failed to submit score:', err)
    );
  }, [points]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        py: 4,
        px: 3,
        minWidth: 240,
        textAlign: 'center',
      }}
    >
      <Typography variant="h5" fontWeight={700}>
        Game Over
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {name}
      </Typography>

      <Box
        sx={{
          my: 1,
          px: 3,
          py: 1.5,
          background: 'rgba(124,131,253,0.1)',
          border: '1px solid rgba(124,131,253,0.25)',
          borderRadius: 2,
          width: '100%',
        }}
      >
        <Typography variant="caption" color="text.secondary" display="block">
          SCORE
        </Typography>
        <Typography variant="h4" fontWeight={800} color="primary.main">
          {points.toLocaleString()}
        </Typography>
      </Box>

      <Divider sx={{ width: '100%' }} />

      <Button variant="contained" color="primary" fullWidth onClick={onClick}>
        Play Again
      </Button>
    </Box>
  );
};

export default Menu;
