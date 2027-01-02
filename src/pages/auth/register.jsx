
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
    EmailOutlined,
    PhoneOutlined,
    LockOutlined
} from '@mui/icons-material';

import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';

function Register() {

    const [formData, setFormData] = useState({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess(false);

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (formData.password.length < 8) {
            setError('Password must contain at least 8 characters.');
            return;
        }

        setLoading(true);

        try {
            const response = await api.post('accounts/register/', {
                username: formData.username.trim(),
                first_name: formData.first_name.trim(),
                last_name: formData.last_name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                password: formData.password
            });

            console.log('Registration successful:', response.data);

            setSuccess(true);

            setFormData({
                username: '',
                first_name: '',
                last_name: '',
                email: '',
                phone: '',
                password: '',
                confirmPassword: ''
            });

        } catch (err) {
            console.log('Registration Error:', err);
            console.log('Error Response:', err.response?.data);

            const data = err.response?.data;

            if (data && typeof data === 'object') {
                const messages = Object.entries(data).map(([field, value]) => {
                    const message = Array.isArray(value)
                        ? value.join(' ')
                        : String(value);

                    return `${field}: ${message}`;
                });

                setError(
                    messages.join(' ') ||
                    'Registration failed. Please try again.'
                );
            } else {
                setError(
                    err.message ||
                    'Registration failed. Please try again.'
                );
            }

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
                    maxWidth: 1000,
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
                        width: { xs: '100%', md: '38%' },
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
                            Everything in one place.
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{
                                mt: 1,
                                color: '#EDE5F8',
                                lineHeight: 1.8
                            }}
                        >
                            Manage your products, keep track of warranties
                            and monitor your repair requests easily.
                        </Typography>
                    </Box>
                </Box>

                {/* Right Side - Registration Form */}

                <Box
                    sx={{
                        flex: 1,
                        p: { xs: 3, sm: 5, md: 6 }
                    }}
                >
                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        color="#29213A"
                    >
                        Create Account
                    </Typography>

                    <Typography
                        variant="body2"
                        color="#777080"
                        sx={{ mt: 1, mb: 3 }}
                    >
                        Register to get started with FixTrack.
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    {success && (
                        <Alert severity="success" sx={{ mb: 2 }}>
                            Account created successfully! You can now log in.
                            <Button
                                size="small"
                                onClick={() => navigate('/login')}
                                sx={{
                                    display: 'block',
                                    mt: 1,
                                    color: '#59398F',
                                    fontWeight: 'bold'
                                }}
                            >
                                Go to Login
                            </Button>
                        </Alert>
                    )}

                    <Box
                        component="form"
                        onSubmit={handleRegister}
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2
                        }}
                    >
                        <TextField
                            label="Username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            fullWidth
                            required
                            disabled={loading || success}
                            autoComplete="username"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PersonOutlineRounded />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '1fr',
                                    sm: '1fr 1fr'
                                },
                                gap: 2
                            }}
                        >
                            <TextField
                                label="First Name"
                                name="first_name"
                                value={formData.first_name}
                                onChange={handleChange}
                                fullWidth
                                required
                                disabled={loading || success}
                            />

                            <TextField
                                label="Last Name"
                                name="last_name"
                                value={formData.last_name}
                                onChange={handleChange}
                                fullWidth
                                required
                                disabled={loading || success}
                            />
                        </Box>

                        <TextField
                            label="Email Address"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            fullWidth
                            required
                            disabled={loading || success}
                            autoComplete="email"
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <EmailOutlined />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <TextField
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            fullWidth
                            disabled={loading || success}
                            autoComplete="tel"
                            inputProps={{ maxLength: 15 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PhoneOutlined />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <TextField
                            label="Password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            fullWidth
                            required
                            disabled={loading || success}
                            autoComplete="new-password"
                            helperText="Use at least 8 characters."
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockOutlined />
                                    </InputAdornment>
                                )
                            }}
                        />

                        <TextField
                            label="Confirm Password"
                            name="confirmPassword"
                            type="password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            fullWidth
                            required
                            disabled={loading || success}
                            autoComplete="new-password"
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
                            disabled={loading || success}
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
                                    Creating Account...
                                </>
                            ) : (
                                'Create Account'
                            )}
                        </Button>
                    </Box>

                    <Typography
                        textAlign="center"
                        sx={{
                            mt: 3,
                            color: '#777080',
                            fontSize: 14
                        }}
                    >
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            style={{
                                color: '#7651B5',
                                fontWeight: 600,
                                textDecoration: 'none'
                            }}
                        >
                            Login
                        </Link>
                    </Typography>

                </Box>
            </Paper>
        </Box>
    );
}

export default Register;
