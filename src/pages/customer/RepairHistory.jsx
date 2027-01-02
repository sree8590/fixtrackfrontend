
import { useEffect, useState } from 'react';

import {
    Box,
    Typography,
    Paper,
    CircularProgress,
    Alert,
    Chip,
    Stack,
    Divider
} from '@mui/material';

import {
    HistoryRounded,
    CheckCircleRounded,
    PendingActionsRounded,
    BuildRounded,
    AssignmentTurnedInRounded,
    CancelRounded
} from '@mui/icons-material';

import { useParams, useNavigate } from 'react-router-dom';

import api from '../../services/api';


function RepairHistory() {
    const { repairId } = useParams();
    const navigate = useNavigate();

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

    const getStatusDetails = (status) => {
        switch (status) {
            case 'PENDING':
                return {
                    color: 'warning',
                    icon: <PendingActionsRounded />,
                    label: 'Pending'
                };

            case 'ASSIGNED':
                return {
                    color: 'info',
                    icon: <AssignmentTurnedInRounded />,
                    label: 'Assigned'
                };

            case 'IN_PROGRESS':
                return {
                    color: 'primary',
                    icon: <BuildRounded />,
                    label: 'In Progress'
                };

            case 'COMPLETED':
                return {
                    color: 'success',
                    icon: <CheckCircleRounded />,
                    label: 'Completed'
                };

            case 'CANCELLED':
                return {
                    color: 'error',
                    icon: <CancelRounded />,
                    label: 'Cancelled'
                };

            default:
                return {
                    color: 'default',
                    icon: <HistoryRounded />,
                    label: status.replaceAll('_', ' ')
                };
        }
    };

    return (
        <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1100, mx: 'auto' }}>

            {/* Page Header */}
            <Stack
                direction="row"
                alignItems="center"
                spacing={2}
                sx={{ mb: 4 }}
            >
                <Box
                    sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        backgroundColor: '#F0EAF9',
                        color: '#7651B5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <HistoryRounded fontSize="large" />
                </Box>

                <Box>
                    <Typography variant="h5" fontWeight={750}>
                        Repair Status History
                    </Typography>

                    <Typography color="text.secondary">
                        Track every update made to your repair request.
                    </Typography>
                </Box>
            </Stack>

            {/* Repair Information */}
            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    mb: 3,
                    borderRadius: 3,
                    border: '1px solid #EEEAF4'
                }}
            >
                <Typography variant="body2" color="text.secondary">
                    Repair Request
                </Typography>

                <Typography variant="h6" fontWeight={700}>
                    #{repairId}
                </Typography>
            </Paper>

            {/* Loading */}
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                    <CircularProgress color="primary" />
                </Box>
            )}

            {/* Error */}
            {error && (
                <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {error}
                </Alert>
            )}

            {/* Empty State */}
            {!loading && !error && history.length === 0 && (
                <Paper
                    elevation={0}
                    sx={{
                        p: 5,
                        textAlign: 'center',
                        borderRadius: 3,
                        border: '1px solid #EEEAF4'
                    }}
                >
                    <HistoryRounded
                        sx={{ fontSize: 48, color: '#A58ACF', mb: 2 }}
                    />

                    <Typography fontWeight={700}>
                        No Repair History Yet
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        Updates will appear here when your repair status changes.
                    </Typography>
                </Paper>
            )}

            {/* History Timeline */}
            {!loading && !error && history.length > 0 && (
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 2, md: 4 },
                        borderRadius: 3,
                        border: '1px solid #EEEAF4'
                    }}
                >
                    <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
                        Status Timeline
                    </Typography>

                    <Stack spacing={0}>
                        {history.map((item, index) => {
                            const status = getStatusDetails(item.status);

                            return (
                                <Box key={item.id}>
                                    <Stack
                                        direction="row"
                                        spacing={2}
                                        alignItems="stretch"
                                    >
                                        {/* Timeline Icon */}
                                        <Stack
                                            alignItems="center"
                                            sx={{ minWidth: 42 }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 42,
                                                    height: 42,
                                                    borderRadius: '50%',
                                                    backgroundColor:
                                                        item.status === 'COMPLETED'
                                                            ? '#E6F5EE'
                                                            : '#F0EAF9',
                                                    color:
                                                        item.status === 'COMPLETED'
                                                            ? '#2E9D72'
                                                            : '#7651B5',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center'
                                                }}
                                            >
                                                {status.icon}
                                            </Box>

                                            {index !== history.length - 1 && (
                                                <Box
                                                    sx={{
                                                        width: 2,
                                                        flexGrow: 1,
                                                        minHeight: 55,
                                                        backgroundColor: '#EEEAF4'
                                                    }}
                                                />
                                            )}
                                        </Stack>

                                        {/* Timeline Content */}
                                        <Box sx={{ flex: 1, pb: 3 }}>
                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                flexWrap="wrap"
                                                gap={1}
                                            >
                                                <Typography fontWeight={700}>
                                                    {status.label}
                                                </Typography>

                                                <Chip
                                                    label={status.label}
                                                    color={status.color}
                                                    size="small"
                                                    sx={{ fontWeight: 600 }}
                                                />
                                            </Stack>

                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ mt: 1 }}
                                            >
                                                Updated By:{' '}
                                                <strong>
                                                    {item.updated_by_name || 'Unknown'}
                                                </strong>
                                            </Typography>

                                            <Box
                                                sx={{
                                                    mt: 1.5,
                                                    p: 2,
                                                    borderRadius: 2,
                                                    backgroundColor: '#F7F5FC'
                                                }}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{ mb: 0.5 }}
                                                >
                                                    Notes
                                                </Typography>

                                                <Typography variant="body2">
                                                    {item.notes || 'No additional notes'}
                                                </Typography>
                                            </Box>

                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={{ display: 'block', mt: 1.5 }}
                                            >
                                                {new Date(item.created_at).toLocaleString()}
                                            </Typography>
                                        </Box>
                                    </Stack>

                                    {index !== history.length - 1 && (
                                        <Divider sx={{ display: 'none' }} />
                                    )}
                                </Box>
                            );
                        })}
                    </Stack>
                </Paper>
            )}
        </Box>
    );
}

export default RepairHistory;
