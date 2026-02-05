'use client';

import React from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  AppBar,
  Toolbar,
  IconButton
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  TrendingUp,
  Speed,
  Memory,
  Storage,
  CloudQueue,
  Security,
  Assessment
} from '@mui/icons-material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import MetricsCards from './MetricsCards';
import ChartsSection from './ChartsSection';
import SystemTable from './SystemTable';
import RealTimeChart from './RealTimeChart';
import { systemComponents, performanceMetrics } from './data';

const Dashboard: React.FC = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <DashboardIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            HydroSix System Dashboard
          </Typography>
          <Chip 
            label="Live" 
            color="success" 
            variant="outlined" 
            size="small"
            sx={{ color: 'white', borderColor: 'white' }}
          />
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 3, mb: 3 }}>
        <Grid container spacing={3}>
          {/* System Health Overview */}
          <Grid item xs={12}>
            <Paper sx={{ p: 2, mb: 2 }}>
              <Typography variant="h5" gutterBottom>
                System Health Overview
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Box display="flex" alignItems="center">
                        <Speed color="primary" sx={{ mr: 1 }} />
                        <Typography variant="h6">System Health</Typography>
                      </Box>
                      <Typography variant="h4" color="primary">
                        {performanceMetrics.systemHealth}%
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={performanceMetrics.systemHealth} 
                        sx={{ mt: 1 }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Box display="flex" alignItems="center">
                        <TrendingUp color="success" sx={{ mr: 1 }} />
                        <Typography variant="h6">Uptime</Typography>
                      </Box>
                      <Typography variant="h4" color="success.main">
                        {performanceMetrics.uptime}%
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={performanceMetrics.uptime} 
                        color="success"
                        sx={{ mt: 1 }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Box display="flex" alignItems="center">
                        <Memory color="warning" sx={{ mr: 1 }} />
                        <Typography variant="h6">Memory Usage</Typography>
                      </Box>
                      <Typography variant="h4" color="warning.main">
                        {performanceMetrics.memoryUsage}%
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={performanceMetrics.memoryUsage} 
                        color="warning"
                        sx={{ mt: 1 }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Box display="flex" alignItems="center">
                        <Storage color="info" sx={{ mr: 1 }} />
                        <Typography variant="h6">Disk Usage</Typography>
                      </Box>
                      <Typography variant="h4" color="info.main">
                        {performanceMetrics.diskUsage}%
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={performanceMetrics.diskUsage} 
                        color="info"
                        sx={{ mt: 1 }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          {/* Metrics Cards */}
          <Grid item xs={12}>
            <MetricsCards />
          </Grid>

          {/* Real-time Chart */}
          <Grid item xs={12} md={8}>
            <RealTimeChart />
          </Grid>

          {/* Charts Section */}
          <Grid item xs={12} md={4}>
            <ChartsSection />
          </Grid>

          {/* System Components Table */}
          <Grid item xs={12}>
            <SystemTable />
          </Grid>

          {/* Additional Metrics */}
          <Grid item xs={12}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Component Statistics
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography variant="h3" color="primary">
                      {systemComponents.length}
                    </Typography>
                    <Typography variant="body2">Total Components</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography variant="h3" color="success.main">
                      {systemComponents.filter(c => c.priority === 'High').length}
                    </Typography>
                    <Typography variant="body2">High Priority</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box textAlign="center">
                    <Typography variant="h3" color="warning.main">
                      {new Set(systemComponents.map(c => c.category)).size}
                    </Typography>
                    <Typography variant="body2">Categories</Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Dashboard;