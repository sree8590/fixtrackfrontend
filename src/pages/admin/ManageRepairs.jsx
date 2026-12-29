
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
    FormControl
} from '@mui/material';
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
            setMessage('Please select a technician first.');
            return;
        }

        try {
            await api.patch(
                `admin/repairs/${repairId}/assign_technician/`,
                { technician_id: technicianId }
            );

            setMessage('Technician assigned successfully.');
            setError('');
            await fetchData();
        } catch (err) {
            console.error('Assignment Error:', err);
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

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                Manage Repairs
            </Typography>

            <Typography color="text.secondary" mb={3}>
                View repair requests and assign technicians.
            </Typography>

            {message && (
                <Alert severity="success" sx={{ mb: 2 }}>
                    {message}
                </Alert>
            )}

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            {loading && <CircularProgress />}

            {!loading && repairs.length === 0 && (
                <Alert severity="info">No repair requests found.</Alert>
            )}

            {!loading && repairs.length > 0 && (
                <TableContainer component={Paper} elevation={3}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>ID</strong></TableCell>
                                <TableCell><strong>Product</strong></TableCell>
                                <TableCell><strong>Issue</strong></TableCell>
                                <TableCell><strong>Technician</strong></TableCell>
                                <TableCell><strong>Status</strong></TableCell>
                                <TableCell><strong>Requested At</strong></TableCell>
                                <TableCell><strong>Assign</strong></TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {repairs.map((repair) => (
                                <TableRow key={repair.id}>
                                    <TableCell>{repair.id}</TableCell>
                                    <TableCell>{repair.product_name}</TableCell>
                                    <TableCell>{repair.issue_title}</TableCell>
                                    <TableCell>
                                        {repair.technician_name || 'Not Assigned'}
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={repair.status}
                                            color={getStatusColor(repair.status)}
                                            size="small"
                                        />
                                    </TableCell>
                                    <TableCell>
                                        {new Date(repair.requested_at).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell>
                                        {repair.status === 'PENDING' ? (
                                            <Box sx={{ display: 'flex', gap: 1 }}>
                                                <FormControl size="small" sx={{ minWidth: 130 }}>
                                                    <Select
                                                        value={selectedTechnicians[repair.id] || ''}
                                                        displayEmpty
                                                        onChange={(e) =>
                                                            setSelectedTechnicians({
                                                                ...selectedTechnicians,
                                                                [repair.id]: e.target.value
                                                            })
                                                        }
                                                    >
                                                        <MenuItem value="" disabled>
                                                            Select
                                                        </MenuItem>

                                                        {technicians.map((tech) => (
                                                            <MenuItem
                                                                key={tech.id}
                                                                value={tech.id}
                                                            >
                                                                {tech.first_name} {tech.last_name}
                                                            </MenuItem>
                                                        ))}
                                                    </Select>
                                                </FormControl>

                                                <Button
                                                    variant="contained"
                                                    size="small"
                                                    onClick={() => handleAssign(repair.id)}
                                                >
                                                    Assign
                                                </Button>
                                            </Box>
                                        ) : (
                                            '—'
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
}

export default ManageRepairs;
