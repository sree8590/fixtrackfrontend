
import { useEffect, useState } from 'react';

import {
    Box,
    Typography,
    Grid,
    Paper,
    CircularProgress,
    Alert,
    Button,
    Chip,
    Stack
} from '@mui/material';

import {
    BuildRounded,
    AssignmentRounded,
    PendingActionsRounded,
    CheckCircleRounded,
    ArrowForwardRounded,
    HandymanRounded
} from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

function TechnicianDashboard() {
    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        fetchRepairs();
    }, []);

    const fetchRepairs = async () => {
        try {
            const response = await api.get('technician/repairs/');
            setRepairs(response.data);
        } catch (err) {
            setError('Unable to load assigned repairs.');
        } finally {
            setLoading(false);
        }
    };

    const stats = [
        {
            title: 'Total Assigned',
            count: repairs.length,
            icon: <AssignmentRounded />,
            color: '#7651B5',
            bg: '#F0EAF9'
        },
        {
            title: 'Assigned',
            count: repairs.filter(r => r.status === 'ASSIGNED').length,
            icon: <PendingActionsRounded />,
            color: '#D99532',
            bg: '#FFF5E5'
        },
        {
            title: 'In Progress',
            count: repairs.filter(r => r.status === 'IN_PROGRESS').length,
            icon: <BuildRounded />,
            color: '#3986C8',
            bg: '#E8F3FC'
        },
        {
            title: 'Completed',
            count: repairs.filter(r => r.status === 'COMPLETED').length,
            icon: <CheckCircleRounded />,
            color: '#2E9D72',
            bg: '#E6F5EE'
        }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'ASSIGNED':
                return { color: '#B7791F', bg: '#FFF5E5' };
            case 'IN_PROGRESS':
                return { color: '#2878B8', bg: '#E8F3FC' };
            case 'COMPLETED':
                return { color: '#25845F', bg: '#E6F5EE' };
            default:
                return { color: '#7651B5', bg: '#F0EAF9' };
        }
    };

    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: '60vh',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}
            >
                <CircularProgress color="primary" />
            </Box>
        );
    }

    return (
        <Box>

            {/* Page Heading */}
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h4"
                    fontWeight={800}
                    color="#29213A"
                    gutterBottom
                >
                    Technician Dashboard
                </Typography>

                <Typography color="#777080" fontSize={14}>
                    View your assigned repairs and manage repair progress.
                </Typography>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                    {error}
                </Alert>
            )}

            {/* Welcome Section */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 3, md: 4 },
                    mb: 4,
                    borderRadius: 4,
                    background: 'linear-gradient(120deg, #7651B5, #59398F)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 2
                }}
            >
                <Box>
                    <Typography fontSize={13} sx={{ opacity: 0.8, mb: 1 }}>
                        TECHNICIAN WORKSPACE
                    </Typography>

                    <Typography
                        variant="h5"
                        fontWeight={800}
                        gutterBottom
                    >
                        Welcome Back!
                    </Typography>

                    <Typography fontSize={14} sx={{ opacity: 0.9 }}>
                        Keep track of your assigned repairs and update their progress.
                    </Typography>

                    <Button
                        variant="contained"
                        onClick={() => navigate('/technician/repairs')}
                        endIcon={<ArrowForwardRounded />}
                        sx={{
                            mt: 2,
                            bgcolor: '#FFFFFF',
                            color: '#59398F',
                            '&:hover': {
                                bgcolor: '#F0EAF9'
                            }
                        }}
                    >
                        View My Repairs
                    </Button>
                </Box>

                <HandymanRounded
                    sx={{
                        fontSize: { xs: 55, md: 85 },
                        opacity: 0.25
                    }}
                />
            </Paper>

            {/* Statistics */}
            <Typography
                variant="h6"
                fontWeight={700}
                color="#29213A"
                mb={2}
            >
                Repair Overview
            </Typography>

            <Grid container spacing={3}>
                {stats.map((item) => (
                    <Grid item xs={12} sm={6} md={3} key={item.title}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                border: '1px solid #EEEAF4',
                                height: '100%',
                                transition: '0.2s',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 8px 24px rgba(41,33,58,0.07)'
                                }
                            }}
                        >
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Box>
                                    <Typography
                                        fontSize={13}
                                        color="#777080"
                                        fontWeight={600}
                                    >
                                        {item.title}
                                    </Typography>

                                    <Typography
                                        variant="h4"
                                        fontWeight={800}
                                        color="#29213A"
                                        mt={1}
                                    >
                                        {item.count}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: 2.5,
                                        bgcolor: item.bg,
                                        color: item.color,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    {item.icon}
                                </Box>
                            </Stack>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            {/* Recent Repairs */}
            <Paper
                elevation={0}
                sx={{
                    mt: 4,
                    p: { xs: 2, md: 3 },
                    borderRadius: 3,
                    border: '1px solid #EEEAF4'
                }}
            >
                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'center' }}
                    spacing={2}
                    mb={3}
                >
                    <Box>
                        <Typography
                            variant="h6"
                            fontWeight={700}
                            color="#29213A"
                        >
                            Recent Assigned Repairs
                        </Typography>

                        <Typography fontSize={13} color="#777080">
                            Overview of your latest repair requests.
                        </Typography>
                    </Box>

                    <Button
                        variant="outlined"
                        endIcon={<ArrowForwardRounded />}
                        onClick={() => navigate('/technician/repairs')}
                    >
                        View All
                    </Button>
                </Stack>

                {repairs.length === 0 ? (
                    <Box sx={{ textAlign: 'center', py: 5 }}>
                        <AssignmentRounded
                            sx={{ fontSize: 45, color: '#C5B8D9', mb: 1 }}
                        />

                        <Typography fontWeight={600} color="#29213A">
                            No assigned repairs yet
                        </Typography>

                        <Typography fontSize={13} color="#777080" mt={0.5}>
                            Your assigned repair requests will appear here.
                        </Typography>
                    </Box>
                ) : (
                    <Stack spacing={2}>
                        {repairs.slice(0, 5).map((repair) => {
                            const statusStyle = getStatusColor(repair.status);

                            return (
                                <Box
                                    key={repair.id}
                                    sx={{
                                        p: 2,
                                        border: '1px solid #EEEAF4',
                                        borderRadius: 2.5,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: 2,
                                        flexWrap: 'wrap'
                                    }}
                                >
                                    <Box>
                                        <Typography
                                            fontWeight={700}
                                            fontSize={14}
                                            color="#29213A"
                                        >
                                            {repair.issue_title || repair.product_name || `Repair #${repair.id}`}
                                        </Typography>

                                        <Typography
                                            fontSize={12}
                                            color="#777080"
                                            mt={0.5}
                                        >
                                            Repair ID: #{repair.id}
                                            {repair.product_name
                                                ? ` • ${repair.product_name}`
                                                : ''}
                                        </Typography>
                                    </Box>

                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={1.5}
                                    >
                                        <Chip
                                            label={repair.status?.replace('_', ' ') || 'UNKNOWN'}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bg,
                                                color: statusStyle.color,
                                                fontWeight: 700,
                                                fontSize: 11
                                            }}
                                        />

                                        <Button
                                            size="small"
                                            onClick={() => navigate('/technician/repairs')}
                                        >
                                            View
                                        </Button>
                                    </Stack>
                                </Box>
                            );
                        })}
                    </Stack>
                )}
            </Paper>

        </Box>
    );
}

export default TechnicianDashboard;
