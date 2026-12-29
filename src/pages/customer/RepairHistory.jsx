
import { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    CircularProgress,
    Alert,
    Chip
} from '@mui/material';
import { useParams } from 'react-router-dom';
import api from '../../services/api';

function RepairHistory() {
    const { repairId } = useParams();

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await api.get(
                    `repairs/${repairId}/history/`
                );
                setHistory(response.data);
            } catch (err) {
                console.error('History Error:', err);
                setError('Unable to load repair history.');
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [repairId]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'PENDING': return 'warning';
            case 'ASSIGNED': return 'info';
            case 'IN_PROGRESS': return 'primary';
            case 'COMPLETED': return 'success';
            case 'CANCELLED': return 'error';
            default: return 'default';
        }
    };

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Repair Status History
            </Typography>

            {loading && <CircularProgress />}
            {error && <Alert severity="error">{error}</Alert>}

            {!loading && !error && history.length === 0 && (
                <Alert severity="info">
                    No repair history available.
                </Alert>
            )}

            {history.map((item) => (
                <Paper key={item.id} elevation={2}
                    sx={{ p: 3, mb: 2, borderRadius: 2 }}>
                    <Chip
                        label={item.status.replace('_', ' ')}
                        color={getStatusColor(item.status)}
                    />

                    <Typography sx={{ mt: 2 }}>
                        Updated By: {item.updated_by_name || 'Unknown'}
                    </Typography>

                    <Typography>
                        Notes: {item.notes || 'No notes'}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        Date: {new Date(item.created_at).toLocaleString()}
                    </Typography>
                </Paper>
            ))}
        </Box>
    );
}

export default RepairHistory;
