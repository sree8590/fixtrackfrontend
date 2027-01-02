
import {
    Box,
    Typography,
    Avatar,
    Divider,
    IconButton,
    Tooltip,
    Stack
} from '@mui/material';

import {
    DashboardRounded,
    BuildRounded,
    PeopleAltRounded,
    Inventory2Rounded,
    LogoutRounded,
    AdminPanelSettingsRounded
} from '@mui/icons-material';

import {
    Outlet,
    useNavigate,
    useLocation
} from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';


function AdminLayout() {
    const { user, logout } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        {
            title: 'Dashboard',
            path: '/admin',
            icon: <DashboardRounded />
        },
        {
            title: 'Manage Repairs',
            path: '/admin/repairs',
            icon: <BuildRounded />
        },
        {
            title: 'Manage Users',
            path: '/admin/users',
            icon: <PeopleAltRounded />
        }
    ];

    const isActive = (path) => {
        if (path === '/admin') {
            return location.pathname === '/admin';
        }

        return location.pathname === path ||
            location.pathname.startsWith(`${path}/`);
    };

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F7F5FC' }}>

            {/* Sidebar */}
            <Box
                sx={{
                    width: 250,
                    bgcolor: '#FFFFFF',
                    borderRight: '1px solid #EEEAF4',
                    display: { xs: 'none', md: 'flex' },
                    flexDirection: 'column',
                    position: 'fixed',
                    top: 0,
                    bottom: 0,
                    left: 0,
                    zIndex: 1100
                }}
            >

                {/* Logo */}
                <Box sx={{ p: 3 }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: 2,
                                bgcolor: '#7651B5',
                                color: '#FFFFFF',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <Inventory2Rounded />
                        </Box>

                        <Box>
                            <Typography fontWeight={800} fontSize="1.2rem">
                                FixTrack
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Admin Portal
                            </Typography>
                        </Box>
                    </Stack>
                </Box>

                <Divider />

                {/* Navigation */}
                <Box sx={{ px: 2, py: 3, flexGrow: 1 }}>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        fontWeight={700}
                        sx={{ px: 1.5, mb: 2, display: 'block' }}
                    >
                        ADMIN MENU
                    </Typography>

                    <Stack spacing={1}>
                        {menuItems.map((item) => {
                            const active = isActive(item.path);

                            return (
                                <Box
                                    key={item.path}
                                    onClick={() => navigate(item.path)}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1.5,
                                        px: 2,
                                        py: 1.5,
                                        borderRadius: 2,
                                        cursor: 'pointer',
                                        color: active ? '#7651B5' : '#777080',
                                        bgcolor: active ? '#F0EAF9' : 'transparent',
                                        fontWeight: active ? 700 : 500,
                                        transition: 'all 0.2s',
                                        '&:hover': {
                                            bgcolor: '#F0EAF9',
                                            color: '#7651B5'
                                        }
                                    }}
                                >
                                    {item.icon}

                                    <Typography
                                        fontWeight={active ? 700 : 500}
                                        fontSize="0.95rem"
                                    >
                                        {item.title}
                                    </Typography>
                                </Box>
                            );
                        })}
                    </Stack>
                </Box>

                {/* Admin Profile */}
                <Box sx={{ p: 2 }}>
                    <Divider sx={{ mb: 2 }} />

                    <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="center"
                    >
                        <Avatar
                            sx={{
                                bgcolor: '#7651B5',
                                width: 40,
                                height: 40
                            }}
                        >
                            <AdminPanelSettingsRounded />
                        </Avatar>

                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                            <Typography fontWeight={700} noWrap>
                                {user?.first_name || user?.username || 'Admin'}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Administrator
                            </Typography>
                        </Box>

                        <Tooltip title="Logout">
                            <IconButton
                                onClick={handleLogout}
                                sx={{ color: '#D95365' }}
                            >
                                <LogoutRounded />
                            </IconButton>
                        </Tooltip>
                    </Stack>
                </Box>
            </Box>

            {/* Main Content */}
            <Box
                sx={{
                    flexGrow: 1,
                    ml: { xs: 0, md: '250px' },
                    minWidth: 0
                }}
            >
                {/* Header */}
                <Box
                    sx={{
                        height: 75,
                        bgcolor: '#FFFFFF',
                        borderBottom: '1px solid #EEEAF4',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        px: { xs: 2, md: 4 }
                    }}
                >
                    <Box>
                        <Typography variant="h6" fontWeight={700}>
                            Admin Workspace
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                            Manage your FixTrack platform
                        </Typography>
                    </Box>

                    <Avatar
                        sx={{
                            bgcolor: '#F0EAF9',
                            color: '#7651B5'
                        }}
                    >
                        <AdminPanelSettingsRounded />
                    </Avatar>
                </Box>

                {/* Page Content */}
                <Box sx={{ p: { xs: 2, md: 4 } }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}

export default AdminLayout;
