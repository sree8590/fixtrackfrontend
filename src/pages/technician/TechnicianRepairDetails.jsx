
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import {
    Box,
    Typography,
    Paper,
    Grid,
    Chip,
    Button,
    CircularProgress,
    Alert,
    Stack
} from '@mui/material';

import {
    ArrowBackRounded,
    BuildRounded,
    CalendarMonthRounded,
    Inventory2Rounded
} from '@mui/icons-material';

import api from '../../services/api';

function TechnicianRepairDetails() {
    const { repairId } = useParams();
    const navigate = useNavigate();

    const [repair, setRepair] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchRepair();
    }, [repairId]);

    const fetchRepair = async () => {
        try {
            const response = await api.get('technician/repairs/');
            const selectedRepair = response.data.find(
                item => String(item.id) === String(repairId)
            );

            if (!selectedRepair) {
                setError('Repair not found or not assigned to you.');
            } else {
                setRepair(selectedRepair);
            }
        } catch (err) {
            setError('Unable to load repair details.');
        } finally {
            setLoading(false);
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
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error || !repair) {
        return (
            <Box>
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error || 'Repair not found.'}
                </Alert>

                <Button onClick={() => navigate('/technician/repairs')}>
                    Back to My Repairs
                </Button>
            </Box>
        );
    }

    return (
        <Box>
            <Button
                startIcon={<ArrowBackRounded />}
                onClick={() => navigate('/technician/repairs')}
                sx={{ mb: 3 }}
            >
                Back to My Repairs
            </Button>

            <Typography variant="h4" fontWeight={800} color="#29213A" mb={1}>
                Repair Details
            </Typography>

            <Typography color="#777080" mb={3}>
                Viewing repair request #{repair.id}
            </Typography>

            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, md: 4 },
                    borderRadius: 3,
                    border: '1px solid #EEEAF4'
                }}
            >
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    flexWrap="wrap"
                    gap={2}
                    mb={3}
                >
                    <Typography variant="h6" fontWeight={700}>
                        Repair #{repair.id}
                    </Typography>

                    <Chip
                        label={repair.status?.replace('_', ' ')}
                        color={getStatusColor(repair.status)}
                        sx={{ fontWeight: 700 }}
                    />
                </Stack>

                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                            <Inventory2Rounded color="primary" />
                            <Typography fontWeight={700}>
                                Product Information
                            </Typography>
                        </Stack>

                        <Typography color="text.secondary" fontSize={13}>
                            Product Name
                        </Typography>
                        <Typography mb={2}>
                            {repair.product_name || 'Not available'}
                        </Typography>

                        <Typography color="text.secondary" fontSize={13}>
                            Serial Number
                        </Typography>
                        <Typography>
                            {repair.serial_number || 'Not available'}
                        </Typography>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                            <BuildRounded color="primary" />
                            <Typography fontWeight={700}>
                                Repair Information
                            </Typography>
                        </Stack>

                        <Typography color="text.secondary" fontSize={13}>
                            Issue Title
                        </Typography>
                        <Typography mb={2}>
                            {repair.issue_title || 'Not available'}
                        </Typography>

                        <Typography color="text.secondary" fontSize={13}>
                            Requested Date
                        </Typography>

                        <Stack direction="row" spacing={1} alignItems="center">
                            <CalendarMonthRounded fontSize="small" color="action" />
                            <Typography>
                                {repair.requested_at
                                    ? new Date(repair.requested_at).toLocaleDateString()
                                    : 'Not available'}
                            </Typography>
                        </Stack>
                    </Grid>

                    <Grid item xs={12}>
                        <Box
                            sx={{
                                p: 2.5,
                                bgcolor: '#F7F5FC',
                                borderRadius: 2
                            }}
                        >
                            <Typography fontWeight={700} mb={1}>
                                Issue Description
                            </Typography>

                            <Typography color="text.secondary" fontSize={14}>
                                {repair.issue_description || 'No description available.'}
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>

                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    mt={4}
                >
                    <Button
                        variant="contained"
                        onClick={() => navigate(`/technician/repairs/${repair.id}/history`)}
                    >
                        View Status History
                    </Button>

                    <Button
                        variant="outlined"
                        onClick={() => navigate('/technician/repairs')}
                    >
                        Back to Repairs
                    </Button>
                </Stack>
            </Paper>
        </Box>
    );
}

export default TechnicianRepairDetails;
