import { useEffect, useState } from 'react';
import {
    Container, Typography, Box, Paper,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    IconButton, Chip, Tooltip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { IScoreRequest, getAllAppScores, deleteAppScore } from '../../api/scoreApi';
import { ProjectName } from '../../constants';
import { getStoredUsername } from '../../hooks/useUsername';

function ScorePage() {
    const [scoresList, setScoresList] = useState<IScoreRequest[]>([]);
    const currentUser = getStoredUsername();

    useEffect(() => {
        getAllAppScores(ProjectName).then((result) => {
            const sorted = (result || []).sort((a, b) => b.score - a.score);
            setScoresList(sorted);
        });
    }, []);

    const handleDelete = (id: number) => {
        deleteAppScore(id).then(() =>
            setScoresList((prev) => prev.filter((s) => s.id !== id))
        );
    };

    return (
        <Container maxWidth="md" sx={{ py: 5 }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" fontWeight={700}>
                    Leaderboard
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Top scores for {ProjectName}
                </Typography>
            </Box>

            <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width: 60 }}>#</TableCell>
                            <TableCell>Player</TableCell>
                            <TableCell align="right">Score</TableCell>
                            <TableCell align="right" sx={{ width: 60 }} />
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {scoresList.map((row, index) => (
                            <TableRow key={row.id ?? index}>
                                <TableCell>
                                    <Typography
                                        variant="body2"
                                        fontWeight={700}
                                        color={index === 0 ? 'gold' : index === 1 ? 'silver' : index === 2 ? '#CD7F32' : 'text.secondary'}
                                    >
                                        {index + 1}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" fontWeight={500}>
                                        {row.name}
                                    </Typography>
                                </TableCell>
                                <TableCell align="right">
                                    <Chip
                                        label={row.score.toLocaleString()}
                                        size="small"
                                        sx={{
                                            fontWeight: 700,
                                            bgcolor: 'rgba(124,131,253,0.12)',
                                            color: 'primary.main',
                                            border: '1px solid rgba(124,131,253,0.2)',
                                        }}
                                    />
                                </TableCell>
                                <TableCell align="right" sx={{ p: 0.5 }}>
                                    {currentUser && row.name === currentUser && (
                                        <Tooltip title="ลบคะแนนของฉัน">
                                            <IconButton
                                                size="small"
                                                onClick={() => row.id !== undefined && handleDelete(row.id)}
                                                sx={{ color: 'text.secondary', '&:hover': { color: 'error.main' } }}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                        {scoresList.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        No scores yet
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
}

export default ScorePage;
