import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Paper,
  Typography,
  Alert,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import { motion, AnimatePresence } from 'framer-motion';
import { trafficApi } from '../services/api';
import { CountryTraffic, VehicleDistribution } from '../types/traffic';
import { LoadingSpinner } from './LoadingSpinner';

const DataManagement: React.FC = () => {
  const [countryData, setCountryData] = useState<CountryTraffic[]>([]);
  const [vehicleData, setVehicleData] = useState<VehicleDistribution[]>([]);
  const [newCountry, setNewCountry] = useState({ country: '', trafficCount: '' });
  const [newVehicle, setNewVehicle] = useState({ vehicleType: '', count: '' });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAddCountry = () => {
    if (newCountry.country && newCountry.trafficCount) {
      const updatedData = [...countryData, {
        country: newCountry.country,
        trafficCount: parseInt(newCountry.trafficCount)
      }];
      setCountryData(updatedData);
      setNewCountry({ country: '', trafficCount: '' });
    }
  };

  const handleAddVehicle = () => {
    if (newVehicle.vehicleType && newVehicle.count) {
      const updatedData = [...vehicleData, {
        vehicleType: newVehicle.vehicleType,
        count: parseInt(newVehicle.count)
      }];
      setVehicleData(updatedData);
      setNewVehicle({ vehicleType: '', count: '' });
    }
  };

  const handleDeleteCountry = (index: number) => {
    const updatedData = countryData.filter((_, i) => i !== index);
    setCountryData(updatedData);
  };

  const handleDeleteVehicle = (index: number) => {
    const updatedData = vehicleData.filter((_, i) => i !== index);
    setVehicleData(updatedData);
  };

  const handleSaveCountryData = async () => {
    try {
      setLoading(true);
      setError(null);
      await trafficApi.updateTrafficStatistics(countryData);
      setSuccess('Country traffic data updated successfully!');
    } catch (err) {
      setError('Failed to update country traffic data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveVehicleData = async () => {
    try {
      setLoading(true);
      setError(null);
      await trafficApi.updateVehicleDistribution(vehicleData);
      setSuccess('Vehicle distribution data updated successfully!');
    } catch (err) {
      setError('Failed to update vehicle distribution data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderDataTable = (
    data: (CountryTraffic | VehicleDistribution)[],
    onDelete: (index: number) => void,
    columns: string[]
  ) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 4,
          boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
          background: 'linear-gradient(135deg, #f8fafc 60%, #e0e7ef 100%)',
          overflow: 'hidden',
        }}
      >
        <Table size="small" sx={{ minWidth: 350 }}>
          <TableHead>
            <TableRow
              sx={{
                background: 'linear-gradient(90deg, #e0e7ef 0%, #f8fafc 100%)',
                '& th': {
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: '#1e293b',
                  letterSpacing: 0.5,
                  borderBottom: 'none',
                  background: 'transparent',
                },
              }}
            >
              {columns.map((column) => (
                <TableCell key={column}>{column}</TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <AnimatePresence>
              {data.map((item, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    background:
                      index % 2 === 0
                        ? 'rgba(236, 239, 241, 0.7)'
                        : 'rgba(255,255,255,0.7)',
                  }}
                >
                  {Object.values(item).map((value, i) => (
                    <TableCell
                      key={i}
                      sx={{
                        fontWeight: 500,
                        color: '#334155',
                        borderBottom: 'none',
                        py: 2,
                        px: 1,
                        transition: 'background 0.2s',
                      }}
                    >
                      {String(value)}
                    </TableCell>
                  ))}
                  <TableCell
                    sx={{
                      borderBottom: 'none',
                      py: 2,
                      px: 1,
                    }}
                  >
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        onClick={() => onDelete(index)}
                        sx={{
                          color: 'error.main',
                          background: 'rgba(244,67,54,0.08)',
                          borderRadius: 2,
                          transition: 'background 0.2s, color 0.2s',
                          '&:hover': {
                            backgroundColor: 'error.main',
                            color: 'white',
                          },
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </motion.tr>
              ))}
            </AnimatePresence>
          </TableBody>
        </Table>
      </TableContainer>
    </motion.div>
  );

  if (loading) {
    return <LoadingSpinner message="Saving data..." />;
  }

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
          Traffic Data Management
        </Typography>
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
              {success}
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        <Box sx={{ flex: 1, minWidth: 300 }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Paper sx={{ 
              p: 3, 
              borderRadius: 2,
              background: 'linear-gradient(145deg, #ffffff, #f8fafc)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Country Traffic Data
                </Typography>
                <Tooltip title="Save Country Data">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSaveCountryData}
                    disabled={countryData.length === 0}
                    startIcon={<SaveIcon />}
                    sx={{
                      borderRadius: 2,
                      textTransform: 'none',
                      px: 3,
                      py: 1,
                    }}
                  >
                    Save
                  </Button>
                </Tooltip>
              </Box>

              <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                <TextField
                  label="Country"
                  value={newCountry.country}
                  onChange={(e) => setNewCountry({ ...newCountry, country: e.target.value })}
                  size="small"
                  sx={{ flex: 1 }}
                />
                <TextField
                  label="Traffic Count"
                  type="number"
                  value={newCountry.trafficCount}
                  onChange={(e) => setNewCountry({ ...newCountry, trafficCount: e.target.value })}
                  size="small"
                  sx={{ flex: 1 }}
                />
                <Tooltip title="Add Country">
                  <IconButton 
                    color="primary" 
                    onClick={handleAddCountry}
                    sx={{
                      backgroundColor: 'primary.main',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: 'primary.dark',
                      },
                    }}
                  >
                    <AddIcon />
                  </IconButton>
                </Tooltip>
              </Box>

              {renderDataTable(
                countryData,
                handleDeleteCountry,
                ['Country', 'Traffic Count']
              )}
            </Paper>
          </motion.div>
        </Box>

        <Box sx={{ flex: 1, minWidth: 300 }}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Paper sx={{ 
              p: 3, 
              borderRadius: 2,
              background: 'linear-gradient(145deg, #ffffff, #f8fafc)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Vehicle Distribution Data
                </Typography>
                <Tooltip title="Save Vehicle Data">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSaveVehicleData}
                    disabled={vehicleData.length === 0}
                    startIcon={<SaveIcon />}
                    sx={{
                      borderRadius: 2,
                      textTransform: 'none',
                      px: 3,
                      py: 1,
                    }}
                  >
                    Save
                  </Button>
                </Tooltip>
              </Box>

              <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                <TextField
                  label="Vehicle Type"
                  value={newVehicle.vehicleType}
                  onChange={(e) => setNewVehicle({ ...newVehicle, vehicleType: e.target.value })}
                  size="small"
                  sx={{ flex: 1 }}
                />
                <TextField
                  label="Count"
                  type="number"
                  value={newVehicle.count}
                  onChange={(e) => setNewVehicle({ ...newVehicle, count: e.target.value })}
                  size="small"
                  sx={{ flex: 1 }}
                />
                <Tooltip title="Add Vehicle">
                  <IconButton 
                    color="primary" 
                    onClick={handleAddVehicle}
                    sx={{
                      backgroundColor: 'primary.main',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: 'primary.dark',
                      },
                    }}
                  >
                    <AddIcon />
                  </IconButton>
                </Tooltip>
              </Box>

              {renderDataTable(
                vehicleData,
                handleDeleteVehicle,
                ['Vehicle Type', 'Count']
              )}
            </Paper>
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
};

export default DataManagement; 