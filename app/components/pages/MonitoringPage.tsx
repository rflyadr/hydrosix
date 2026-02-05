'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Card,
  CardContent,
  Chip,
  Button,
  LinearProgress
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import {
  Refresh,
  FilterList,
  Tune
} from '@mui/icons-material';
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
import dynamic from 'next/dynamic';

const MapComponent = dynamic(() => import('../MapComponent'), { ssr: false });

interface MonitoringPageProps {
  activeTab: 'sensors' | 'maps' | 'realtime';
}

const sensorData = [
  { id: 1, name: 'Temperature Sensor A1', location: 'Building A - Floor 1', status: 'Active', value: '23.5°C', lastUpdate: '2 min ago', health: 95 },
  { id: 2, name: 'Pressure Sensor B2', location: 'Building B - Floor 2', status: 'Warning', value: '1.2 bar', lastUpdate: '1 min ago', health: 78 },
  { id: 3, name: 'Flow Sensor C3', location: 'Building C - Basement', status: 'Active', value: '45.2 L/min', lastUpdate: '30 sec ago', health: 92 },
  { id: 4, name: 'pH Sensor D4', location: 'Treatment Plant', status: 'Critical', value: '6.8 pH', lastUpdate: '5 min ago', health: 45 },
  { id: 5, name: 'Turbidity Sensor E5', location: 'Reservoir', status: 'Active', value: '0.5 NTU', lastUpdate: '1 min ago', health: 88 }
];

const realTimeMonitoringData = Array.from({ length: 20 }, (_, i) => ({
  time: i,
  temperature: 20 + Math.random() * 10,
  pressure: 1 + Math.random() * 0.5,
  flow: 40 + Math.random() * 20,
  ph: 6.5 + Math.random() * 1.5,
  turbidity: 0.3 + Math.random() * 0.7,
  waterLevel: 1000 + Math.random() * 200,
  dissolvedOxygen: 7 + Math.random() * 3,
  conductivity: 200 + Math.random() * 100
}));

const sensorMapMarkers = [
  { 
    id: 1, 
    position: [36.0156, -114.7377] as [number, number], 
    title: 'Hoover Dam Sensor Array', 
    location: 'Hoover Dam - Nevada/Arizona Border',
    status: 'active' as const,
    sensorData: {
      waterLevel: '1,219 ft',
      temperature: '18.5°C',
      pressure: '2.4 bar',
      flow: '850 m³/s',
      turbidity: '0.3 NTU',
      windSpeed: '8 km/h',
      humidity: '35%',
      precipitation: '0 mm'
    }
  },
  { 
    id: 2, 
    position: [36.9361, -111.4844] as [number, number], 
    title: 'Glen Canyon Dam Monitor', 
    location: 'Glen Canyon Dam - Arizona',
    status: 'warning' as const,
    sensorData: {
      waterLevel: '3,575 ft',
      temperature: '16.2°C',
      pressure: '2.1 bar',
      flow: '620 m³/s',
      turbidity: '0.8 NTU',
      ph: '7.2',
      windSpeed: '22 km/h',
      humidity: '28%'
    }
  },
  { 
    id: 3, 
    position: [47.9550, -118.9808] as [number, number], 
    title: 'Grand Coulee Dam Station', 
    location: 'Grand Coulee Dam - Washington',
    status: 'active' as const,
    sensorData: {
      waterLevel: '1,290 ft',
      temperature: '14.8°C',
      pressure: '2.6 bar',
      flow: '1,200 m³/s',
      turbidity: '0.4 NTU',
      windSpeed: '15 km/h',
      precipitation: '3.2 mm'
    }
  },
  { 
    id: 4, 
    position: [40.7180, -122.4197] as [number, number], 
    title: 'Shasta Dam Monitoring', 
    location: 'Shasta Dam - California',
    status: 'critical' as const,
    sensorData: {
      waterLevel: '1,067 ft',
      temperature: '22.1°C',
      pressure: '1.8 bar',
      flow: '450 m³/s',
      turbidity: '1.2 NTU',
      ph: '6.8',
      windSpeed: '5 km/h',
      humidity: '45%'
    }
  },
  { 
    id: 5, 
    position: [39.5378, -121.4869] as [number, number], 
    title: 'Oroville Dam Sensors', 
    location: 'Oroville Dam - California',
    status: 'active' as const,
    sensorData: {
      waterLevel: '900 ft',
      temperature: '19.3°C',
      pressure: '2.3 bar',
      flow: '780 m³/s',
      turbidity: '0.5 NTU',
      windSpeed: '11 km/h',
      precipitation: '1.5 mm'
    }
  }
];

const MonitoringPage: React.FC<MonitoringPageProps> = ({ activeTab }) => {
  const sensorColumns: GridColDef[] = [
    { field: 'name', headerName: 'Sensor Name', width: 200 },
    { field: 'location', headerName: 'Location', width: 200 },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === 'Active' ? 'success' :
            params.value === 'Warning' ? 'warning' : 'error'
          }
          size="small"
        />
      )
    },
    { field: 'value', headerName: 'Current Value', width: 130 },
    { field: 'lastUpdate', headerName: 'Last Update', width: 120 },
    {
      field: 'health',
      headerName: 'Health Score',
      width: 150,
      renderCell: (params) => (
        <Box sx={{ width: '100%' }}>
          <LinearProgress
            variant="determinate"
            value={params.value}
            color={params.value > 80 ? 'success' : params.value > 60 ? 'warning' : 'error'}
            sx={{ height: 8, borderRadius: 4 }}
          />
          <Typography variant="caption">{params.value}%</Typography>
        </Box>
      )
    }
  ];

  if (activeTab === 'sensors') {
    return (
      <Box>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            Sensor Network Status
          </Typography>
          <Box display="flex" gap={1}>
            <Button startIcon={<Refresh />} variant="outlined">Refresh</Button>
            <Button startIcon={<FilterList />} variant="outlined">Filter</Button>
            <Button startIcon={<Tune />} variant="outlined">Configure</Button>
          </Box>
        </Box>

        {/* Sensor Health Overview */}
        <Box display="flex" flexWrap="wrap" gap={2} sx={{ mb: 3 }}>
          {[
            { title: 'Total Sensors', value: '156', color: 'primary' },
            { title: 'Active', value: '142', color: 'success' },
            { title: 'Warning', value: '11', color: 'warning' },
            { title: 'Critical', value: '3', color: 'error' },
            { title: 'Water Level Sensors', value: '25', color: 'info' },
            { title: 'Pressure Sensors', value: '32', color: 'primary' },
            { title: 'Weather Stations', value: '15', color: 'secondary' },
            { title: 'Seismic Monitors', value: '18', color: 'warning' }
          ].map((metric, index) => (
            <Card key={index} sx={{ flex: '1 1 180px', minWidth: '180px' }}>
              <CardContent>
                <Typography variant="h4" color={`${metric.color}.main`}>
                  {metric.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {metric.title}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Sensor Data Table */}
        <Paper sx={{ p: 2 }}>
          <Box sx={{ height: 500, width: '100%' }}>
            <DataGrid
              rows={sensorData}
              columns={sensorColumns}
              initialState={{
                pagination: { paginationModel: { page: 0, pageSize: 10 } }
              }}
              pageSizeOptions={[5, 10, 20]}
              checkboxSelection
              disableRowSelectionOnClick
            />
          </Box>
        </Paper>
      </Box>
    );
  }

  if (activeTab === 'maps') {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
          Sensor Location Map
        </Typography>
        <Paper sx={{ p: 2 }}>
          <MapComponent
            center={[39.8283, -98.5795]}
            zoom={5}
            markers={sensorMapMarkers}
            height={600}
          />
        </Paper>
      </Box>
    );
  }

  if (activeTab === 'realtime') {
    return (
      <Box>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
          Real-time Sensor Data
        </Typography>
        
        {/* Metrics Overview */}
        <Box display="flex" flexWrap="wrap" gap={2} sx={{ mb: 3 }}>
          {[
            { title: 'Avg Temperature', value: '21.5°C', color: 'primary' },
            { title: 'Avg Pressure', value: '1.25 bar', color: 'info' },
            { title: 'Total Flow', value: '952 m³/s', color: 'success' },
            { title: 'Avg pH Level', value: '7.1', color: 'warning' },
            { title: 'Turbidity', value: '0.6 NTU', color: 'secondary' },
            { title: 'Water Level', value: '1,105 ft', color: 'primary' }
          ].map((metric, index) => (
            <Card key={index} sx={{ flex: '1 1 180px', minWidth: '180px' }}>
              <CardContent>
                <Typography variant="h5" color={`${metric.color}.main`}>
                  {metric.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {metric.title}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Primary Metrics Chart */}
        <Paper sx={{ p: 2, mb: 3, height: 400 }}>
          <Typography variant="h6" gutterBottom>Primary Metrics</Typography>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={realTimeMonitoringData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" label={{ value: 'Time (min)', position: 'insideBottom', offset: -5 }} />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#1890ff" name="Temperature (°C)" strokeWidth={2} />
              <Line yAxisId="left" type="monotone" dataKey="pressure" stroke="#52c41a" name="Pressure (bar)" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="flow" stroke="#faad14" name="Flow (m³/s)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>

        {/* Water Quality Metrics */}
        <Paper sx={{ p: 2, mb: 3, height: 400 }}>
          <Typography variant="h6" gutterBottom>Water Quality Metrics</Typography>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={realTimeMonitoringData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" label={{ value: 'Time (min)', position: 'insideBottom', offset: -5 }} />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="ph" stroke="#ff7300" name="pH Level" strokeWidth={2} />
              <Line yAxisId="left" type="monotone" dataKey="turbidity" stroke="#8884d8" name="Turbidity (NTU)" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="dissolvedOxygen" stroke="#00bcd4" name="Dissolved O₂ (mg/L)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>

        {/* Infrastructure Metrics */}
        <Paper sx={{ p: 2, height: 400 }}>
          <Typography variant="h6" gutterBottom>Infrastructure Metrics</Typography>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={realTimeMonitoringData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" label={{ value: 'Time (min)', position: 'insideBottom', offset: -5 }} />
              <YAxis yAxisId="left" label={{ value: 'Water Level (ft)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'Conductivity (µS/cm)', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="waterLevel" stroke="#1890ff" name="Water Level (ft)" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="conductivity" stroke="#722ed1" name="Conductivity (µS/cm)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Box>
    );
  }

  return null;
};

export default MonitoringPage;