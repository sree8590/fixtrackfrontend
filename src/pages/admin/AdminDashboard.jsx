
import { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    CircularProgress,
    Alert
} from '@mui/material';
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

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Admin Dashboard
            </Typography>

            <Typography color="text.secondary" mb={4}>
                Overview of repair activities in FixTrack.
            </Typography>

            {loading && <CircularProgress />}
            {error && <Alert severity="error">{error}</Alert>}

            {!loading && !error && (
                <Grid container spacing={3}>
                    <Grid item xs={12} sm={4}>
                        <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                            <Typography color="text.secondary">
                                Total Repair Requests
                            </Typography>
                            <Typography variant="h3" fontWeight="bold">
                                {repairs.length}
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                            <Typography color="text.secondary">
                                Pending Repairs
                            </Typography>
                            <Typography variant="h3" fontWeight="bold">
                                {pendingRepairs}
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                            <Typography color="text.secondary">
                                Assigned Repairs
                            </Typography>
                            <Typography variant="h3" fontWeight="bold">
                                {assignedRepairs}
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                            <Typography color="text.secondary">
                                Completed Repairs
                            </Typography>
                            <Typography variant="h3" fontWeight="bold">
                                {completedRepairs}
                            </Typography>
                        </Paper>
                    </Grid>
                </Grid>
            )}
        </Box>
    );
}

export default AdminDashboard;
