'use client';

import React from 'react';
import {
  Box,
  Typography,
  Alert,
  AlertTitle,
  Card,
  CardContent,
  Paper
} from '@mui/material';
import dynamic from 'next/dynamic';
import MetricsCards from '../MetricsCards';
import RealTimeChart from '../RealTimeChart';
import SystemTable from '../SystemTable';

const MapComponent = dynamic(() => import('../MapComponent'), { ssr: false });

const alertsData = [
  { id: 1, type: 'Critical', message: 'Water level critical at Shasta Dam', time: '2 min ago', severity: 'error' },
  { id: 2, type: 'Warning', message: 'High wind speed detected at Glen Canyon Dam', time: '5 min ago', severity: 'warning' },
  { id: 3, type: 'Info', message: 'Weather alert: Heavy rainfall expected', time: '10 min ago', severity: 'info' }
];

const damMetrics = [
  { title: 'Avg Water Level', value: '1,105 ft', change: '+12 ft', color: 'primary' },
  { title: 'Total Reservoir Capacity', value: '85.2%', change: '+2.1%', color: 'success' },
  { title: 'Avg Water Pressure', value: '2.24 bar', change: '+0.08', color: 'info' },
  { title: 'Total Flow Rate', value: '3,900 m³/s', change: '+150', color: 'primary' },
  { title: 'Avg Temperature', value: '18.2°C', change: '-0.5°C', color: 'warning' },
  { title: 'Power Generation', value: '2,450 MW', change: '+85 MW', color: 'success' },
  { title: 'Wind Speed', value: '12 km/h', change: '+3 km/h', color: 'info' },
  { title: 'Precipitation', value: '2.5 mm', change: '+1.2 mm', color: 'primary' }
];

const damMapMarkers = [
  { 
    id: 1, 
    position: [36.0156, -114.7377] as [number, number], 
    title: 'Hoover Dam', 
    location: 'Nevada/Arizona',
    status: 'active' as const,
    sensorData: {
      waterLevel: '1,219 ft',
      capacity: '92%',
      pressure: '2.4 bar',
      flow: '850 m³/s',
      temperature: '18.5°C',
      windSpeed: '8 km/h',
      power: '520 MW'
    }
  },
  { 
    id: 2, 
    position: [36.9361, -111.4844] as [number, number], 
    title: 'Glen Canyon Dam', 
    location: 'Arizona',
    status: 'warning' as const,
    sensorData: {
      waterLevel: '3,575 ft',
      capacity: '78%',
      pressure: '2.1 bar',
      flow: '620 m³/s',
      temperature: '16.2°C',
      windSpeed: '22 km/h',
      power: '410 MW'
    }
  },
  { 
    id: 3, 
    position: [47.9550, -118.9808] as [number, number], 
    title: 'Grand Coulee Dam', 
    location: 'Washington',
    status: 'active' as const,
    sensorData: {
      waterLevel: '1,290 ft',
      capacity: '88%',
      pressure: '2.6 bar',
      flow: '1,200 m³/s',
      temperature: '14.8°C',
      windSpeed: '15 km/h',
      power: '680 MW'
    }
  },
  { 
    id: 4, 
    position: [40.7180, -122.4197] as [number, number], 
    title: 'Shasta Dam', 
    location: 'California',
    status: 'critical' as const,
    sensorData: {
      waterLevel: '1,067 ft',
      capacity: '65%',
      pressure: '1.8 bar',
      flow: '450 m³/s',
      temperature: '22.1°C',
      windSpeed: '5 km/h',
      power: '380 MW'
    }
  },
  { 
    id: 5, 
    position: [39.5378, -121.4869] as [number, number], 
    title: 'Oroville Dam', 
    location: 'California',
    status: 'active' as const,
    sensorData: {
      waterLevel: '900 ft',
      capacity: '82%',
      pressure: '2.3 bar',
      flow: '780 m³/s',
      temperature: '19.3°C',
      windSpeed: '11 km/h',
      power: '460 MW'
    }
  }
];

const OverviewPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Dam System Overview
      </Typography>

      {/* Alerts Section */}
      <Box display="flex" flexWrap="wrap" gap={2} sx={{ mb: 4 }}>
        {alertsData.map((alert) => (
          <Box key={alert.id} sx={{ flex: '1 1 300px', minWidth: '300px' }}>
            <Alert severity={alert.severity as any}>
              <AlertTitle>{alert.type}</AlertTitle>
              {alert.message} — <strong>{alert.time}</strong>
            </Alert>
          </Box>
        ))}
      </Box>

      {/* Dam Metrics */}
      <Box display="flex" flexWrap="wrap" gap={2} sx={{ mb: 4 }}>
        {damMetrics.map((metric, index) => (
          <Card key={index} sx={{ flex: '1 1 220px', minWidth: '220px' }}>
            <CardContent>
              <Typography variant="h5" color={`${metric.color}.main`}>
                {metric.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {metric.title}
              </Typography>
              <Typography variant="caption" color={metric.change.startsWith('+') ? 'success.main' : 'error.main'}>
                {metric.change} from last reading
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Dam Location Map */}
      <Paper sx={{ p: 2, mb: 4 }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
          Dam Locations & Status
        </Typography>
        <MapComponent
          center={[39.8283, -98.5795]}
          zoom={5}
          markers={damMapMarkers}
          height={500}
        />
      </Paper>

      {/* Metrics Cards */}
      <Box sx={{ mb: 4 }}>
        <MetricsCards />
      </Box>

      {/* Real-time Chart */}
      <Box sx={{ mb: 4 }}>
        <RealTimeChart />
      </Box>

      {/* System Components Table */}
      <SystemTable />
    </Box>
  );
};

export default OverviewPage;