
import { useState } from 'react';

import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    Alert,
    InputAdornment,
    CircularProgress
} from '@mui/material';

import {
    PersonOutlineRounded,
    LockOutlined
} from '@mui/icons-material';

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
                'Login failed. Please check your credentials.'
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
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#F7F5FC',
                backgroundImage:
                    'radial-gradient(circle at top left, #EAE1F7 0%, transparent 35%)',
                p: 2
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    width: '100%',
                    maxWidth: 950,
                    display: 'flex',
                    overflow: 'hidden',
                    borderRadius: 4,
                    border: '1px solid #EEE8F5',
                    boxShadow: '0 15px 50px rgba(89, 57, 143, 0.10)',
                    flexDirection: { xs: 'column', md: 'row' }
                }}
            >

                {/* Left Side - Branding */}

                <Box
                    sx={{
                        width: { xs: '100%', md: '42%' },
                        background: 'linear-gradient(145deg, #7651B5, #59398F)',
                        color: '#FFFFFF',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        textAlign: 'center',
                        p: { xs: 4, md: 5 }
                    }}
                >
                    <Box
                        sx={{
                            width: 75,
                            height: 75,
                            borderRadius: 3,
                            backgroundColor: 'rgba(255,255,255,0.16)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 3
                        }}
                    >
                        <LockOutlined sx={{ fontSize: 42 }} />
                    </Box>

                    <Typography variant="h3" fontWeight="bold">
                        FixTrack
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{
                            mt: 2,
                            color: '#EDE5F8',
                            lineHeight: 1.8
                        }}
                    >
                        Product Warranty & Repair Management
                    </Typography>

                    <Box
                        sx={{
                            mt: 5,
                            p: 2.5,
                            borderRadius: 3,
                            backgroundColor: 'rgba(255,255,255,0.10)'
                        }}
                    >
                        <Typography variant="h6" fontWeight="600">
                            Welcome Back!
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                mt: 1,
                                color: '#EDE5F8',
                                lineHeight: 1.8
                            }}
                        >
                            Sign in to manage your products, track warranties
                            and stay updated on your repair requests.
                        </Typography>
                    </Box>
                </Box>

                {/* Right Side - Login Form */}

                <Box
                    sx={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        p: { xs: 3, sm: 5, md: 6 }
                    }}
                >
                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        color="#29213A"
                    >
                        Login
                    </Typography>

                    <Typography
                        variant="body2"
                        color="#777080"
                        sx={{ mt: 1, mb: 4 }}
                    >
                        Enter your credentials to access your account.
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                            {error}
                        </Alert>
                    )}

                    <Box
                        component="form"
                        onSubmit={handleLogin}
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2.5
                        }}
                    >
                        <TextField
                            label="Username"
                            fullWidth
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={loading}
                            autoComplete="username"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PersonOutlineRounded />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <TextField
                            label="Password"
                            type="password"
                            fullWidth
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                            autoComplete="current-password"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockOutlined />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            disabled={loading}
                            sx={{
                                mt: 1,
                                py: 1.5,
                                borderRadius: 2,
                                backgroundColor: '#7651B5',
                                fontSize: '15px',
                                fontWeight: 'bold',
                                textTransform: 'none',
                                boxShadow: 'none',
                                '&:hover': {
                                    backgroundColor: '#59398F',
                                    boxShadow: '0 5px 15px rgba(89,57,143,0.2)'
                                }
                            }}
                        >
                            {loading ? (
                                <>
                                    <CircularProgress
                                        size={20}
                                        color="inherit"
                                        sx={{ mr: 1 }}
                                    />
                                    Logging in...
                                </>
                            ) : (
                                'Login'
                            )}
                        </Button>
                    </Box>

                    <Typography
                        textAlign="center"
                        sx={{
                            mt: 4,
                            color: '#777080',
                            fontSize: 14
                        }}
                    >
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            style={{
                                color: '#7651B5',
                                fontWeight: 600,
                                textDecoration: 'none'
                            }}
                        >
                            Register
                        </Link>
                    </Typography>

                </Box>
            </Paper>
        </Box>
    );
}

export default Login;
