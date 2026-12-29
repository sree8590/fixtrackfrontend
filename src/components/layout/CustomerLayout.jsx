
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box
} from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function CustomerLayout() {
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
                        FixTrack
                    </Typography>

                    <Button color="inherit" onClick={() => navigate('/customer')}>
                        Dashboard
                    </Button>

                    <Button color="inherit" onClick={() => navigate('/customer/products')}>
                        My Products
                    </Button>

                    <Button color="inherit" onClick={() => navigate('/customer/repairs')}>
                        My Repairs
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

export default CustomerLayout;
