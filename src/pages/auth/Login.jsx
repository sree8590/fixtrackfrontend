
import { useState } from 'react';
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    Alert
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('accounts/login/', {
                username,
                password
            });

            const { access, refresh, user } = response.data;

            login(user, access, refresh);

            if (user.role === 'ADMIN') {
                navigate('/admin');
            } else if (user.role === 'TECHNICIAN') {
                navigate('/technician');
            } else {
                navigate('/customer');
            }

        } catch (err) {
            console.log('Login Error:', err);
            console.log('Error Response:', err.response?.data);

            setError(
                err.response?.data?.detail ||
                err.message ||
                'Login failed.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#f4f6f9',
                p: 2
            }}
        >
            <Paper
                elevation={4}
                sx={{
                    width: '100%',
                    maxWidth: 420,
                    p: 4,
                    borderRadius: 3
                }}
            >
                <Typography variant="h4" fontWeight="bold" textAlign="center">
                    FixTrack
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    textAlign="center"
                    sx={{ mt: 1, mb: 3 }}
                >
                    Product Warranty & Repair Management
                </Typography>

                <Typography variant="h5" fontWeight="bold" mb={2}>
                    Login
                </Typography>

                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                <Box component="form" onSubmit={handleLogin}>
                    <TextField
                        label="Username"
                        fullWidth
                        margin="normal"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <TextField
                        label="Password"
                        type="password"
                        fullWidth
                        margin="normal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={loading}
                        sx={{ mt: 3, py: 1.3 }}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </Button>
                </Box>

                <Typography textAlign="center" mt={3}>
                    Don't have an account?{' '}
                    <Link to="/register">Register</Link>
                </Typography>
            </Paper>
        </Box>
    );
}

export default Login;
