
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import {
  Box,
  Typography,
  Paper,
  Chip,
  Button,
  CircularProgress,
  Alert
} from '@mui/material';

import api from '../../services/api';

function TechnicianRepairHistory() {
  const { repairId } = useParams();
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
  }, [repairId]);

  const fetchHistory = async () => {
    try {
      const response = await api.get(
        `technician/repairs/${repairId}/history/`
      );

      setHistory(response.data);
      setError('');
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Unable to load repair history.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Repair History
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Status updates for Repair #{repairId}
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!error && history.length === 0 && (
        <Alert severity="info">
          No repair history found.
        </Alert>
      )}

      {history.map((item) => (
        <Paper
          key={item.id}
          elevation={2}
          sx={{ p: 3, mb: 2 }}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap={1}
          >
            <Chip
              label={item.status}
              color={
                item.status === 'COMPLETED'
                  ? 'success'
                  : item.status === 'IN_PROGRESS'
                  ? 'warning'
                  : 'primary'
              }
            />

            <Typography variant="body2" color="text.secondary">
              {new Date(item.created_at).toLocaleString()}
            </Typography>
          </Box>

          <Typography mt={2}>
            Updated by: {item.updated_by_name || 'System'}
          </Typography>

          <Typography color="text.secondary" mt={1}>
            {item.notes || 'No additional notes.'}
          </Typography>
        </Paper>
      ))}

      <Button
        variant="outlined"
        onClick={() => navigate('/technician/repairs')}
        sx={{ mt: 2 }}
      >
        Back to My Repairs
      </Button>
    </Box>
  );
}

export default TechnicianRepairHistory;
