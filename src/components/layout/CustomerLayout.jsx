
import {
    Box,
    Typography,
    Button,
    Avatar,
    Divider,
    IconButton,
    Tooltip
} from '@mui/material';

import {
    DashboardRounded,
    Inventory2Rounded,
    BuildRounded,
    LogoutRounded,
    HandymanRounded
} from '@mui/icons-material';

import {
    NavLink,
    Outlet,
    useNavigate
} from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

const menuItems = [
    {
        title: 'Dashboard',
        path: '/customer',
        icon: <DashboardRounded />
    },
    {
        title: 'My Products',
        path: '/customer/products',
        icon: <Inventory2Rounded />
    },
    {
        title: 'My Repairs',
        path: '/customer/repairs',
        icon: <BuildRounded />
    }
];

function CustomerLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const displayName = user?.first_name || user?.username || 'Customer';

    return (
        <Box
            sx={{
                display: 'flex',
                minHeight: '100vh',
                backgroundColor: '#F7F5FC'
            }}
        >
            {/* Sidebar */}
            <Box
                sx={{
                    width: 250,
                    backgroundColor: '#FFFFFF',
                    borderRight: '1px solid #EEEAF4',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'fixed',
                    height: '100vh',
                    zIndex: 1200
                }}
            >
                {/* Logo */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        px: 3,
                        py: 3
                    }}
                >
                    <Box
                        sx={{
                            width: 42,
                            height: 42,
                            borderRadius: '12px',
                            backgroundColor: '#7651B5',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#FFFFFF'
                        }}
                    >
                        <HandymanRounded />
                    </Box>

                    <Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 800,
                                color: '#29213A',
                                lineHeight: 1.2
                            }}
                        >
                            FixTrack
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: 11,
                                color: '#91899E'
                            }}
                        >
                            Customer Portal
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ borderColor: '#EEEAF4' }} />

                {/* Navigation */}
                <Box sx={{ px: 2, py: 3, flexGrow: 1 }}>
                    <Typography
                        sx={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: '#A49BAF',
                            px: 1.5,
                            mb: 2,
                            letterSpacing: 1
                        }}
                    >
                        MAIN MENU
                    </Typography>

                    {menuItems.map((item) => (
                        <Button
                            key={item.path}
                            component={NavLink}
                            to={item.path}
                            fullWidth
                            startIcon={item.icon}
                            sx={{
                                justifyContent: 'flex-start',
                                px: 2,
                                py: 1.5,
                                mb: 1,
                                borderRadius: '10px',
                                color: '#777080',
                                fontWeight: 600,

                                '& .MuiButton-startIcon': {
                                    marginRight: 1.5
                                },

                                '&.active': {
                                    backgroundColor: '#F0EAF9',
                                    color: '#7651B5',
                                    fontWeight: 700
                                },

                                '&:hover': {
                                    backgroundColor: '#F7F3FC',
                                    color: '#7651B5'
                                }
                            }}
                        >
                            {item.title}
                        </Button>
                    ))}
                </Box>

                {/* User Profile */}
                <Box sx={{ p: 2 }}>
                    <Divider sx={{ mb: 2, borderColor: '#EEEAF4' }} />

                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            mb: 2
                        }}
                    >
                        <Avatar
                            sx={{
                                backgroundColor: '#7651B5',
                                width: 38,
                                height: 38,
                                fontWeight: 700
                            }}
                        >
                            {displayName.charAt(0).toUpperCase()}
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                            <Typography
                                sx={{
                                    fontSize: 13,
                                    fontWeight: 700,
                                    color: '#29213A'
                                }}
                                noWrap
                            >
                                {displayName}
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: 11,
                                    color: '#91899E'
                                }}
                            >
                                Customer
                            </Typography>
                        </Box>
                    </Box>

                    <Button
                        fullWidth
                        startIcon={<LogoutRounded />}
                        onClick={handleLogout}
                        sx={{
                            justifyContent: 'flex-start',
                            color: '#D95365',
                            py: 1,
                            borderRadius: 2,
                            '&:hover': {
                                backgroundColor: '#FCE8EB'
                            }
                        }}
                    >
                        Logout
                    </Button>
                </Box>
            </Box>

            {/* Main Content */}
            <Box
                sx={{
                    flexGrow: 1,
                    ml: '250px',
                    minWidth: 0
                }}
            >
                {/* Top Header */}
                <Box
                    sx={{
                        height: 70,
                        backgroundColor: '#FFFFFF',
                        borderBottom: '1px solid #EEEAF4',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        px: 4
                    }}
                >
                    <Typography
                        sx={{
                            fontWeight: 600,
                            color: '#777080',
                            fontSize: 14
                        }}
                    >
                        Customer Workspace
                    </Typography>

                    <Tooltip title="Your account">
                        <IconButton onClick={() => navigate('/customer')}>
                            <Avatar
                                sx={{
                                    width: 34,
                                    height: 34,
                                    backgroundColor: '#EDE5FA',
                                    color: '#7651B5',
                                    fontSize: 14,
                                    fontWeight: 700
                                }}
                            >
                                {displayName.charAt(0).toUpperCase()}
                            </Avatar>
                        </IconButton>
                    </Tooltip>
                </Box>

                {/* Page Content */}
                <Box sx={{ p: 3 }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}

export default CustomerLayout;
