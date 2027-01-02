
import { useEffect, useState } from 'react';

import {
    Box,
    Typography,
    Paper,
    CircularProgress,
    Alert,
    Button,
    Chip,
    Stack
} from '@mui/material';

import {
    Inventory2Rounded,
    BuildRounded,
    CheckCircleRounded,
    ArrowForwardRounded,
    ShoppingBagRounded,
    HandymanRounded
} from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';

import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

function CustomerDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [repairs, setRepairs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productResponse, repairResponse] = await Promise.all([
                    api.get('products/'),
                    api.get('repairs/')
                ]);

                setProducts(productResponse.data);
                setRepairs(repairResponse.data);
            } catch (err) {
                console.error('Dashboard Error:', err);
                setError('Unable to load dashboard details.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const activeRepairs = repairs.filter(
        repair => ['PENDING', 'ASSIGNED', 'IN_PROGRESS'].includes(repair.status)
    ).length;

    const completedRepairs = repairs.filter(
        repair => repair.status === 'COMPLETED'
    ).length;

    const getStatusColor = (status) => {
        switch (status) {
            case 'COMPLETED':
                return 'success';
            case 'IN_PROGRESS':
                return 'secondary';
            case 'ASSIGNED':
                return 'info';
            case 'PENDING':
                return 'warning';
            case 'CANCELLED':
                return 'error';
            default:
                return 'default';
        }
    };

    const statCards = [
        {
            title: 'Registered Products',
            value: products.length,
            icon: <Inventory2Rounded />,
            color: '#7651B5',
            background: '#F0EAF9',
            description: 'Products registered'
        },
        {
            title: 'Active Repairs',
            value: activeRepairs,
            icon: <BuildRounded />,
            color: '#D99736',
            background: '#FFF3DD',
            description: 'Repairs currently active'
        },
        {
            title: 'Completed Repairs',
            value: completedRepairs,
            icon: <CheckCircleRounded />,
            color: '#299D73',
            background: '#E2F5EC',
            description: 'Successfully completed'
        }
    ];

    const recentRepairs = [...repairs]
        .sort((a, b) =>
            new Date(b.requested_at) - new Date(a.requested_at)
        )
        .slice(0, 4);

    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: '100%',
                minWidth: 0,
                boxSizing: 'border-box',
                p: { xs: 1, sm: 2 },
                overflowX: 'clip'
            }}
        >
            {/* Welcome Section */}
            <Paper
                sx={{
                    p: { xs: 2.5, sm: 4 },
                    mb: 4,
                    borderRadius: 4,
                    background: 'linear-gradient(120deg, #7651B5, #56358F)',
                    color: '#FFFFFF',
                    position: 'relative',
                    overflow: 'hidden',
                    width: '100%',
                    boxSizing: 'border-box'
                }}
            >
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography
                        sx={{
                            fontSize: 13,
                            color: '#E8DDF8',
                            mb: 1,
                            fontWeight: 600
                        }}
                    >
                        CUSTOMER WORKSPACE
                    </Typography>

                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            mb: 1,
                            fontSize: { xs: 23, sm: 32 },
                            overflowWrap: 'anywhere'
                        }}
                    >
                        Welcome back, {user?.first_name || user?.username}!
                    </Typography>

                    <Typography
                        sx={{
                            color: '#E8DDF8',
                            fontSize: 14,
                            mb: 3
                        }}
                    >
                        Manage your products, track repairs and keep your
                        warranties organized with FixTrack.
                    </Typography>

                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={2}
                        alignItems="flex-start"
                    >
                        <Button
                            variant="contained"
                            onClick={() => navigate('/customer/products')}
                            endIcon={<ArrowForwardRounded />}
                            sx={{
                                backgroundColor: '#FFFFFF',
                                color: '#7651B5',
                                '&:hover': {
                                    backgroundColor: '#F0EAF9'
                                }
                            }}
                        >
                            View My Products
                        </Button>

                        <Button
                            variant="outlined"
                            onClick={() => navigate('/customer/repairs')}
                            sx={{
                                borderColor: '#D9C9F1',
                                color: '#FFFFFF',
                                '&:hover': {
                                    borderColor: '#FFFFFF',
                                    backgroundColor: 'rgba(255,255,255,0.1)'
                                }
                            }}
                        >
                            Track Repairs
                        </Button>
                    </Stack>
                </Box>

                <Box
                    sx={{
                        position: 'absolute',
                        right: -35,
                        bottom: -65,
                        opacity: 0.12,
                        transform: 'rotate(-20deg)',
                        pointerEvents: 'none'
                    }}
                >
                    <HandymanRounded sx={{ fontSize: 240 }} />
                </Box>
            </Paper>

            {/* Loading */}
            {loading && (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        py: 8
                    }}
                >
                    <CircularProgress color="primary" />
                </Box>
            )}

            {/* Error */}
            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            {!loading && !error && (
                <Box sx={{ width: '100%', minWidth: 0 }}>

                    {/* Statistics */}
                    <Box sx={{ mb: 4, width: '100%', minWidth: 0 }}>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 700,
                                mb: 2,
                                color: '#29213A'
                            }}
                        >
                            Account Overview
                        </Typography>

                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: 'minmax(0, 1fr)',
                                    sm: 'repeat(2, minmax(0, 1fr))',
                                    md: 'repeat(3, minmax(0, 1fr))'
                                },
                                gap: 3,
                                width: '100%',
                                minWidth: 0
                            }}
                        >
                            {statCards.map((card) => (
                                <Paper
                                    key={card.title}
                                    sx={{
                                        p: 3,
                                        borderRadius: 3,
                                        minWidth: 0,
                                        minHeight: 175,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        transition: '0.2s',
                                        '&:hover': {
                                            transform: 'translateY(-3px)',
                                            boxShadow: '0 8px 25px rgba(54,35,91,0.09)'
                                        }
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: 1
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                color: '#777080',
                                                fontSize: 14,
                                                fontWeight: 600
                                            }}
                                        >
                                            {card.title}
                                        </Typography>

                                        <Box
                                            sx={{
                                                width: 44,
                                                height: 44,
                                                flexShrink: 0,
                                                borderRadius: 2,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                backgroundColor: card.background,
                                                color: card.color
                                            }}
                                        >
                                            {card.icon}
                                        </Box>
                                    </Box>

                                    <Box>
                                        <Typography
                                            variant="h3"
                                            sx={{
                                                fontWeight: 800,
                                                color: '#29213A',
                                                mb: 0.5
                                            }}
                                        >
                                            {card.value}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 12,
                                                color: '#91899E'
                                            }}
                                        >
                                            {card.description}
                                        </Typography>
                                    </Box>
                                </Paper>
                            ))}
                        </Box>
                    </Box>

                    {/* Recent Repairs */}
                    <Paper
                        sx={{
                            display: 'block',
                            width: '100%',
                            maxWidth: '100%',
                            minWidth: 0,
                            boxSizing: 'border-box',
                            p: { xs: 2, sm: 3 },
                            mb: 3,
                            borderRadius: 3,
                            overflow: 'hidden'
                        }}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                mb: 3,
                                gap: 2,
                                minWidth: 0
                            }}
                        >
                            <Box sx={{ minWidth: 0 }}>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 700,
                                        color: '#29213A'
                                    }}
                                >
                                    Recent Repairs
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 13,
                                        color: '#91899E'
                                    }}
                                >
                                    Track the latest repair requests
                                </Typography>
                            </Box>

                            <Button
                                endIcon={<ArrowForwardRounded />}
                                onClick={() => navigate('/customer/repairs')}
                                sx={{ whiteSpace: 'nowrap' }}
                            >
                                View All
                            </Button>
                        </Box>

                        {repairs.length === 0 ? (
                            <Box sx={{ textAlign: 'center', py: 5 }}>
                                <ShoppingBagRounded
                                    sx={{
                                        fontSize: 45,
                                        color: '#C7B8DC',
                                        mb: 1
                                    }}
                                />

                                <Typography sx={{ color: '#777080' }}>
                                    No repair requests yet.
                                </Typography>
                            </Box>
                        ) : (
                            <Stack spacing={2} sx={{ width: '100%', minWidth: 0 }}>
                                {recentRepairs.map((repair) => (
                                    <Box
                                        key={repair.id}
                                        sx={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: 2,
                                            p: 2,
                                            width: '100%',
                                            minWidth: 0,
                                            boxSizing: 'border-box',
                                            border: '1px solid #EEEAF4',
                                            borderRadius: 2
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                gap: 2,
                                                alignItems: 'center',
                                                minWidth: 0,
                                                flex: '1 1 180px'
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 42,
                                                    height: 42,
                                                    flexShrink: 0,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    borderRadius: 2,
                                                    backgroundColor: '#F0EAF9',
                                                    color: '#7651B5'
                                                }}
                                            >
                                                <BuildRounded />
                                            </Box>

                                            <Box sx={{ minWidth: 0 }}>
                                                <Typography
                                                    sx={{
                                                        fontWeight: 700,
                                                        fontSize: 14,
                                                        color: '#29213A',
                                                        overflowWrap: 'anywhere'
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
                                                    {repair.product_name}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            alignItems="center"
                                            flexWrap="wrap"
                                            useFlexGap
                                        >
                                            <Chip
                                                label={repair.status.replace('_', ' ')}
                                                color={getStatusColor(repair.status)}
                                                size="small"
                                            />

                                            <Button
                                                size="small"
                                                onClick={() =>
                                                    navigate(
                                                        `/customer/repairs/${repair.id}/history`
                                                    )
                                                }
                                            >
                                                History
                                            </Button>
                                        </Stack>
                                    </Box>
                                ))}
                            </Stack>
                        )}
                    </Paper>
                </Box>
            )}
        </Box>
    );
}

export default CustomerDashboard;
