
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box
} from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function AdminLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        FixTrack Admin
                    </Typography>

                    <Button color="inherit" onClick={() => navigate('/admin')}>
                        Dashboard
                    </Button>

                    <Button color="inherit" onClick={() => navigate('/admin/repairs')}>
                        Manage Repairs
                    </Button>

                    <Button color="inherit" onClick={() => navigate('/admin/users')}>
                        Manage Users
                    </Button>

                    <Typography sx={{ mx: 2 }}>
                        {user?.first_name || user?.username}
                    </Typography>

                    <Button color="inherit" onClick={handleLogout}>
                        Logout
                    </Button>
                </Toolbar>
            </AppBar>

            <Box>
                <Outlet />
            </Box>
        </>
    );
}

export default AdminLayout;
