import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Alert,
  Button,
  Card,
  CardContent,
  IconButton,
  Tooltip,
  useTheme,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { motion, AnimatePresence } from 'framer-motion';
import CountryTrafficChart from './CountryTrafficChart';
import VehicleDistributionChart from './VehicleDistributionChart';
import { trafficApi, getDefaultDateRange } from '../services/api';
import { CountryTraffic, VehicleDistribution } from '../types/traffic';
import { LoadingSpinner } from './LoadingSpinner';

const Dashboard: React.FC = () => {
  const theme = useTheme();
  const defaultDateRange = getDefaultDateRange();
  const [countryData, setCountryData] = useState<CountryTraffic[]>([]);
  const [vehicleData, setVehicleData] = useState<VehicleDistribution[]>([]);
  const [startDate, setStartDate] = useState<Date | null>(new Date(defaultDateRange.startDate));
  const [endDate, setEndDate] = useState<Date | null>(new Date(defaultDateRange.endDate));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [countryResponse, vehicleResponse] = await Promise.all([
        trafficApi.getCountryWiseTraffic(
          startDate?.toISOString().split('T')[0],
          endDate?.toISOString().split('T')[0]
        ),
        trafficApi.getVehicleDistribution(
          startDate?.toISOString().split('T')[0],
          endDate?.toISOString().split('T')[0]
        )
      ]);
      setCountryData(countryResponse);
      setVehicleData(vehicleResponse);
    } catch (err) {
      setError('Failed to fetch traffic data. Please try again.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [startDate, endDate]);

  const handleRefresh = () => {
    fetchData();
  };

  const handleResetDates = () => {
    const defaultRange = getDefaultDateRange();
    setStartDate(new Date(defaultRange.startDate));
    setEndDate(new Date(defaultRange.endDate));
  };

  const renderFallbackUI = (title: string, description: string) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card 
        sx={{ 
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(145deg, #ffffff, #f0f0f0)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        }}
      >
        <CardContent sx={{ textAlign: 'center', p: 4 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {description}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={handleRefresh}
            startIcon={<RefreshIcon />}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              px: 3,
              py: 1,
            }}
          >
            Refresh Data
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );

  if (loading) {
    return <LoadingSpinner message="Loading traffic data..." />;
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Box sx={{ p: 3 }}>
          <Alert 
            severity="error" 
            sx={{ 
              mb: 2,
              borderRadius: 2,
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            }}
          >
            {error}
          </Alert>
          <Button
            variant="contained"
            color="primary"
            onClick={handleRefresh}
            startIcon={<RefreshIcon />}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              px: 3,
              py: 1,
            }}
          >
            Try Again
          </Button>
        </Box>
      </motion.div>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ 
          mb: 4, 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
        }}>
          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 700,
              background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Traffic Dashboard
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            gap: 2, 
            alignItems: 'center',
            flexWrap: 'wrap',
          }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Start Date"
                value={startDate}
                onChange={(newValue) => setStartDate(newValue)}
                slotProps={{ 
                  textField: { 
                    size: 'small',
                    sx: { 
                      borderRadius: 2,
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      },
                    },
                  } 
                }}
              />
              <DatePicker
                label="End Date"
                value={endDate}
                onChange={(newValue) => setEndDate(newValue)}
                slotProps={{ 
                  textField: { 
                    size: 'small',
                    sx: { 
                      borderRadius: 2,
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      },
                    },
                  } 
                }}
              />
            </LocalizationProvider>
            <Tooltip title="Reset to default date range">
              <IconButton
                onClick={handleResetDates}
                sx={{
                  borderRadius: 2,
                  backgroundColor: 'background.paper',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                <RestartAltIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </motion.div>

      <Box sx={{ 
        display: 'flex', 
        gap: 3, 
        flexWrap: 'wrap',
      }}>
        <Box sx={{ flex: 1, minWidth: 300 }}>
          <AnimatePresence mode="wait">
            {countryData.length > 0 ? (
              <motion.div
                key="country-chart"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <CountryTrafficChart data={countryData} />
              </motion.div>
            ) : (
              renderFallbackUI(
                'No Country Traffic Data',
                'There is no traffic data available for the selected date range. Try selecting a different date range or add new data.'
              )
            )}
          </AnimatePresence>
        </Box>
        <Box sx={{ flex: 1, minWidth: 300 }}>
          <AnimatePresence mode="wait">
            {vehicleData.length > 0 ? (
              <motion.div
                key="vehicle-chart"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <VehicleDistributionChart data={vehicleData} />
              </motion.div>
            ) : (
              renderFallbackUI(
                'No Vehicle Distribution Data',
                'There is no vehicle distribution data available for the selected date range. Try selecting a different date range or add new data.'
              )
            )}
          </AnimatePresence>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard; 