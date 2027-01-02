
import { useEffect, useState } from 'react';

import {
    Box,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    CircularProgress,
    Alert,
    Grid,
    Stack,
    Avatar,
    TextField,
    InputAdornment,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton
} from '@mui/material';

import {
    PeopleAltRounded,
    PersonRounded,
    EngineeringRounded,
    AdminPanelSettingsRounded,
    SearchRounded,
    GroupsRounded,
    AddRounded,
    CloseRounded
} from '@mui/icons-material';

import api from '../../services/api';


function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    const [openDialog, setOpenDialog] = useState(false);
    const [creating, setCreating] = useState(false);
    const [success, setSuccess] = useState('');
    const [createError, setCreateError] = useState('');

    const [formData, setFormData] = useState({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('accounts/admin/users/');
            setUsers(response.data);
        } catch (err) {
            console.error('Manage Users Error:', err);
            setError('Unable to load users.');
        } finally {
            setLoading(false);
        }
    };

    const handleFormChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleOpenDialog = () => {
        setFormData({
            username: '',
            first_name: '',
            last_name: '',
            email: '',
            phone: '',
            password: '',
            confirmPassword: ''
        });

        setCreateError('');
        setSuccess('');
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        if (!creating) {
            setOpenDialog(false);
        }
    };

    const handleCreateTechnician = async (e) => {
        e.preventDefault();

        setCreateError('');
        setSuccess('');

        if (formData.password !== formData.confirmPassword) {
            setCreateError('Passwords do not match.');
            return;
        }

        if (formData.password.length < 8) {
            setCreateError('Password must contain at least 8 characters.');
            return;
        }

        setCreating(true);

        try {
            const response = await api.post(
                'accounts/admin/create-technician/',
                {
                    username: formData.username,
                    first_name: formData.first_name,
                    last_name: formData.last_name,
                    email: formData.email,
                    phone: formData.phone,
                    password: formData.password
                }
            );

            setSuccess(
                `Technician "${response.data.username}" created successfully.`
            );

            setFormData({
                username: '',
                first_name: '',
                last_name: '',
                email: '',
                phone: '',
                password: '',
                confirmPassword: ''
            });

            await fetchUsers();

            setOpenDialog(false);

        } catch (err) {
            console.error('Create Technician Error:', err);

            const responseData = err.response?.data;

            if (responseData) {
                const messages = Object.entries(responseData)
                    .map(([field, messages]) => {
                        const message = Array.isArray(messages)
                            ? messages.join(' ')
                            : String(messages);

                        return `${field}: ${message}`;
                    });

                setCreateError(messages.join(' '));
            } else {
                setCreateError('Unable to create technician. Please try again.');
            }
        } finally {
            setCreating(false);
        }
    };

    const customers = users.filter(
        user => user.role === 'CUSTOMER'
    ).length;

    const technicians = users.filter(
        user => user.role === 'TECHNICIAN'
    ).length;

    const admins = users.filter(
        user => user.role === 'ADMIN'
    ).length;

    const stats = [
        {
            title: 'Total Users',
            value: users.length,
            icon: <PeopleAltRounded />,
            color: '#7651B5',
            bg: '#F0EAF9'
        },
        {
            title: 'Customers',
            value: customers,
            icon: <PersonRounded />,
            color: '#3987C8',
            bg: '#EAF4FC'
        },
        {
            title: 'Technicians',
            value: technicians,
            icon: <EngineeringRounded />,
            color: '#D99428',
            bg: '#FFF5E5'
        },
        {
            title: 'Administrators',
            value: admins,
            icon: <AdminPanelSettingsRounded />,
            color: '#2E9D72',
            bg: '#E6F5EE'
        }
    ];

    const filteredUsers = users.filter(user => {
        const searchText = search.toLowerCase();

        const fullName = `${user.first_name || ''} ${user.last_name || ''}`
            .toLowerCase();

        return (
            user.username?.toLowerCase().includes(searchText) ||
            user.email?.toLowerCase().includes(searchText) ||
            fullName.includes(searchText) ||
            user.role?.toLowerCase().includes(searchText)
        );
    });

    const getRoleColor = (role) => {
        switch (role) {
            case 'ADMIN': return 'success';
            case 'TECHNICIAN': return 'warning';
            case 'CUSTOMER': return 'info';
            default: return 'default';
        }
    };

    return (
        <Box sx={{ maxWidth: 1400, mx: 'auto' }}>

            {/* Page Header */}
            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'stretch', sm: 'center' }}
                spacing={2}
                sx={{ mb: 4 }}
            >
                <Box>
                    <Typography variant="h5" fontWeight={800}>
                        Manage Users
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                        View all registered users and manage technicians.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddRounded />}
                    onClick={handleOpenDialog}
                    sx={{
                        bgcolor: '#7651B5',
                        borderRadius: 2,
                        px: 3,
                        py: 1.2,
                        fontWeight: 700,
                        '&:hover': {
                            bgcolor: '#59398F'
                        }
                    }}
                >
                    Add Technician
                </Button>
            </Stack>

            {/* Success Message */}
            {success && (
                <Alert
                    severity="success"
                    sx={{ mb: 3, borderRadius: 2 }}
                    onClose={() => setSuccess('')}
                >
                    {success}
                </Alert>
            )}

            {/* Loading */}
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                    <CircularProgress />
                </Box>
            )}

            {/* Error */}
            {error && (
                <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {error}
                </Alert>
            )}

            {!loading && !error && (
                <>
                    {/* Statistics Cards */}
                    <Grid container spacing={3} sx={{ mb: 4 }}>
                        {stats.map((stat) => (
                            <Grid item xs={12} sm={6} lg={3} key={stat.title}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 3,
                                        height: '100%',
                                        borderRadius: 3,
                                        border: '1px solid #EEEAF4'
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        justifyContent="space-between"
                                    >
                                        <Box>
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                fontWeight={600}
                                            >
                                                {stat.title}
                                            </Typography>

                                            <Typography
                                                variant="h4"
                                                fontWeight={800}
                                                sx={{ mt: 1.5 }}
                                            >
                                                {stat.value}
                                            </Typography>
                                        </Box>

                                        <Avatar
                                            sx={{
                                                width: 50,
                                                height: 50,
                                                bgcolor: stat.bg,
                                                color: stat.color
                                            }}
                                        >
                                            {stat.icon}
                                        </Avatar>
                                    </Stack>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>

                    {/* Users Table */}
                    <Paper
                        elevation={0}
                        sx={{
                            borderRadius: 3,
                            border: '1px solid #EEEAF4',
                            overflow: 'hidden'
                        }}
                    >
                        <Box sx={{ p: 3 }}>
                            <Stack
                                direction={{ xs: 'column', sm: 'row' }}
                                justifyContent="space-between"
                                alignItems={{ xs: 'stretch', sm: 'center' }}
                                spacing={2}
                            >
                                <Stack direction="row" alignItems="center" spacing={1.5}>
                                    <GroupsRounded sx={{ color: '#7651B5' }} />

                                    <Typography variant="h6" fontWeight={700}>
                                        Registered Users
                                    </Typography>

                                    <Chip
                                        label={`${users.length} Users`}
                                        size="small"
                                        sx={{
                                            bgcolor: '#F0EAF9',
                                            color: '#7651B5',
                                            fontWeight: 700
                                        }}
                                    />
                                </Stack>

                                <TextField
                                    size="small"
                                    placeholder="Search users..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    sx={{
                                        width: { xs: '100%', sm: 280 },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: 2
                                        }
                                    }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <SearchRounded
                                                    sx={{ color: '#91899E' }}
                                                />
                                            </InputAdornment>
                                        )
                                    }}
                                />
                            </Stack>
                        </Box>

                        <TableContainer sx={{ overflowX: 'auto' }}>
                            <Table sx={{ minWidth: 850 }}>
                                <TableHead>
                                    <TableRow sx={{ bgcolor: '#F7F5FC' }}>
                                        {[
                                            'ID',
                                            'Username',
                                            'Email',
                                            'Full Name',
                                            'Role',
                                            'Account Status'
                                        ].map((heading) => (
                                            <TableCell
                                                key={heading}
                                                sx={{
                                                    fontWeight: 700,
                                                    color: '#777080',
                                                    whiteSpace: 'nowrap'
                                                }}
                                            >
                                                {heading}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {filteredUsers.map((user) => (
                                        <TableRow
                                            key={user.id}
                                            hover
                                            sx={{
                                                '&:last-child td': {
                                                    borderBottom: 0
                                                }
                                            }}
                                        >
                                            <TableCell>
                                                <Typography fontWeight={700}>
                                                    #{user.id}
                                                </Typography>
                                            </TableCell>

                                            <TableCell>
                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={1.5}
                                                >
                                                    <Avatar
                                                        sx={{
                                                            width: 34,
                                                            height: 34,
                                                            bgcolor: '#F0EAF9',
                                                            color: '#7651B5',
                                                            fontSize: '0.9rem',
                                                            fontWeight: 700
                                                        }}
                                                    >
                                                        {user.username?.charAt(0).toUpperCase()}
                                                    </Avatar>

                                                    <Typography fontWeight={600}>
                                                        {user.username}
                                                    </Typography>
                                                </Stack>
                                            </TableCell>

                                            <TableCell>
                                                {user.email || '—'}
                                            </TableCell>

                                            <TableCell>
                                                {`${user.first_name || ''} ${user.last_name || ''}`.trim() || '—'}
                                            </TableCell>

                                            <TableCell>
                                                <Chip
                                                    label={user.role}
                                                    color={getRoleColor(user.role)}
                                                    size="small"
                                                    sx={{ fontWeight: 600 }}
                                                />
                                            </TableCell>

                                            <TableCell>
                                                <Chip
                                                    label={
                                                        user.is_active
                                                            ? 'Active'
                                                            : 'Inactive'
                                                    }
                                                    color={
                                                        user.is_active
                                                            ? 'success'
                                                            : 'default'
                                                    }
                                                    size="small"
                                                    sx={{ fontWeight: 600 }}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))}

                                    {filteredUsers.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={6} align="center">
                                                <Box sx={{ py: 4 }}>
                                                    <Typography fontWeight={600}>
                                                        No users found.
                                                    </Typography>

                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                        sx={{ mt: 0.5 }}
                                                    >
                                                        Try a different search term.
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                </>
            )}

            {/* Add Technician Dialog */}
            <Dialog
                open={openDialog}
                onClose={handleCloseDialog}
                fullWidth
                maxWidth="sm"
                PaperProps={{
                    sx: {
                        borderRadius: 3
                    }
                }}
            >
                <Box
                    component="form"
                    onSubmit={handleCreateTechnician}
                >
                    <DialogTitle sx={{ pb: 1 }}>
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >
                            <Box>
                                <Typography variant="h6" fontWeight={800}>
                                    Add Technician
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mt: 0.5 }}
                                >
                                    Create a new technician account.
                                </Typography>
                            </Box>

                            <IconButton
                                onClick={handleCloseDialog}
                                disabled={creating}
                            >
                                <CloseRounded />
                            </IconButton>
                        </Stack>
                    </DialogTitle>

                    <DialogContent dividers>
                        <Stack spacing={2.2} sx={{ pt: 1 }}>

                            {createError && (
                                <Alert severity="error">
                                    {createError}
                                </Alert>
                            )}

                            <TextField
                                label="Username"
                                name="username"
                                value={formData.username}
                                onChange={handleFormChange}
                                fullWidth
                                required
                            />

                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        label="First Name"
                                        name="first_name"
                                        value={formData.first_name}
                                        onChange={handleFormChange}
                                        fullWidth
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        label="Last Name"
                                        name="last_name"
                                        value={formData.last_name}
                                        onChange={handleFormChange}
                                        fullWidth
                                    />
                                </Grid>
                            </Grid>

                            <TextField
                                label="Email Address"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleFormChange}
                                fullWidth
                                required
                            />

                            <TextField
                                label="Phone Number"
                                name="phone"
                                value={formData.phone}
                                onChange={handleFormChange}
                                fullWidth
                            />

                            <TextField
                                label="Password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleFormChange}
                                fullWidth
                                required
                            />

                            <TextField
                                label="Confirm Password"
                                name="confirmPassword"
                                type="password"
                                value={formData.confirmPassword}
                                onChange={handleFormChange}
                                fullWidth
                                required
                            />

                        </Stack>
                    </DialogContent>

                    <DialogActions sx={{ p: 3 }}>
                        <Button
                            onClick={handleCloseDialog}
                            disabled={creating}
                            sx={{
                                color: '#777080',
                                fontWeight: 700
                            }}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            disabled={creating}
                            startIcon={
                                creating
                                    ? <CircularProgress size={18} color="inherit" />
                                    : <AddRounded />
                            }
                            sx={{
                                bgcolor: '#7651B5',
                                borderRadius: 2,
                                px: 3,
                                fontWeight: 700,
                                '&:hover': {
                                    bgcolor: '#59398F'
                                }
                            }}
                        >
                            {creating ? 'Creating...' : 'Create Technician'}
                        </Button>
                    </DialogActions>
                </Box>
            </Dialog>

        </Box>
    );
}

export default ManageUsers;
