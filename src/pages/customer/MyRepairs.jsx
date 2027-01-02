
import { useEffect, useState } from 'react';

import {
    Box,
    Typography,
    Paper,
    Card,
    CardContent,
    CircularProgress,
    Alert,
    Chip,
    Button,
    TextField,
    MenuItem,
    Grid,
    Stack,
    Divider
} from '@mui/material';

import {
    BuildRounded,
    AddCircleOutlineRounded,
    Inventory2Rounded,
    PersonRounded,
    HistoryRounded,
    SendRounded,
    AssignmentRounded
} from '@mui/icons-material';

import { Link as RouterLink } from 'react-router-dom';

import api from '../../services/api';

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

            setError('');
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
            case 'PENDING':
                return 'warning';

            case 'ASSIGNED':
                return 'info';

            case 'IN_PROGRESS':
                return 'primary';

            case 'COMPLETED':
                return 'success';

            case 'CANCELLED':
                return 'error';

            default:
                return 'default';
        }
    };

    const activeRepairs = repairs.filter(
        (repair) =>
            ['PENDING', 'ASSIGNED', 'IN_PROGRESS'].includes(repair.status)
    ).length;

    const completedRepairs = repairs.filter(
        (repair) => repair.status === 'COMPLETED'
    ).length;

    return (
        <Box sx={{ p: { xs: 2, md: 3 } }}>

            {/* Page Heading */}
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 800,
                        color: '#29213A',
                        mb: 1
                    }}
                >
                    My Repair Requests
                </Typography>

                <Typography
                    sx={{
                        color: '#91899E',
                        fontSize: 14
                    }}
                >
                    Submit repair requests and track the progress of your products.
                </Typography>
            </Box>

            {/* Summary Cards */}
            {!loading && !error && (
                <Grid container spacing={2.5} sx={{ mb: 4 }}>

                    <Grid item xs={12} sm={4}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.5,
                                borderRadius: 3,
                                border: '1px solid #EEEAF4',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                backgroundColor: '#FFFFFF'
                            }}
                        >
                            <Box
                                sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: 2.5,
                                    backgroundColor: '#F0EAF9',
                                    color: '#7651B5',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <AssignmentRounded />
                            </Box>

                            <Box>
                                <Typography sx={{ color: '#91899E', fontSize: 13 }}>
                                    Total Requests
                                </Typography>

                                <Typography variant="h5" sx={{ fontWeight: 800, color: '#29213A' }}>
                                    {repairs.length}
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.5,
                                borderRadius: 3,
                                border: '1px solid #EEEAF4',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                backgroundColor: '#FFFFFF'
                            }}
                        >
                            <Box
                                sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: 2.5,
                                    backgroundColor: '#FFF5E5',
                                    color: '#E6A23C',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <BuildRounded />
                            </Box>

                            <Box>
                                <Typography sx={{ color: '#91899E', fontSize: 13 }}>
                                    Active Repairs
                                </Typography>

                                <Typography variant="h5" sx={{ fontWeight: 800, color: '#29213A' }}>
                                    {activeRepairs}
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.5,
                                borderRadius: 3,
                                border: '1px solid #EEEAF4',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                backgroundColor: '#FFFFFF'
                            }}
                        >
                            <Box
                                sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: 2.5,
                                    backgroundColor: '#E6F5EE',
                                    color: '#2E9D72',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <AssignmentRounded />
                            </Box>

                            <Box>
                                <Typography sx={{ color: '#91899E', fontSize: 13 }}>
                                    Completed Repairs
                                </Typography>

                                <Typography variant="h5" sx={{ fontWeight: 800, color: '#29213A' }}>
                                    {completedRepairs}
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>

                </Grid>
            )}

            {/* Notifications */}
            {message && (
                <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                    {message}
                </Alert>
            )}

            {error && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                    {error}
                </Alert>
            )}

            {/* New Repair Request Form */}
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2.5, md: 3.5 },
                    mb: 4,
                    borderRadius: 3,
                    border: '1px solid #EEEAF4',
                    backgroundColor: '#FFFFFF'
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.5}
                    sx={{ mb: 1 }}
                >
                    <Box
                        sx={{
                            width: 42,
                            height: 42,
                            borderRadius: 2,
                            backgroundColor: '#F0EAF9',
                            color: '#7651B5',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <AddCircleOutlineRounded />
                    </Box>

                    <Box>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 750, color: '#29213A' }}
                        >
                            Submit a New Repair Request
                        </Typography>

                        <Typography sx={{ fontSize: 13, color: '#91899E' }}>
                            Tell us about the issue with your product.
                        </Typography>
                    </Box>
                </Stack>

                <Divider sx={{ my: 2.5, borderColor: '#EEEAF4' }} />

                <Box component="form" onSubmit={handleSubmit}>

                    <Grid container spacing={2.5}>

                        <Grid item xs={12}>
                            <TextField
                                select
                                label="Select Product"
                                fullWidth
                                value={product}
                                onChange={(e) => setProduct(e.target.value)}
                                required
                                disabled={products.length === 0}
                                helperText={
                                    products.length === 0
                                        ? 'Register a product before submitting a repair request.'
                                        : 'Choose the product that needs repair.'
                                }
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2
                                    }
                                }}
                            >
                                {products.map((item) => (
                                    <MenuItem key={item.id} value={item.id}>
                                        {item.product_name} - {item.serial_number}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                label="Issue Title"
                                fullWidth
                                value={issueTitle}
                                onChange={(e) => setIssueTitle(e.target.value)}
                                required
                                placeholder="Example: Laptop not charging"
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2
                                    }
                                }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                label="Issue Description"
                                fullWidth
                                multiline
                                rows={4}
                                value={issueDescription}
                                onChange={(e) => setIssueDescription(e.target.value)}
                                required
                                placeholder="Describe the problem you are experiencing..."
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        borderRadius: 2
                                    }
                                }}
                            />
                        </Grid>

                    </Grid>

                    <Box sx={{ mt: 2.5 }}>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={submitting || products.length === 0}
                            startIcon={<SendRounded />}
                            sx={{
                                backgroundColor: '#7651B5',
                                borderRadius: 2,
                                px: 3,
                                py: 1.2,
                                fontWeight: 700,
                                '&:hover': {
                                    backgroundColor: '#59398F'
                                }
                            }}
                        >
                            {submitting ? 'Submitting...' : 'Submit Repair Request'}
                        </Button>
                    </Box>

                </Box>
            </Paper>

            {/* Existing Repair Requests */}
            <Box sx={{ mb: 2 }}>
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 750,
                        color: '#29213A',
                        mb: 0.5
                    }}
                >
                    Existing Repair Requests
                </Typography>

                <Typography sx={{ color: '#91899E', fontSize: 13 }}>
                    Monitor the status of your submitted repair requests.
                </Typography>
            </Box>

            {/* Loading */}
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                    <CircularProgress sx={{ color: '#7651B5' }} />
                </Box>
            )}

            {/* Empty State */}
            {!loading && !error && repairs.length === 0 && (
                <Paper
                    elevation={0}
                    sx={{
                        p: 5,
                        textAlign: 'center',
                        borderRadius: 3,
                        border: '1px dashed #D5C8E8',
                        backgroundColor: '#FFFFFF'
                    }}
                >
                    <BuildRounded
                        sx={{ fontSize: 55, color: '#B9A5D8', mb: 2 }}
                    />

                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, color: '#29213A', mb: 1 }}
                    >
                        No Repair Requests Yet
                    </Typography>

                    <Typography sx={{ color: '#91899E', fontSize: 14 }}>
                        Your submitted repair requests will appear here.
                    </Typography>
                </Paper>
            )}

            {/* Repair Cards */}
            {!loading && repairs.length > 0 && (
                <Grid container spacing={2.5}>

                    {repairs.map((repair) => (
                        <Grid item xs={12} md={6} key={repair.id}>

                            <Card
                                elevation={0}
                                sx={{
                                    height: '100%',
                                    borderRadius: 3,
                                    border: '1px solid #EEEAF4',
                                    backgroundColor: '#FFFFFF',
                                    transition: 'all 0.25s ease',

                                    '&:hover': {
                                        transform: 'translateY(-3px)',
                                        boxShadow: '0 10px 25px rgba(41,33,58,0.07)',
                                        borderColor: '#D5C8E8'
                                    }
                                }}
                            >
                                <CardContent sx={{ p: 3 }}>

                                    {/* Repair Header */}
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="flex-start"
                                        spacing={1}
                                        sx={{ mb: 2 }}
                                    >
                                        <Box sx={{ minWidth: 0 }}>
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    fontWeight: 750,
                                                    color: '#29213A',
                                                    fontSize: 17,
                                                    mb: 0.5
                                                }}
                                            >
                                                {repair.issue_title}
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: 12,
                                                    color: '#91899E'
                                                }}
                                            >
                                                Repair Request #{repair.id}
                                            </Typography>
                                        </Box>

                                        <Chip
                                            label={repair.status.replaceAll('_', ' ')}
                                            color={getStatusColor(repair.status)}
                                            size="small"
                                            sx={{
                                                fontWeight: 700,
                                                borderRadius: 1.5
                                            }}
                                        />
                                    </Stack>

                                    <Divider sx={{ borderColor: '#EEEAF4', mb: 2 }} />

                                    {/* Product Details */}
                                    <Stack spacing={1.5}>

                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1}
                                        >
                                            <Inventory2Rounded
                                                sx={{ fontSize: 18, color: '#7651B5' }}
                                            />

                                            <Typography sx={{ fontSize: 13, color: '#777080' }}>
                                                Product:
                                                <Box
                                                    component="span"
                                                    sx={{ color: '#29213A', fontWeight: 600, ml: 0.5 }}
                                                >
                                                    {repair.product_name}
                                                </Box>
                                            </Typography>
                                        </Stack>

                                        <Typography sx={{ fontSize: 13, color: '#777080' }}>
                                            Serial Number:
                                            <Box
                                                component="span"
                                                sx={{ color: '#4E465B', fontWeight: 600, ml: 0.5 }}
                                            >
                                                {repair.serial_number}
                                            </Box>
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 13,
                                                color: '#777080',
                                                lineHeight: 1.7
                                            }}
                                        >
                                            {repair.issue_description}
                                        </Typography>

                                    </Stack>

                                    {/* Technician Details */}
                                    <Box
                                        sx={{
                                            mt: 2.5,
                                            p: 1.8,
                                            borderRadius: 2,
                                            backgroundColor: '#FAF8FD'
                                        }}
                                    >
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1}
                                        >
                                            <PersonRounded
                                                sx={{ fontSize: 19, color: '#7651B5' }}
                                            />

                                            <Box>
                                                <Typography
                                                    sx={{ fontSize: 11, color: '#91899E' }}
                                                >
                                                    Assigned Technician
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        fontSize: 13,
                                                        fontWeight: 700,
                                                        color: '#29213A'
                                                    }}
                                                >
                                                    {repair.technician_name || 'Not assigned yet'}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </Box>

                                    {/* History Button */}
                                    <Button
                                        component={RouterLink}
                                        to={`/customer/repairs/${repair.id}/history`}
                                        variant="outlined"
                                        fullWidth
                                        startIcon={<HistoryRounded />}
                                        sx={{
                                            mt: 2.5,
                                            py: 1,
                                            borderRadius: 2,
                                            borderColor: '#D5C8E8',
                                            color: '#7651B5',
                                            fontWeight: 700,

                                            '&:hover': {
                                                backgroundColor: '#F0EAF9',
                                                borderColor: '#7651B5'
                                            }
                                        }}
                                    >
                                        View Repair History
                                    </Button>

                                </CardContent>
                            </Card>

                        </Grid>
                    ))}

                </Grid>
            )}

        </Box>
    );
}

export default MyRepairs;
