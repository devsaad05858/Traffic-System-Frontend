import axios from 'axios';
import { CountryTraffic, VehicleDistribution } from '../types/traffic';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

export const getDefaultDateRange = () => {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 7); // Last 7 days
  return {
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0]
  };
};

export const trafficApi = {
  getCountryWiseTraffic: async (startDate?: string, endDate?: string): Promise<CountryTraffic[]> => {
    const { startDate: defaultStart, endDate: defaultEnd } = getDefaultDateRange();
    const response = await axios.get(`${API_BASE_URL}/traffic/country-wise`, {
      params: {
        startDate: startDate || defaultStart,
        endDate: endDate || defaultEnd
      }
    });
    return response.data;
  },

  getVehicleDistribution: async (startDate?: string, endDate?: string): Promise<VehicleDistribution[]> => {
    const { startDate: defaultStart, endDate: defaultEnd } = getDefaultDateRange();
    const response = await axios.get(`${API_BASE_URL}/traffic/vehicle-distribution`, {
      params: {
        startDate: startDate || defaultStart,
        endDate: endDate || defaultEnd
      }
    });
    return response.data;
  },

  updateTrafficStatistics: async (data: CountryTraffic[]): Promise<void> => {
    const formattedData = data.map(item => ({
      country: item.country,
      vehicle_count: item.trafficCount,
      average_speed: 50, // Default value
      congestion_level: 'medium', // Default value
      timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ')
    }));

    await axios.post(`${API_BASE_URL}/traffic/update-statistics`, {
      data: formattedData,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0]
    });
  },

  updateVehicleDistribution: async (data: VehicleDistribution[]): Promise<void> => {
    const formattedData = data.map(item => ({
      vehicle_type: item.vehicleType,
      count: item.count,
      percentage: (item.count / data.reduce((sum, curr) => sum + curr.count, 0)) * 100,
      timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ')
    }));

    await axios.post(`${API_BASE_URL}/traffic/update-distribution`, {
      data: formattedData,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0]
    });
  }
}; 