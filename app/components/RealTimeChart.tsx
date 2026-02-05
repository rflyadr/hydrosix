'use client';

import React from 'react';
import { Paper, Typography, Box } from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { realTimeData } from './data';

const RealTimeChart: React.FC = () => {
  return (
    <Paper sx={{ p: 3, height: 450 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Real-Time System Metrics (24h)
        </Typography>
        <Box display="flex" gap={1}>
          <Typography variant="body2" color="text.secondary">
            Last updated: 2 min ago
          </Typography>
        </Box>
      </Box>
      <Box sx={{ width: '100%', height: 360 }}>
        <ResponsiveContainer>
          <LineChart data={realTimeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="hour" 
              tickFormatter={(value) => `${value}:00`}
              stroke="#666"
            />
            <YAxis yAxisId="left" stroke="#666" />
            <YAxis yAxisId="right" orientation="right" stroke="#666" />
            <Tooltip 
              labelFormatter={(value) => `Time: ${value}:00`}
              formatter={(value: any, name?: string) => [
                name === 'responseTime' ? `${value}ms` : value,
                name === 'requests' ? 'Requests' : 
                name === 'errors' ? 'Errors' : 'Response Time'
              ]}
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #f0f0f0',
                borderRadius: '4px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="requests"
              stroke="#0066cc"
              strokeWidth={3}
              name="Requests"
              dot={{ fill: '#0066cc', strokeWidth: 2, r: 4 }}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="errors"
              stroke="#ff4444"
              strokeWidth={3}
              name="Errors"
              dot={{ fill: '#ff4444', strokeWidth: 2, r: 4 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="responseTime"
              stroke="#00c851"
              strokeWidth={3}
              name="Response Time (ms)"
              dot={{ fill: '#00c851', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};

export default RealTimeChart;