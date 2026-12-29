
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
import { useAuth } from '../../context/AuthContext';

function CustomerDashboard() {
    const { user } = useAuth();

    const [products, setProducts] = useState([]);
    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productResponse, repairResponse] = await Promise.all([
                    api.get('products/'),
                    api.get('repairs/')
                ]);

                setProducts(productResponse.data);
                setRepairs(repairResponse.data);
            } catch (err) {
                console.error('Dashboard Error:', err);
                setError('Unable to load dashboard details.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const activeRepairs = repairs.filter(
        repair => ['PENDING', 'ASSIGNED', 'IN_PROGRESS'].includes(repair.status)
    ).length;

    const completedRepairs = repairs.filter(
        repair => repair.status === 'COMPLETED'
    ).length;

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Customer Dashboard
            </Typography>

            <Typography color="text.secondary" mb={4}>
                Welcome, {user?.first_name || user?.username}!
                Here is an overview of your FixTrack account.
            </Typography>

            {loading && <CircularProgress />}
            {error && <Alert severity="error">{error}</Alert>}

            {!loading && !error && (
                <Grid container spacing={3}>
                    <Grid item xs={12} sm={4}>
                        <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                            <Typography color="text.secondary">
                                Registered Products
                            </Typography>
                            <Typography variant="h3" fontWeight="bold">
                                {products.length}
                            </Typography>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                            <Typography color="text.secondary">
                                Active Repairs
                            </Typography>
                            <Typography variant="h3" fontWeight="bold">
                                {activeRepairs}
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

export default CustomerDashboard;
