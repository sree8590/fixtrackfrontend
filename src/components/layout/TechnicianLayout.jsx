
import {
    Box,
    Typography,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    Avatar
} from '@mui/material';

import {
    DashboardRounded,
    BuildRounded,
    HandymanRounded,
    LogoutRounded
} from '@mui/icons-material';

import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function TechnicianLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        {
            label: 'Dashboard',
            path: '/technician',
            icon: <DashboardRounded />
        },
        {
            label: 'My Repairs',
            path: '/technician/repairs',
            icon: <BuildRounded />
        }
    ];

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F7F5FC' }}>

            {/* Sidebar */}
            <Box
                sx={{
                    width: 250,
                    bgcolor: '#FFFFFF',
                    borderRight: '1px solid #EEEAF4',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'fixed',
                    height: '100vh',
                    zIndex: 1200
                }}
            >
                {/* Logo */}
                <Box sx={{ px: 3, py: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar
                            sx={{
                                bgcolor: '#7651B5',
                                width: 42,
                                height: 42,
                                borderRadius: 2
                            }}
                        >
                            <HandymanRounded />
                        </Avatar>

                        <Box>
                            <Typography fontWeight={800} fontSize={21} color="#29213A">
                                FixTrack
                            </Typography>
                            <Typography fontSize={11} color="#91899E">
                                TECHNICIAN PORTAL
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                <Divider sx={{ borderColor: '#EEEAF4' }} />

                {/* Navigation */}
                <Box sx={{ px: 2, py: 3, flexGrow: 1 }}>
                    <Typography
                        sx={{
                            px: 1.5,
                            mb: 1.5,
                            fontSize: 11,
                            fontWeight: 700,
                            color: '#91899E',
                            letterSpacing: 1
                        }}
                    >
                        WORKSPACE
                    </Typography>

                    <List disablePadding>
                        {menuItems.map((item) => {
                            const active =
                                item.path === '/technician'
                                    ? location.pathname === '/technician'
                                    : location.pathname.startsWith(item.path);

                            return (
                                <ListItemButton
                                    key={item.path}
                                    onClick={() => navigate(item.path)}
                                    sx={{
                                        borderRadius: 2,
                                        mb: 0.8,
                                        py: 1.3,
                                        color: active ? '#7651B5' : '#777080',
                                        bgcolor: active ? '#F0EAF9' : 'transparent',
                                        '&:hover': {
                                            bgcolor: '#F0EAF9',
                                            color: '#7651B5'
                                        }
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            minWidth: 40,
                                            color: 'inherit'
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>

                                    <ListItemText
                                        primary={item.label}
                                        primaryTypographyProps={{
                                            fontSize: 14,
                                            fontWeight: active ? 700 : 500
                                        }}
                                    />
                                </ListItemButton>
                            );
                        })}
                    </List>
                </Box>

                {/* User Profile */}
                <Box sx={{ p: 2, borderTop: '1px solid #EEEAF4' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                        <Avatar
                            sx={{
                                bgcolor: '#EDE5FA',
                                color: '#7651B5',
                                fontWeight: 700
                            }}
                        >
                            {(user?.first_name || user?.username || 'T')
                                .charAt(0)
                                .toUpperCase()}
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                            <Typography
                                fontSize={13}
                                fontWeight={700}
                                color="#29213A"
                                noWrap
                            >
                                {user?.first_name || user?.username || 'Technician'}
                            </Typography>

                            <Typography fontSize={11} color="#91899E">
                                Technician
                            </Typography>
                        </Box>
                    </Box>

                    <ListItemButton
                        onClick={handleLogout}
                        sx={{
                            borderRadius: 2,
                            color: '#D95365',
                            py: 1,
                            '&:hover': {
                                bgcolor: '#FCE8EB'
                            }
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                            <LogoutRounded />
                        </ListItemIcon>

                        <ListItemText
                            primary="Logout"
                            primaryTypographyProps={{
                                fontSize: 14,
                                fontWeight: 600
                            }}
                        />
                    </ListItemButton>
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
                        height: 75,
                        bgcolor: '#FFFFFF',
                        borderBottom: '1px solid #EEEAF4',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        px: 4
                    }}
                >
                    <Typography fontSize={20} fontWeight={700} color="#29213A">
                        Technician Workspace
                    </Typography>

                    <Typography fontSize={13} color="#777080">
                        Welcome, {user?.first_name || user?.username || 'Technician'}
                    </Typography>
                </Box>

                {/* Page Content */}
                <Box sx={{ p: { xs: 2, md: 4 } }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}

export default TechnicianLayout;
