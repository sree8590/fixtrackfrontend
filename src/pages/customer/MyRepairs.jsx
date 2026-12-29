
import { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    CircularProgress,
    Alert,
    Chip,
    Button,
    TextField,
    MenuItem,
} from '@mui/material';
import api from '../../services/api';
import { Link as RouterLink } from 'react-router-dom';

function MyRepairs() {
    const [repairs, setRepairs] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [product, setProduct] = useState('');
    const [issueTitle, setIssueTitle] = useState('');
    const [issueDescription, setIssueDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const fetchData = async () => {
        try {
            const [repairResponse, productResponse] = await Promise.all([
                api.get('repairs/'),
                api.get('products/')
            ]);

            setRepairs(repairResponse.data);
            setProducts(productResponse.data);
        } catch (err) {
            console.error('Fetch Error:', err);
            setError('Unable to load repair details.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setSubmitting(true);

        try {
            await api.post('repairs/', {
                product: product,
                issue_title: issueTitle,
                issue_description: issueDescription
            });

            setMessage('Repair request submitted successfully!');
            setProduct('');
            setIssueTitle('');
            setIssueDescription('');

            await fetchData();
        } catch (err) {
            console.error('Submit Error:', err);
            setError(
                err.response?.data?.detail ||
                'Unable to submit repair request.'
            );
        } finally {
            setSubmitting(false);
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
                My Repair Requests
            </Typography>

            <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
                <Typography variant="h5" fontWeight="bold" mb={2}>
                    Submit a New Repair Request
                </Typography>

                {message && <Alert severity="success" sx={{ mb: 2 }}>
                    {message}
                </Alert>}

                {error && <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>}

                <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                        select
                        label="Select Product"
                        fullWidth
                        margin="normal"
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        required
                    >
                        {products.map((item) => (
                            <MenuItem key={item.id} value={item.id}>
                                {item.product_name} - {item.serial_number}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        label="Issue Title"
                        fullWidth
                        margin="normal"
                        value={issueTitle}
                        onChange={(e) => setIssueTitle(e.target.value)}
                        required
                    />

                    <TextField
                        label="Issue Description"
                        fullWidth
                        multiline
                        rows={3}
                        margin="normal"
                        value={issueDescription}
                        onChange={(e) => setIssueDescription(e.target.value)}
                        required
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={submitting || products.length === 0}
                        sx={{ mt: 2 }}
                    >
                        {submitting ? 'Submitting...' : 'Submit Request'}
                    </Button>
                </Box>
            </Paper>

            <Typography variant="h5" fontWeight="bold" mb={2}>
                Existing Repair Requests
            </Typography>

            {loading && <CircularProgress />}

            {!loading && repairs.length === 0 && (
                <Alert severity="info">
                    You have not submitted any repair requests.
                </Alert>
            )}

            {repairs.map((repair) => (
                <Paper key={repair.id} elevation={3}
                    sx={{ p: 3, mb: 2, borderRadius: 2 }}>
                    <Typography variant="h6" fontWeight="bold">
                        {repair.issue_title}
                    </Typography>

                    <Typography color="text.secondary">
                        Product: {repair.product_name}
                    </Typography>

                    <Typography color="text.secondary">
                        Serial Number: {repair.serial_number}
                    </Typography>

                    <Typography sx={{ mt: 1 }}>
                        {repair.issue_description}
                    </Typography>

                    <Typography variant="body2" sx={{ mt: 1 }}>
                        Technician: {repair.technician_name || 'Not assigned'}
                    </Typography>

                    <Chip
                        label={repair.status.replace('_', ' ')}
                        color={getStatusColor(repair.status)}
                        size="small"
                        sx={{ mt: 2 }}
                    />

                    <Button
                        component={RouterLink}
                        to={`/customer/repairs/${repair.id}/history`}
                        variant="outlined"
                        sx={{ mt: 2, ml: 2 }}
                    >
                        View History
                    </Button>
                </Paper>
            ))}
        </Box>
    );
}

export default MyRepairs;
