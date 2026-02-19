import { useEffect, useState } from 'react';
import { Card, Grid, Typography, Container, Box } from '@mui/material';
import { motion } from 'framer-motion';
import { IScoreRequest, getAllAppScores } from '../../api/scoreApi';
import { ProjectName } from '../../constants';
import IndexForm from './IndexForm';
import Indexx from './indexx';

function IndexPage() {
    const [scoresList, setScoresList] = useState<IScoreRequest[]>([]);

    useEffect(() => {
        getAllAppScores(ProjectName).then((result) => {
            setScoresList(result || []);
        });
    }, []);

    return (
        <Container maxWidth="md" sx={{ py: 6 }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                {/* Title */}
                <Box sx={{ textAlign: 'center', mb: 5 }}>
                    <Typography
                        variant="h1"
                        sx={{
                            fontFamily: '"Space Grotesk", sans-serif',
                            fontWeight: 800,
                            fontSize: { xs: '2.5rem', md: '4rem' },
                            color: 'text.primary',
                            letterSpacing: '-2px',
                        }}
                    >
                        Tetris
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                        Classic block game. Enter your name and start playing.
                    </Typography>
                </Box>

                <Grid container spacing={3} alignItems="flex-start">
                    {/* Left: Form */}
                    <Grid item xs={12} md={6}>
                        <Card sx={{ p: 3 }}>
                            <IndexForm />
                        </Card>
                    </Grid>

                    {/* Right: Leaderboard */}
                    <Grid item xs={12} md={6}>
                        <Card sx={{ p: 3 }}>
                            <Indexx scoreLists={scoresList} />
                        </Card>
                    </Grid>
                </Grid>
            </motion.div>
        </Container>
    );
}

export default IndexPage;
