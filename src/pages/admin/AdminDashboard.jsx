
import { useEffect, useState } from 'react';

import {
    Box,
    Typography,
    Paper,
    Grid,
    CircularProgress,
    Alert,
    Stack,
    Chip
} from '@mui/material';

import {
    BuildRounded,
    PendingActionsRounded,
    AssignmentTurnedInRounded,
    CheckCircleRounded,
    Inventory2Rounded
} from '@mui/icons-material';

import api from '../../services/api';


function AdminDashboard() {
    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get('admin/repairs/');
                setRepairs(response.data);
            } catch (err) {
                console.error('Admin Dashboard Error:', err);
                setError('Unable to load admin dashboard.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const pendingRepairs = repairs.filter(
        repair => repair.status === 'PENDING'
    ).length;

    const assignedRepairs = repairs.filter(
        repair => repair.status === 'ASSIGNED'
    ).length;

    const completedRepairs = repairs.filter(
        repair => repair.status === 'COMPLETED'
    ).length;

    const stats = [
        {
            title: 'Total Repair Requests',
            value: repairs.length,
            icon: <BuildRounded />,
            color: '#7651B5',
            background: '#F0EAF9'
        },
        {
            title: 'Pending Repairs',
            value: pendingRepairs,
            icon: <PendingActionsRounded />,
            color: '#D99428',
            background: '#FFF5E5'
        },
        {
            title: 'Assigned Repairs',
            value: assignedRepairs,
            icon: <AssignmentTurnedInRounded />,
            color: '#3987C8',
            background: '#EAF4FC'
        },
        {
            title: 'Completed Repairs',
            value: completedRepairs,
            icon: <CheckCircleRounded />,
            color: '#2E9D72',
            background: '#E6F5EE'
        }
    ];

    return (
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>

            {/* Page Heading */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h5" fontWeight={800}>
                    Admin Dashboard
                </Typography>

                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                    Monitor repair requests and overall service activities.
                </Typography>
            </Box>

            {/* Loading */}
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                    <CircularProgress />
                </Box>
            )}

            {/* Error */}
            {error && (
                <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {error}
                </Alert>
            )}

            {!loading && !error && (
                <>
                    {/* Statistics Cards */}
                    <Grid container spacing={3}>
                        {stats.map((stat) => (
                            <Grid item xs={12} sm={6} lg={3} key={stat.title}>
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
                                        alignItems="center"
                                        justifyContent="space-between"
                                    >
                                        <Box>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                fontWeight={600}
                                            >
                                                {stat.title}
                                            </Typography>

                                            <Typography
                                                variant="h3"
                                                fontWeight={800}
                                                sx={{ mt: 2 }}
                                            >
                                                {stat.value}
                                            </Typography>
                                        </Box>

                                        <Box
                                            sx={{
                                                width: 52,
                                                height: 52,
                                                borderRadius: 3,
                                                bgcolor: stat.background,
                                                color: stat.color,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            {stat.icon}
                                        </Box>
                                    </Stack>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Recent Repair Requests */}
                    <Paper
                        elevation={0}
                        sx={{
                            mt: 4,
                            p: 3,
                            borderRadius: 3,
                            border: '1px solid #EEEAF4'
                        }}
                    >
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1.5}
                            sx={{ mb: 3 }}
                        >
                            <Inventory2Rounded sx={{ color: '#7651B5' }} />

                            <Typography variant="h6" fontWeight={700}>
                                Recent Repair Requests
                            </Typography>
                        </Stack>

                        {repairs.length === 0 ? (
                            <Alert severity="info">
                                No repair requests available.
                            </Alert>
                        ) : (
                            <Stack spacing={2}>
                                {repairs.slice(0, 5).map((repair) => (
                                    <Box
                                        key={repair.id}
                                        sx={{
                                            p: 2,
                                            borderRadius: 2,
                                            bgcolor: '#F7F5FC',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: 2,
                                            flexWrap: 'wrap'
                                        }}
                                    >
                                        <Box>
                                            <Typography fontWeight={700}>
                                                {repair.issue_title}
                                            </Typography>

                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ mt: 0.5 }}
                                            >
                                                Repair ID: #{repair.id}
                                            </Typography>
                                        </Box>

                                        <Chip
                                            label={repair.status.replaceAll('_', ' ')}
                                            size="small"
                                            color={
                                                repair.status === 'COMPLETED'
                                                    ? 'success'
                                                    : repair.status === 'PENDING'
                                                        ? 'warning'
                                                        : repair.status === 'CANCELLED'
                                                            ? 'error'
                                                            : repair.status === 'IN_PROGRESS'
                                                                ? 'primary'
                                                                : 'info'
                                            }
                                            sx={{ fontWeight: 600 }}
                                        />
                                    </Box>
                                ))}
                            </Stack>
                        )}
                    </Paper>
                </>
            )}
        </Box>
    );
}

export default AdminDashboard;
