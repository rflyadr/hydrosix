'use client';

import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  ButtonGroup
} from '@mui/material';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  Treemap
} from 'recharts';

const analyticsData = [
  { month: 'Jan', revenue: 4000, users: 2400, conversion: 2.4, satisfaction: 85 },
  { month: 'Feb', revenue: 3000, users: 1398, conversion: 2.2, satisfaction: 87 },
  { month: 'Mar', revenue: 2000, users: 9800, conversion: 2.9, satisfaction: 89 },
  { month: 'Apr', revenue: 2780, users: 3908, conversion: 3.1, satisfaction: 91 },
  { month: 'May', revenue: 1890, users: 4800, conversion: 2.8, satisfaction: 88 },
  { month: 'Jun', revenue: 2390, users: 3800, conversion: 3.4, satisfaction: 92 }
];

const scatterData = [
  { x: 100, y: 200, z: 200 },
  { x: 120, y: 100, z: 260 },
  { x: 170, y: 300, z: 400 },
  { x: 140, y: 250, z: 280 },
  { x: 150, y: 400, z: 500 },
  { x: 110, y: 280, z: 200 }
];

const treemapData = [
  { name: 'Authentication', size: 3938, fill: '#8884d8' },
  { name: 'Monitoring', size: 3534, fill: '#83a6ed' },
  { name: 'Analytics', size: 2523, fill: '#8dd1e1' },
  { name: 'Safety', size: 2445, fill: '#82ca9d' },
  { name: 'Maintenance', size: 1344, fill: '#a4de6c' },
  { name: 'Infrastructure', size: 1344, fill: '#ffc658' }
];

const AdvancedAnalytics: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Advanced Analytics Dashboard
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ flex: '2 1 600px', minWidth: 0 }}>
            <Paper sx={{ p: 2, height: 400 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">Performance Metrics Overview</Typography>
                <ButtonGroup size="small">
                  <Button>1D</Button>
                  <Button variant="contained">7D</Button>
                  <Button>30D</Button>
                  <Button>1Y</Button>
                </ButtonGroup>
              </Box>
              <ResponsiveContainer width="100%" height={320}>
                <ComposedChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="users" fill="#8884d8" name="Active Users" />
                  <Line yAxisId="right" type="monotone" dataKey="satisfaction" stroke="#ff7300" name="Satisfaction %" />
                  <Line yAxisId="right" type="monotone" dataKey="conversion" stroke="#82ca9d" name="Conversion Rate" />
                </ComposedChart>
              </ResponsiveContainer>
            </Paper>
          </Box>

          <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
            <Paper sx={{ p: 2, height: 400 }}>
              <Typography variant="h6" gutterBottom>
                System Resource Usage
              </Typography>
              <ResponsiveContainer width="100%" height={320}>
                <Treemap
                  data={treemapData}
                  dataKey="size"
                  aspectRatio={4 / 3}
                  stroke="#fff"
                  fill="#8884d8"
                />
              </ResponsiveContainer>
            </Paper>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
            <Paper sx={{ p: 2, height: 350 }}>
              <Typography variant="h6" gutterBottom>
                Performance Correlation Analysis
              </Typography>
              <ResponsiveContainer width="100%" height={270}>
                <ScatterChart data={scatterData}>
                  <CartesianGrid />
                  <XAxis type="number" dataKey="x" name="Response Time" unit="ms" />
                  <YAxis type="number" dataKey="y" name="Throughput" unit="req/s" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter name="Performance Points" dataKey="z" fill="#8884d8" />
                </ScatterChart>
              </ResponsiveContainer>
            </Paper>
          </Box>

          <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
            <Paper sx={{ p: 2, height: 350 }}>
              <Typography variant="h6" gutterBottom>
                Key Performance Indicators
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2, mt: 2 }}>
                {[
                  { label: 'System Availability', value: '99.9%', trend: '+0.1%', color: 'success' },
                  { label: 'Mean Response Time', value: '245ms', trend: '-12ms', color: 'success' },
                  { label: 'Error Rate', value: '0.02%', trend: '-0.01%', color: 'success' },
                  { label: 'User Satisfaction', value: '4.8/5', trend: '+0.2', color: 'success' },
                  { label: 'Security Score', value: '95/100', trend: '+2', color: 'primary' },
                  { label: 'Performance Index', value: '87/100', trend: '+5', color: 'primary' }
                ].map((kpi, index) => (
                  <Card key={index}>
                    <CardContent>
                      <Typography variant="body2" color="text.secondary">
                        {kpi.label}
                      </Typography>
                      <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Typography variant="h5" color={`${kpi.color}.main`}>
                          {kpi.value}
                        </Typography>
                        <Chip
                          label={kpi.trend}
                          size="small"
                          color={kpi.color as any}
                          variant="outlined"
                        />
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AdvancedAnalytics;