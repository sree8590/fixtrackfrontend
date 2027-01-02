
import { useEffect, useState } from 'react';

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
    CircularProgress,
    Alert,
    Button,
    Select,
    MenuItem,
    FormControl,
    Grid,
    Stack,
    Avatar
} from '@mui/material';

import {
    BuildRounded,
    PendingActionsRounded,
    AssignmentTurnedInRounded,
    CheckCircleRounded,
    EngineeringRounded
} from '@mui/icons-material';

import api from '../../services/api';


function ManageRepairs() {
    const [repairs, setRepairs] = useState([]);
    const [technicians, setTechnicians] = useState([]);
    const [selectedTechnicians, setSelectedTechnicians] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const fetchData = async () => {
        try {
            const [repairResponse, technicianResponse] = await Promise.all([
                api.get('admin/repairs/'),
                api.get('admin/repairs/technicians/')
            ]);

            setRepairs(repairResponse.data);
            setTechnicians(technicianResponse.data);
        } catch (err) {
            console.error('Manage Repairs Error:', err);
            setError('Unable to load repair requests or technicians.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleAssign = async (repairId) => {
        const technicianId = selectedTechnicians[repairId];

        if (!technicianId) {
            setMessage('');
            setError('Please select a technician first.');
            return;
        }

        try {
            await api.patch(
                `admin/repairs/${repairId}/assign_technician/`,
                { technician_id: technicianId }
            );

            setMessage('Technician assigned successfully.');
            setError('');

            setSelectedTechnicians(prev => ({
                ...prev,
                [repairId]: ''
            }));

            await fetchData();
        } catch (err) {
            console.error('Assignment Error:', err);
            setMessage('');
            setError(
                err.response?.data?.error ||
                'Unable to assign technician.'
            );
        }
    };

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

    const pendingCount = repairs.filter(
        repair => repair.status === 'PENDING'
    ).length;

    const assignedCount = repairs.filter(
        repair => repair.status === 'ASSIGNED'
    ).length;

    const completedCount = repairs.filter(
        repair => repair.status === 'COMPLETED'
    ).length;

    const stats = [
        {
            title: 'Total Requests',
            value: repairs.length,
            icon: <BuildRounded />,
            color: '#7651B5',
            bg: '#F0EAF9'
        },
        {
            title: 'Pending',
            value: pendingCount,
            icon: <PendingActionsRounded />,
            color: '#D99428',
            bg: '#FFF5E5'
        },
        {
            title: 'Assigned',
            value: assignedCount,
            icon: <AssignmentTurnedInRounded />,
            color: '#3987C8',
            bg: '#EAF4FC'
        },
        {
            title: 'Completed',
            value: completedCount,
            icon: <CheckCircleRounded />,
            color: '#2E9D72',
            bg: '#E6F5EE'
        }
    ];

    return (
        <Box sx={{ maxWidth: 1400, mx: 'auto' }}>

            {/* Page Header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h5" fontWeight={800}>
                    Manage Repairs
                </Typography>

                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                    View repair requests and assign technicians.
                </Typography>
            </Box>

            {/* Messages */}
            {message && (
                <Alert
                    severity="success"
                    onClose={() => setMessage('')}
                    sx={{ mb: 3, borderRadius: 2 }}
                >
                    {message}
                </Alert>
            )}

            {error && (
                <Alert
                    severity="error"
                    onClose={() => setError('')}
                    sx={{ mb: 3, borderRadius: 2 }}
                >
                    {error}
                </Alert>
            )}

            {/* Loading */}
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                    <CircularProgress />
                </Box>
            )}

            {!loading && (
                <>
                    {/* Statistics */}
                    <Grid container spacing={3} sx={{ mb: 4 }}>
                        {stats.map((stat) => (
                            <Grid item xs={12} sm={6} lg={3} key={stat.title}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 3,
                                        height: '100%',
                                        borderRadius: 3,
                                        border: '1px solid #EEEAF4'
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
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
                                                variant="h4"
                                                fontWeight={800}
                                                sx={{ mt: 1.5 }}
                                            >
                                                {stat.value}
                                            </Typography>
                                        </Box>

                                        <Avatar
                                            sx={{
                                                width: 50,
                                                height: 50,
                                                bgcolor: stat.bg,
                                                color: stat.color
                                            }}
                                        >
                                            {stat.icon}
                                        </Avatar>
                                    </Stack>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Repair Table */}
                    <Paper
                        elevation={0}
                        sx={{
                            borderRadius: 3,
                            border: '1px solid #EEEAF4',
                            overflow: 'hidden'
                        }}
                    >
                        <Box sx={{ p: 3 }}>
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1.5}
                            >
                                <EngineeringRounded sx={{ color: '#7651B5' }} />

                                <Typography variant="h6" fontWeight={700}>
                                    Repair Requests
                                </Typography>

                                <Chip
                                    label={`${repairs.length} Requests`}
                                    size="small"
                                    sx={{
                                        bgcolor: '#F0EAF9',
                                        color: '#7651B5',
                                        fontWeight: 700
                                    }}
                                />
                            </Stack>
                        </Box>

                        {repairs.length === 0 ? (
                            <Box sx={{ p: 3 }}>
                                <Alert severity="info">
                                    No repair requests found.
                                </Alert>
                            </Box>
                        ) : (
                            <TableContainer sx={{ overflowX: 'auto' }}>
                                <Table sx={{ minWidth: 900 }}>
                                    <TableHead>
                                        <TableRow sx={{ bgcolor: '#F7F5FC' }}>
                                            {[
                                                'ID',
                                                'Product',
                                                'Issue',
                                                'Technician',
                                                'Status',
                                                'Requested At',
                                                'Assign Technician'
                                            ].map((heading) => (
                                                <TableCell
                                                    key={heading}
                                                    sx={{
                                                        fontWeight: 700,
                                                        color: '#777080',
                                                        whiteSpace: 'nowrap'
                                                    }}
                                                >
                                                    {heading}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {repairs.map((repair) => (
                                            <TableRow
                                                key={repair.id}
                                                hover
                                                sx={{
                                                    '&:last-child td': {
                                                        borderBottom: 0
                                                    }
                                                }}
                                            >
                                                <TableCell>
                                                    <Typography fontWeight={700}>
                                                        #{repair.id}
                                                    </Typography>
                                                </TableCell>

                                                <TableCell>
                                                    <Typography fontWeight={600}>
                                                        {repair.product_name}
                                                    </Typography>
                                                </TableCell>

                                                <TableCell>
                                                    <Typography
                                                        sx={{
                                                            maxWidth: 180,
                                                            overflowWrap: 'anywhere'
                                                        }}
                                                    >
                                                        {repair.issue_title}
                                                    </Typography>
                                                </TableCell>

                                                <TableCell>
                                                    {repair.technician_name || (
                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                        >
                                                            Not Assigned
                                                        </Typography>
                                                    )}
                                                </TableCell>

                                                <TableCell>
                                                    <Chip
                                                        label={repair.status.replaceAll('_', ' ')}
                                                        color={getStatusColor(repair.status)}
                                                        size="small"
                                                        sx={{ fontWeight: 600 }}
                                                    />
                                                </TableCell>

                                                <TableCell>
                                                    <Typography variant="body2">
                                                        {new Date(
                                                            repair.requested_at
                                                        ).toLocaleDateString()}
                                                    </Typography>
                                                </TableCell>

                                                <TableCell>
                                                    {repair.status === 'PENDING' ? (
                                                        <Stack
                                                            direction="row"
                                                            spacing={1}
                                                            alignItems="center"
                                                        >
                                                            <FormControl
                                                                size="small"
                                                                sx={{ minWidth: 140 }}
                                                            >
                                                                <Select
                                                                    value={
                                                                        selectedTechnicians[repair.id] || ''
                                                                    }
                                                                    displayEmpty
                                                                    onChange={(e) =>
                                                                        setSelectedTechnicians(prev => ({
                                                                            ...prev,
                                                                            [repair.id]: e.target.value
                                                                        }))
                                                                    }
                                                                >
                                                                    <MenuItem value="" disabled>
                                                                        Select Technician
                                                                    </MenuItem>

                                                                    {technicians.map((tech) => (
                                                                        <MenuItem
                                                                            key={tech.id}
                                                                            value={tech.id}
                                                                        >
                                                                            {tech.first_name || tech.username}
                                                                            {tech.last_name
                                                                                ? ` ${tech.last_name}`
                                                                                : ''}
                                                                        </MenuItem>
                                                                    ))}
                                                                </Select>
                                                            </FormControl>

                                                            <Button
                                                                variant="contained"
                                                                size="small"
                                                                disabled={!selectedTechnicians[repair.id]}
                                                                onClick={() => handleAssign(repair.id)}
                                                            >
                                                                Assign
                                                            </Button>
                                                        </Stack>
                                                    ) : (
                                                        <Typography color="text.secondary">
                                                            —
                                                        </Typography>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </Paper>
                </>
            )}
        </Box>
    );
}

export default ManageRepairs;
