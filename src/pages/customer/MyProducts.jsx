
import { useEffect, useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    CircularProgress,
    Alert,
    Chip
} from '@mui/material';
import api from '../../services/api';

function MyProducts() {
    const [products, setProducts] = useState([]);
    const [warranties, setWarranties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productResponse, warrantyResponse] = await Promise.all([
                    api.get('products/'),
                    api.get('warranties/')
                ]);

                setProducts(productResponse.data);
                setWarranties(warrantyResponse.data);
            } catch (err) {
                console.error('Products Error:', err);
                setError('Unable to load registered products.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                My Products
            </Typography>

            <Typography color="text.secondary" mb={3}>
                View your registered products and warranty details.
            </Typography>

            {loading && <CircularProgress />}
            {error && <Alert severity="error">{error}</Alert>}

            {!loading && !error && products.length === 0 && (
                <Alert severity="info">
                    You have not registered any products yet.
                </Alert>
            )}

            <Grid container spacing={3}>
                {products.map((product) => {
                    const warranty = warranties.find(
                        (item) => item.product === product.id
                    );

                    return (
                        <Grid item xs={12} sm={6} md={4} key={product.id}>
                            <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
                                <Typography variant="h6" fontWeight="bold">
                                    {product.product_name}
                                </Typography>

                                <Typography color="text.secondary">
                                    Brand: {product.brand}
                                </Typography>

                                <Typography color="text.secondary">
                                    Model: {product.model_number}
                                </Typography>

                                <Typography color="text.secondary">
                                    Serial Number: {product.serial_number}
                                </Typography>

                                <Box sx={{ mt: 2 }}>
                                    <Typography fontWeight="bold">
                                        Warranty Details
                                    </Typography>

                                    {warranty ? (
                                        <>
                                            <Typography variant="body2">
                                                Purchase Date: {warranty.purchase_date}
                                            </Typography>

                                            <Typography variant="body2">
                                                Duration: {warranty.warranty_duration_months} months
                                            </Typography>

                                            <Typography variant="body2">
                                                Expiry Date: {warranty.expiry_date}
                                            </Typography>

                                            <Chip
                                                label={warranty.status}
                                                color={
                                                    warranty.status === 'Active'
                                                        ? 'success'
                                                        : 'error'
                                                }
                                                size="small"
                                                sx={{ mt: 1 }}
                                            />
                                        </>
                                    ) : (
                                        <Typography color="text.secondary">
                                            No warranty registered.
                                        </Typography>
                                    )}
                                </Box>
                            </Paper>
                        </Grid>
                    );
                })}
            </Grid>
        </Box>
    );
}

export default MyProducts;
