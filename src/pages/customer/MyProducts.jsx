
import { useEffect, useState } from 'react';

import {
    Box,
    Typography,
    Paper,
    Button,
    Grid,
    Chip,
    CircularProgress,
    Alert,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Stack,
    Divider
} from '@mui/material';

import {
    AddRounded,
    Inventory2Rounded,
    ShieldRounded,
    CalendarMonthRounded,
    CloseRounded
} from '@mui/icons-material';

import api from '../../services/api';


function MyProducts() {

    const [products, setProducts] = useState([]);
    const [warranties, setWarranties] = useState([]);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const [openDialog, setOpenDialog] = useState(false);

    const [formData, setFormData] = useState({
        product_name: '',
        brand: '',
        model_number: '',
        serial_number: '',
        purchase_date: '',
        warranty_duration_months: ''
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            setError('');

            const [productResponse, warrantyResponse] = await Promise.all([
                api.get('products/'),
                api.get('warranties/')
            ]);

            setProducts(
                Array.isArray(productResponse.data)
                    ? productResponse.data
                    : productResponse.data.results || []
            );

            setWarranties(
                Array.isArray(warrantyResponse.data)
                    ? warrantyResponse.data
                    : warrantyResponse.data.results || []
            );

        } catch (err) {
            console.error(err);
            setError('Unable to load your products. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

    const resetForm = () => {
        setFormData({
            product_name: '',
            brand: '',
            model_number: '',
            serial_number: '',
            purchase_date: '',
            warranty_duration_months: ''
        });
    };

    const handleClose = () => {
        if (!submitting) {
            setOpenDialog(false);
            resetForm();
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setSubmitting(true);
        setError('');
        setMessage('');

        try {

            // Step 1: Create product
            const productResponse = await api.post('products/', {
                product_name: formData.product_name,
                brand: formData.brand,
                model_number: formData.model_number,
                serial_number: formData.serial_number
            });

            const newProduct = productResponse.data;

            // Step 2: Create warranty for the new product
            try {

                await api.post('warranties/', {
                    product: newProduct.id,
                    purchase_date: formData.purchase_date,
                    warranty_duration_months: Number(
                        formData.warranty_duration_months
                    )
                });

                setMessage('Product and warranty registered successfully!');

            } catch (warrantyError) {

                console.error(warrantyError);

                setMessage(
                    'Product registered, but warranty details could not be saved. Please try again.'
                );
            }

            setOpenDialog(false);
            resetForm();

            await fetchData();

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.serial_number?.[0] ||
                err.response?.data?.detail ||
                'Unable to register product. Please check the details and try again.'
            );

        } finally {
            setSubmitting(false);
        }
    };

    const activeWarranties = warranties.filter(
        warranty => warranty.status === 'Active'
    ).length;

    const getWarranty = (productId) => {
        return warranties.find(
            warranty => warranty.product === productId
        );
    };

    if (loading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="50vh"
            >
                <CircularProgress color="primary" />
            </Box>
        );
    }

    return (
        <Box sx={{ pb: 4 }}>

            {/* Page Heading */}
            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={2}
                mb={4}
            >
                <Box>
                    <Typography variant="h4" fontWeight={750}>
                        My Products
                    </Typography>

                    <Typography color="text.secondary" mt={1}>
                        Manage your registered products and warranty details.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddRounded />}
                    onClick={() => {
                        setError('');
                        setMessage('');
                        setOpenDialog(true);
                    }}
                >
                    Add New Product
                </Button>
            </Stack>

            {message && (
                <Alert
                    severity={
                        message.includes('could not be saved')
                            ? 'warning'
                            : 'success'
                    }
                    onClose={() => setMessage('')}
                    sx={{ mb: 3 }}
                >
                    {message}
                </Alert>
            )}

            {error && (
                <Alert
                    severity="error"
                    onClose={() => setError('')}
                    sx={{ mb: 3 }}
                >
                    {error}
                </Alert>
            )}

            {/* Summary Cards */}
            <Grid container spacing={3} mb={4}>

                <Grid item xs={12} sm={6}>
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2
                        }}
                    >
                        <Box
                            sx={{
                                bgcolor: '#F0EAF9',
                                color: '#7651B5',
                                p: 1.5,
                                borderRadius: 2
                            }}
                        >
                            <Inventory2Rounded />
                        </Box>

                        <Box>
                            <Typography color="text.secondary">
                                Total Products
                            </Typography>

                            <Typography variant="h4" fontWeight={750}>
                                {products.length}
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2
                        }}
                    >
                        <Box
                            sx={{
                                bgcolor: '#E6F5EE',
                                color: '#2E9D72',
                                p: 1.5,
                                borderRadius: 2
                            }}
                        >
                            <ShieldRounded />
                        </Box>

                        <Box>
                            <Typography color="text.secondary">
                                Active Warranties
                            </Typography>

                            <Typography variant="h4" fontWeight={750}>
                                {activeWarranties}
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>

            </Grid>

            {/* Product List */}
            <Typography variant="h6" fontWeight={700} mb={2}>
                Registered Products
            </Typography>

            {products.length === 0 ? (

                <Paper
                    sx={{
                        p: 5,
                        textAlign: 'center',
                        borderRadius: 3
                    }}
                >
                    <Inventory2Rounded
                        sx={{
                            fontSize: 50,
                            color: '#A58ACF',
                            mb: 2
                        }}
                    />

                    <Typography variant="h6" fontWeight={700}>
                        No Products Registered
                    </Typography>

                    <Typography color="text.secondary" mt={1} mb={3}>
                        Add your first product to manage its warranty and repairs.
                    </Typography>

                    <Button
                        variant="contained"
                        startIcon={<AddRounded />}
                        onClick={() => setOpenDialog(true)}
                    >
                        Add Your First Product
                    </Button>
                </Paper>

            ) : (

                <Grid container spacing={3}>

                    {products.map((product) => {

                        const warranty = getWarranty(product.id);

                        return (
                            <Grid item xs={12} md={6} lg={4} key={product.id}>

                                <Paper
                                    sx={{
                                        p: 3,
                                        borderRadius: 3,
                                        height: '100%',
                                        border: '1px solid #EEEAF4'
                                    }}
                                >

                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        mb={2}
                                    >
                                        <Box
                                            sx={{
                                                bgcolor: '#F0EAF9',
                                                color: '#7651B5',
                                                p: 1.2,
                                                borderRadius: 2
                                            }}
                                        >
                                            <Inventory2Rounded />
                                        </Box>

                                        {warranty && (
                                            <Chip
                                                label={warranty.status}
                                                color={
                                                    warranty.status === 'Active'
                                                        ? 'success'
                                                        : 'error'
                                                }
                                                size="small"
                                            />
                                        )}
                                    </Stack>

                                    <Typography variant="h6" fontWeight={700}>
                                        {product.product_name}
                                    </Typography>

                                    <Typography color="text.secondary" mb={2}>
                                        {product.brand} · {product.model_number}
                                    </Typography>

                                    <Divider sx={{ mb: 2 }} />

                                    <Stack spacing={1.5}>

                                        <Box>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                            >
                                                Serial Number
                                            </Typography>

                                            <Typography fontWeight={600}>
                                                {product.serial_number}
                                            </Typography>
                                        </Box>

                                        {warranty ? (
                                            <>
                                                <Box>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        Purchase Date
                                                    </Typography>

                                                    <Typography fontWeight={600}>
                                                        {warranty.purchase_date}
                                                    </Typography>
                                                </Box>

                                                <Box>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        Warranty Duration
                                                    </Typography>

                                                    <Typography fontWeight={600}>
                                                        {warranty.warranty_duration_months} months
                                                    </Typography>
                                                </Box>

                                                <Box>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        Warranty Expiry
                                                    </Typography>

                                                    <Typography fontWeight={600}>
                                                        {warranty.warranty_expiry_date}
                                                    </Typography>
                                                </Box>
                                            </>
                                        ) : (
                                            <Alert severity="warning">
                                                Warranty details not available.
                                            </Alert>
                                        )}

                                    </Stack>

                                </Paper>

                            </Grid>
                        );
                    })}

                </Grid>
            )}

            {/* Add Product Dialog */}
            <Dialog
                open={openDialog}
                onClose={handleClose}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontWeight: 700
                    }}
                >
                    Add New Product

                    <Button
                        color="inherit"
                        onClick={handleClose}
                        disabled={submitting}
                        sx={{ minWidth: 'auto' }}
                    >
                        <CloseRounded />
                    </Button>
                </DialogTitle>

                <Divider />

                <Box component="form" onSubmit={handleSubmit}>

                    <DialogContent>

                        <Typography fontWeight={700} mb={2}>
                            Product Information
                        </Typography>

                        <Stack spacing={2}>

                            <TextField
                                label="Product Name"
                                name="product_name"
                                value={formData.product_name}
                                onChange={handleChange}
                                required
                                fullWidth
                            />

                            <TextField
                                label="Brand"
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                required
                                fullWidth
                            />

                            <TextField
                                label="Model Number"
                                name="model_number"
                                value={formData.model_number}
                                onChange={handleChange}
                                required
                                fullWidth
                            />

                            <TextField
                                label="Serial Number"
                                name="serial_number"
                                value={formData.serial_number}
                                onChange={handleChange}
                                required
                                fullWidth
                            />

                        </Stack>

                        <Divider sx={{ my: 3 }} />

                        <Typography fontWeight={700} mb={2}>
                            Warranty Information
                        </Typography>

                        <Stack spacing={2}>

                            <TextField
                                label="Purchase Date"
                                name="purchase_date"
                                type="date"
                                value={formData.purchase_date}
                                onChange={handleChange}
                                required
                                fullWidth
                                slotProps={{
                                    inputLabel: { shrink: true }
                                }}
                            />

                            <TextField
                                label="Warranty Duration (Months)"
                                name="warranty_duration_months"
                                type="number"
                                value={formData.warranty_duration_months}
                                onChange={handleChange}
                                required
                                fullWidth
                                inputProps={{
                                    min: 1,
                                    step: 1
                                }}
                            />

                        </Stack>

                    </DialogContent>

                    <DialogActions sx={{ p: 3, pt: 0 }}>

                        <Button
                            onClick={handleClose}
                            color="inherit"
                            disabled={submitting}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            disabled={submitting}
                            startIcon={
                                submitting
                                    ? <CircularProgress size={18} color="inherit" />
                                    : <AddRounded />
                            }
                        >
                            {submitting ? 'Registering...' : 'Register Product'}
                        </Button>

                    </DialogActions>

                </Box>

            </Dialog>

        </Box>
    );
}

export default MyProducts;
