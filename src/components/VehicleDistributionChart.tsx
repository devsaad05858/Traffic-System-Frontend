import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { VehicleDistribution } from '../types/traffic';
import { Box, Typography, useTheme, Paper } from '@mui/material';
import { motion } from 'framer-motion';

interface VehicleDistributionChartProps {
  data: VehicleDistribution[];
}

const VehicleDistributionChart: React.FC<VehicleDistributionChartProps> = ({ data }) => {
  const theme = useTheme();

  // Aggregate data by vehicle type
  const aggregated = data.reduce((acc, curr) => {
    const type = curr.vehicleType || (curr as any).vehicle_type;
    const count = curr.count !== undefined ? Number(curr.count) : Number((curr as any).total_count || 0);
    if (!acc[type]) {
      acc[type] = 0;
    }
    acc[type] += count;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(aggregated)
    .map(([vehicleType, count]) => ({
      vehicleType,
      count,
    }))
    .sort((a, b) => b.count - a.count);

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
          Vehicle Type Distribution
        </Typography>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={150}
              fill="#8884d8"
              dataKey="count"
              nameKey="vehicleType"
              animationDuration={1500}
              animationBegin={0}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={colors[index % colors.length]}
                  stroke={theme.palette.background.paper}
                  strokeWidth={2}
                />
              ))}
            </Pie>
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
              formatter={(value) => (
                <span style={{ color: theme.palette.text.secondary }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </Paper>
    </motion.div>
  );
};

export default VehicleDistributionChart; 