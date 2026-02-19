import { Typography, List, ListItem, ListItemText, ListItemAvatar, Avatar, Divider, Box, Chip } from "@mui/material";
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { IScoreRequest } from '../../api/scoreApi';

interface ScoreListsProps {
  scoreLists: IScoreRequest[];
}

const rankColors: Record<number, string> = {
  0: '#FFD700', // Gold
  1: '#C0C0C0', // Silver
  2: '#CD7F32', // Bronze
};

function Indexx({ scoreLists }: ScoreListsProps) {
  const topFive = [...(scoreLists || [])].sort((a, b) => b.score - a.score).slice(0, 5);

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Leaderboard
      </Typography>

      {topFive.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No scores yet. Be the first!
        </Typography>
      ) : (
        <List disablePadding>
          {topFive.map((score, index) => (
            <Box key={score.id ?? index}>
              <ListItem disablePadding sx={{ py: 1 }}>
                <ListItemAvatar sx={{ minWidth: 40 }}>
                  <Avatar
                    sx={{
                      width: 28, height: 28,
                      fontSize: '0.75rem',
                      bgcolor: rankColors[index] ?? 'rgba(255,255,255,0.08)',
                      color: index < 3 ? '#000' : 'text.secondary',
                      fontWeight: 700,
                    }}
                  >
                    {index === 0 ? <EmojiEventsIcon sx={{ fontSize: 14 }} /> : index + 1}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight={600} color="text.primary">
                      {score.name}
                    </Typography>
                  }
                />
                <Chip
                  label={score.score.toLocaleString()}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    bgcolor: 'rgba(124,131,253,0.12)',
                    color: 'primary.main',
                    border: '1px solid rgba(124,131,253,0.25)',
                  }}
                />
              </ListItem>
              {index < topFive.length - 1 && <Divider />}
            </Box>
          ))}
        </List>
      )}
    </Box>
  );
}

export default Indexx;
