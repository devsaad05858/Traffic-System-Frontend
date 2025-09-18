import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CountryTraffic } from '../types/traffic';
import { Box, Typography, useTheme, Paper } from '@mui/material';
import { motion } from 'framer-motion';

interface CountryTrafficChartProps {
  data: CountryTraffic[];
}

const CountryTrafficChart: React.FC<CountryTrafficChartProps> = ({ data }) => {
  const theme = useTheme();

  // Aggregate data by country
  const aggregated = data.reduce((acc, curr) => {
    const country = curr.country;
    // Support both trafficCount (frontend) and total_vehicles (backend)
    const count = curr.trafficCount !== undefined ? Number(curr.trafficCount) : Number((curr as any).total_vehicles || 0);
    if (!acc[country]) {
      acc[country] = 0;
    }
    acc[country] += count;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(aggregated)
    .map(([country, total]) => ({
      country,
      trafficCount: total,
    }))
    .sort((a, b) => b.trafficCount - a.trafficCount);

  const colors = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    '#4CAF50',
    '#FF9800',
    '#E91E63',
    '#9C27B0',
    '#00BCD4',
    '#FF5722',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 4,
          background: 'linear-gradient(145deg, #ffffff, #f8fafc)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          height: '100%',
        }}
      >
        <Typography 
          variant="h5" 
          gutterBottom
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            mb: 3,
          }}
        >
          Country-wise Traffic Distribution
        </Typography>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={theme.palette.divider}
            />
            <XAxis 
              dataKey="country" 
              tick={{ fill: theme.palette.text.secondary }}
              axisLine={{ stroke: theme.palette.divider }}
            />
            <YAxis 
              tick={{ fill: theme.palette.text.secondary }}
              axisLine={{ stroke: theme.palette.divider }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: theme.palette.background.paper,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              }}
              labelStyle={{ 
                color: theme.palette.text.primary,
                fontWeight: 600,
              }}
              itemStyle={{ color: theme.palette.text.secondary }}
            />
            <Legend 
              wrapperStyle={{
                paddingTop: '20px',
              }}
            />
            <Bar 
              dataKey="trafficCount" 
              name="Traffic Count"
              radius={[4, 4, 0, 0]}
              animationDuration={1500}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Paper>
    </motion.div>
  );
};

export default CountryTrafficChart; 