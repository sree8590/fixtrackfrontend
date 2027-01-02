
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    Box,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Button,
    CircularProgress,
    Alert,
    Stack
} from '@mui/material';

import {
    BuildRounded,
    VisibilityRounded,
    HistoryRounded
} from '@mui/icons-material';

import api from '../../services/api';

function TechnicianRepairs() {
    console.log('TECHNICIAN REPAIRS PAGE LOADED');

    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        fetchRepairs();
    }, []);

    const fetchRepairs = async () => {
        try {
            const response = await api.get('technician/repairs/');
            setRepairs(response.data);
            setError('');
        } catch (err) {
            setError('Unable to load your assigned repairs.');
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (repairId, newStatus) => {
        try {
            setMessage('');
            setError('');

            await api.patch(`technician/repairs/${repairId}/`, {
                status: newStatus
            });

            setMessage(`Repair #${repairId} updated to ${newStatus}.`);

            await fetchRepairs();
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                err.response?.data?.status?.[0] ||
                'Unable to update repair status.'
            );
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'COMPLETED':
                return 'success';
            case 'IN_PROGRESS':
                return 'warning';
            case 'ASSIGNED':
                return 'info';
            default:
                return 'default';
        }
    };

    if (loading) {
        return (
            <Box sx={{
                minHeight: '50vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <CircularProgress color="primary" />
            </Box>
        );
    }

    return (
        <Box>
            {/* Page Heading */}
            <Box mb={4}>
                <Typography
                    variant="h4"
                    fontWeight={800}
                    color="#29213A"
                    gutterBottom
                >
                    My Assigned Repairs
                </Typography>

                <Typography color="#777080" fontSize={14}>
                    View your assigned repair requests and update their progress.
                </Typography>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                    {error}
                </Alert>
            )}

            {message && (
                <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
                    {message}
                </Alert>
            )}

            {/* Repairs Table */}
            <TableContainer
                component={Paper}
                elevation={0}
                sx={{
                    border: '1px solid #EEEAF4',
                    borderRadius: 3,
                    overflowX: 'auto'
                }}
            >
                <Table>
                    <TableHead sx={{ bgcolor: '#F7F5FC' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Product</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Issue</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Serial Number</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Requested Date</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {repairs.map((repair) => (
                            <TableRow
                                key={repair.id}
                                hover
                                sx={{
                                    '&:last-child td': { borderBottom: 0 }
                                }}
                            >
                                <TableCell>#{repair.id}</TableCell>

                                <TableCell>{repair.product_name}</TableCell>

                                <TableCell>{repair.issue_title}</TableCell>

                                <TableCell>{repair.serial_number}</TableCell>

                                <TableCell>
                                    <Chip
                                        label={repair.status?.replace('_', ' ')}
                                        color={getStatusColor(repair.status)}
                                        size="small"
                                        sx={{ fontWeight: 700 }}
                                    />
                                </TableCell>

                                <TableCell>
                                    {repair.requested_at
                                        ? new Date(repair.requested_at).toLocaleDateString()
                                        : 'N/A'}
                                </TableCell>

                                <TableCell>
                                    <Stack spacing={1} alignItems="flex-start">

                                        <Button
                                            size="small"
                                            variant="outlined"
                                            startIcon={<VisibilityRounded />}
                                            onClick={() =>
                                                navigate(`/technician/repairs/${repair.id}`)
                                            }
                                        >
                                            View Details
                                        </Button>

                                        {repair.status === 'ASSIGNED' && (
                                            <Button
                                                size="small"
                                                variant="contained"
                                                onClick={() =>
                                                    updateStatus(repair.id, 'IN_PROGRESS')
                                                }
                                            >
                                                Start Repair
                                            </Button>
                                        )}

                                        {repair.status === 'IN_PROGRESS' && (
                                            <Button
                                                size="small"
                                                variant="contained"
                                                color="success"
                                                onClick={() =>
                                                    updateStatus(repair.id, 'COMPLETED')
                                                }
                                            >
                                                Complete Repair
                                            </Button>
                                        )}

                                        <Button
                                            size="small"
                                            startIcon={<HistoryRounded />}
                                            onClick={() =>
                                                navigate(`/technician/repairs/${repair.id}/history`)
                                            }
                                        >
                                            View History
                                        </Button>

                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}

                        {repairs.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={7} align="center">
                                    <Box py={5}>
                                        <BuildRounded
                                            sx={{ fontSize: 40, color: '#C5B8D9', mb: 1 }}
                                        />

                                        <Typography fontWeight={600}>
                                            No repairs assigned to you.
                                        </Typography>
                                    </Box>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

export default TechnicianRepairs;
